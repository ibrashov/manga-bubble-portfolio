import { spawn } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';
const edge = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

export async function until(read, match, label) {
  let value;
  for (let attempt = 0; attempt < 140; attempt++) {
    value = await read();
    if (match(value)) return value;
    await wait(40);
  }
  throw new Error(label + ': ' + JSON.stringify(value));
}

function connect(url, events = () => {}) {
  const socket = new WebSocket(url);
  const pending = new Map();
  let next = 0;
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.method) events(message.method, message.params);
    const callbacks = pending.get(message.id);
    if (!callbacks) return;
    pending.delete(message.id);
    if (message.error) callbacks.reject(new Error(message.error.message));
    else callbacks.resolve(message.result);
  });
  return new Promise((resolve, reject) => {
    socket.addEventListener('error', reject, { once: true });
    socket.addEventListener('open', () => resolve({
      send(method, params = {}) {
        return new Promise((resolve, reject) => {
          const id = ++next;
          pending.set(id, { resolve, reject });
          socket.send(JSON.stringify({ id, method, params }));
        });
      },
      close: () => socket.close()
    }), { once: true });
  });
}

export async function browser(t, { documentScript, onEvent } = {}) {
  const profile = await mkdtemp(join(tmpdir(), 'manga-browser-edge-'));
  const process = spawn(edge, [
    '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-gpu',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
  ], { stdio: 'ignore' });
  let launchError;
  process.on('error', (error) => { launchError = error; });
  t.after(() => process.kill());

  const port = await until(async () => {
    if (launchError) throw launchError;
    return readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
  }, Boolean, 'Edge debug port');
  const endpoint = 'http://127.0.0.1:' + port.split(/\r?\n/)[0];
  const [version, targets] = await Promise.all(['/json/version', '/json/list'].map(async (route) =>
    (await fetch(endpoint + route)).json()
  ));
  const tab = targets.find((item) => item.type === 'page');
  const errors = [];
  const browserSession = await connect(version.webSocketDebuggerUrl);
  const client = await connect(tab.webSocketDebuggerUrl, (method, params) => {
    onEvent?.(method, params);
    if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.text);
    if (method === 'Log.entryAdded' && params.entry.level === 'error') errors.push(params.entry.text);
    if (method === 'Network.loadingFailed' && !params.canceled) errors.push(params.errorText);
    if (method === 'Network.responseReceived' && params.response.status >= 400) errors.push(params.response.url);
  });
  t.after(() => { client.close(); browserSession.close(); });
  const { send } = client;
  for (const domain of ['Page', 'Network', 'Runtime', 'Log']) await send(domain + '.enable');
  if (documentScript) await send('Page.addScriptToEvaluateOnNewDocument', { source: documentScript });
  async function evaluate(fn, ...args) {
    const result = await send('Runtime.evaluate', {
      expression: '(' + fn + ')(...' + JSON.stringify(args) + ')', returnByValue: true, awaitPromise: true
    });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }

  async function ready(path, earlier, enhanced = /^\/(?:en|ru|kk)\/$/.test(path)) {
    await until(() => evaluate(() => ({
      path: location.pathname,
      complete: document.readyState === 'complete',
      enhanced: typeof window.__bubbleDiagnostics === 'function',
      time: performance.timeOrigin
    })), (state) => state?.path === path && state.complete && (!enhanced || state.enhanced) &&
      (earlier === undefined || state.time !== earlier), 'Navigation to ' + path);
  }

  async function viewport(width, height, touch = false) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: touch });
    await send('Emulation.setTouchEmulationEnabled', { enabled: touch });
  }
  await viewport(1440, 900);

  async function center(selector) {
    return evaluate((selector) => {
      const element = document.querySelector(selector);
      const rect = element.getBoundingClientRect();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    }, selector);
  }
  async function mouse(type, point, buttons = 0) {
    await send('Input.dispatchMouseEvent', {
      type, ...point, buttons, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1
    });
  }
  async function click(selector) {
    const point = typeof selector === 'string' ? await center(selector) : selector;
    await mouse('mouseMoved', point);
    await mouse('mousePressed', point, 1);
    await mouse('mouseReleased', point);
  }
  async function link(path) {
    const selector = /^\/(?:en|ru|kk)\/$/.test(path)
      ? '.site-title[href="' + path + '"]'
      : '.wide-navigation a[href="' + path + '"]';
    await click(selector);
    await ready(path);
  }
  async function navigate(path) {
    await send('Page.navigate', { url: base + path });
    await ready(path);
  }
  async function history(delta, path) {
    const result = await send('Page.getNavigationHistory');
    await send('Page.navigateToHistoryEntry', { entryId: result.entries[result.currentIndex + delta].id });
    await ready(path);
  }
  async function reload() {
    const [path, earlier] = await evaluate(() => [location.pathname, performance.timeOrigin]);
    await send('Page.reload');
    await ready(path, earlier);
  }

  return { send, browserSession, tab, evaluate, click, mouse, center, ready, viewport, link, navigate, history, reload, errors };
}
