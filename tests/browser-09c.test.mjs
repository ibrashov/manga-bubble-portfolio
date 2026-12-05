import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after } from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { exampleProject, pages } from '../src/navigation/routes.mjs';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';
const edge = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const home = '/en/';
const projects = '/en/projects/';
const points = ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact'];
const movementReport = [];

after(() => {
  if (process.env.TEST_MOVEMENT_REPORT) {
    return writeFile(process.env.TEST_MOVEMENT_REPORT, JSON.stringify(movementReport, null, 2) + '\n');
  }
});

async function until(read, match, label) {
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

// Observe the controller's own callback queue and native lifecycle without waking it.
function watchLifecycle(frameInterval) {
  const request = window.requestAnimationFrame.bind(window);
  const cancel = window.cancelAnimationFrame.bind(window);
  const pending = new Set();
  const lifecycle = { shows: [], maxPending: 0 };
  let lastFrameTime;
  let simulatedTime = 0;
  window.__testLifecycle = lifecycle;
  window.requestAnimationFrame = (callback) => {
    if (callback.name !== 'tick') return request(callback);
    const id = request((time) => {
      pending.delete(id);
      if (frameInterval && time !== lastFrameTime) {
        lastFrameTime = time;
        simulatedTime += frameInterval;
      }
      callback(frameInterval ? simulatedTime : time);
    });
    pending.add(id);
    lifecycle.maxPending = Math.max(lifecycle.maxPending, pending.size);
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    pending.delete(id);
    cancel(id);
  };
  addEventListener('pageshow', (event) => lifecycle.shows.push(event.persisted));
}

async function browser(t, frameInterval = 0) {
  const profile = await mkdtemp(join(tmpdir(), 'manga-09c-edge-'));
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
    if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.text);
    if (method === 'Log.entryAdded' && params.entry.level === 'error') errors.push(params.entry.text);
    if (method === 'Network.loadingFailed' && !params.canceled) errors.push(params.errorText);
    if (method === 'Network.responseReceived' && params.response.status >= 400) errors.push(params.response.url);
  });
  t.after(() => { client.close(); browserSession.close(); });
  const { send } = client;
  for (const domain of ['Page', 'Network', 'Runtime', 'Log']) await send(domain + '.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: '(' + watchLifecycle + ')(' + frameInterval + ')' });
  async function evaluate(fn, ...args) {
    const result = await send('Runtime.evaluate', {
      expression: '(' + fn + ')(...' + JSON.stringify(args) + ')', returnByValue: true, awaitPromise: true
    });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }

  async function ready(path, earlier) {
    await until(() => evaluate(() => ({
      path: location.pathname,
      complete: document.readyState === 'complete',
      enhanced: typeof window.__bubbleDiagnostics === 'function',
      time: performance.timeOrigin
    })), (state) => state?.path === path && state.complete && (path !== home || state.enhanced) &&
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
    const selector = '.wide-navigation a[href="' + path + '"]';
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
    const earlier = await evaluate(() => performance.timeOrigin);
    await send('Page.reload');
    await ready(home, earlier);
  }

  return { send, browserSession, tab, evaluate, click, mouse, center, ready, viewport, link, navigate, history, reload, errors };
}

async function snapshot(page) {
  return page.evaluate(() => {
    const state = window.__bubbleDiagnostics();
    const centers = [...document.querySelectorAll('button[data-bubble]')].map((button) => {
      const r = button.getBoundingClientRect();
      return [button.dataset.bubble, +(r.x + r.width / 2).toFixed(2), +(r.y + r.height / 2).toFixed(2)];
    });
    return {
      physicsInitialized: state.physicsInitialized, bodyCount: state.bodyCount,
      continuousMotionRunning: state.continuousMotionRunning, pointerDraggingEnabled: state.pointerDraggingEnabled,
      suspensionReasons: state.suspensionReasons, recentFrameCount: state.recentFrameCount, centers,
      lifecycle: { ...window.__testLifecycle }
    };
  });
}

async function checkFloating(page, report, label, { sampleMs = 720, minimumTravel = 0.35 } = {}) {
  const start = await snapshot(page);
  await wait(sampleMs);
  const end = await snapshot(page);
  const displacement = Object.fromEntries(end.centers.map(([id, x, y], i) => [
    id, +Math.hypot(x - start.centers[i][1], y - start.centers[i][2]).toFixed(2)
  ]));
  report.push({ label, start, end, displacement });
  assert.equal(start.physicsInitialized, true, label);
  assert.equal(start.bodyCount, points.length, label);
  assert.equal(start.continuousMotionRunning, true, label + ': ' + start.suspensionReasons.join(', '));
  assert.equal(start.pointerDraggingEnabled, true, label);
  assert.ok(end.recentFrameCount > start.recentFrameCount, label);
  for (const id of points) assert.ok(displacement[id] > minimumTravel, label + ': ' + id + ' moved ' + displacement[id] + ' px');
}

async function floatingAndDrag(page, report, label, measurement) {
  await checkFloating(page, report, label, measurement);
  const profile = await page.center('button[data-bubble="about"]');
  await page.mouse('mouseMoved', profile);
  await page.mouse('mousePressed', profile, 1);
  for (let step = 1; step <= 8; step++) {
    await page.mouse('mouseMoved', { x: profile.x + step * 8, y: profile.y + step * 2 }, 1);
    await wait(16);
  }
  const moved = await page.center('button[data-bubble="about"]');
  await page.mouse('mouseReleased', { x: profile.x + 64, y: profile.y + 16 });
  const dragDistance = +Math.hypot(moved.x - profile.x, moved.y - profile.y).toFixed(2);
  report.at(-1).firstDragDisplacement = dragDistance;
  assert.ok(dragDistance > 24, label + ': first drag moved ' + dragDistance + ' px');
  assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), null, label);
}

test('Step 09C: untouched bubbles move with 144 Hz frame intervals', async (t) => {
  const page = await browser(t, 1000 / 144);
  const measurement = { sampleMs: 1050, minimumTravel: 0.1 };
  await page.navigate(home);
  await checkFloating(page, movementReport, '144 Hz direct entry', measurement);
  await page.reload();
  await checkFloating(page, movementReport, '144 Hz reload', measurement);
  await page.link(projects);
  await page.link(home);
  await checkFloating(page, movementReport, '144 Hz header return', measurement);
  await page.history(-1, projects);
  await page.history(-1, home);
  await checkFloating(page, movementReport, '144 Hz Back', measurement);
  await page.history(1, projects);
  await page.history(1, home);
  await floatingAndDrag(page, movementReport, '144 Hz Forward', measurement);
  assert.deepEqual(page.errors, []);
});

test('Step 09C: real homepage navigation, history, visibility, movement and first drag', async (t) => {
  const page = await browser(t);
  const report = movementReport;

  await page.navigate(home);
  await floatingAndDrag(page, report, 'fresh direct entry');
  await page.reload();
  await floatingAndDrag(page, report, 'reload');

  const innerPaths = pages.filter((page) => page.path).map(({ path }) => home + path);
  for (let index = 0; index < 20; index++) {
    const path = innerPaths[index % innerPaths.length];
    await page.link(path);
    await page.link(home);
    await floatingAndDrag(page, report, 'header return ' + (index + 1) + ' from ' + path);
  }
  await page.link(projects);
  await page.click('main a[href="/en/' + exampleProject.path + '"]');
  await page.ready(home + exampleProject.path);
  await page.link(home);
  await floatingAndDrag(page, report, 'return from project detail');

  await page.link(projects);
  await page.link(home);
  await page.history(-1, projects);
  await page.history(-1, home);
  await floatingAndDrag(page, report, 'browser Back to Home');
  await page.history(1, projects);
  await page.history(1, home);
  await floatingAndDrag(page, report, 'browser Forward to Home');

  await page.click('button[data-bubble="projects"]');
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').dataset.phase),
    (phase) => phase === 'open', 'Projects preview ready');
  await page.click('#bubble-preview .preview-primary');
  await page.ready(projects);
  await page.history(-1, home);
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden),
    Boolean, 'Restored preview dismissed');
  await floatingAndDrag(page, report, 'browser Back from preview detail link');

  const other = await page.browserSession.send('Target.createTarget', { url: 'about:blank' });
  await page.browserSession.send('Target.activateTarget', other);
  const hidden = await until(() => page.evaluate(() => document.visibilityState), (value) => value === 'hidden', 'Background tab visibility');
  assert.equal(hidden, 'hidden');
  const frozen = await snapshot(page);
  await wait(160);
  assert.equal((await snapshot(page)).recentFrameCount, frozen.recentFrameCount);
  await page.browserSession.send('Target.activateTarget', { targetId: page.tab.id });
  await until(() => page.evaluate(() => document.visibilityState), (value) => value === 'visible', 'Foreground tab visibility');
  await floatingAndDrag(page, report, 'foreground tab');

  await page.browserSession.send('Target.activateTarget', other);
  await page.reload();
  await until(() => page.evaluate(() => document.visibilityState), (value) => value === 'hidden', 'Background loading visibility');
  assert.equal((await snapshot(page)).continuousMotionRunning, false);
  await page.browserSession.send('Target.activateTarget', { targetId: page.tab.id });
  await until(() => page.evaluate(() => document.visibilityState), (value) => value === 'visible', 'Foreground after background loading');
  await floatingAndDrag(page, report, 'first visible entry after background reload');
  await page.browserSession.send('Target.closeTarget', other);

  await page.click('[data-motion-control]');
  await page.link(projects);
  await page.link(home);
  const paused = await snapshot(page);
  assert.equal(paused.continuousMotionRunning, false, 'intentional pause across navigation');
  assert.ok(paused.suspensionReasons.includes('user-paused'));
  assert.equal(paused.pointerDraggingEnabled, true);
  await page.click('[data-motion-control]');
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await page.reload();
  const reduced = await snapshot(page);
  assert.equal(reduced.continuousMotionRunning, false);
  assert.equal(reduced.pointerDraggingEnabled, false);
  assert.ok(reduced.suspensionReasons.includes('reduced-motion'));
  await page.click('button[data-bubble="projects"]');
  assert.equal(await page.evaluate(() => document.querySelector('#bubble-preview').dataset.phase), 'open');
  assert.deepEqual(page.errors, []);
  t.diagnostic('Native pageshow records on history entries: ' + JSON.stringify(report.filter(({ label }) =>
    label.startsWith('browser')).map(({ label, end }) => [label, end.lifecycle.shows])));
});

test('Step 09C: one physics frame queue and continuous spatial expansion, collapse and switching', async (t) => {
  const page = await browser(t);
  await page.navigate(home);
  const bubble = 'button[data-bubble="projects"]';
  const initial = await page.center(bubble);
  await page.evaluate(() => {
    window.__sizeRecord = [];
    let first;
    function sample(time) {
      first ??= time;
      const panel = document.querySelector('#bubble-preview');
      if (!panel.hidden) {
        const r = panel.getBoundingClientRect();
        const state = window.__bubbleDiagnostics();
        const body = state.bodies.find(({ id }) => id === state.expandedBubble);
        window.__sizeRecord.push([time, r.width, r.x + r.width / 2, r.y + r.height / 2, body?.radius * 2]);
      }
      if (time - first < 690) requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });
  await page.click(bubble);
  await wait(720);
  const sizes = await page.evaluate(() => window.__sizeRecord);
  assert.ok(sizes.length >= 12);
  assert.ok(Math.hypot(sizes[0][2] - initial.x, sizes[0][3] - initial.y) < 15, 'visible origin follows the moving trigger');
  assert.ok(sizes.every(([, width, , , diameter]) => Math.abs(width - diameter) < 2), 'visual/solver diameters match');
  assert.ok(sizes.slice(1).every((item, index) => Math.abs(item[1] - sizes[index][1]) < 95), 'no one-frame geometry jump');
  assert.ok(sizes.slice(1).every((item, index) => item[1] + 0.1 >= sizes[index][1]), 'opens without diameter overshoot');
  await page.click({ x: 22, y: 380 });
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden), Boolean, 'outside dismissal');
  assert.equal(await page.evaluate(() => window.__testLifecycle.maxPending), 1, 'one queued physics tick during focus-restoring collapse');

  await page.click(bubble);
  await wait(650);
  await page.click('button[data-bubble="skills"]');
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').parentElement.querySelector('button[data-bubble]').dataset.bubble), (id) => id === 'skills', 'direct switch');
  await wait(660);
  await page.click('.preview-close');
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden), Boolean, 'final collapse');
  assert.equal(await page.evaluate(() => document.querySelectorAll('button[data-bubble]:not([hidden])').length), 8);
  await floatingAndDrag(page, movementReport, 'motion after direct switch and close');
  assert.deepEqual(page.errors, []);
});

test('Step 09C: history return clears a temporary keyboard focus lock', async (t) => {
  const page = await browser(t);
  await page.navigate(home);
  for (let i = 0; i < 20; i++) {
    await page.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    if ((await snapshot(page)).suspensionReasons.includes('keyboard-focus')) break;
  }
  assert.ok((await snapshot(page)).suspensionReasons.includes('keyboard-focus'), 'genuine keyboard navigation pauses while a bubble has focus');
  await page.navigate(projects);
  await page.history(-1, home);
  const restored = await snapshot(page);
  t.diagnostic('pageshow.persisted in keyboard history scenario: ' + JSON.stringify(restored.lifecycle.shows));
  await floatingAndDrag(page, movementReport, 'history entry after keyboard focus');
  assert.deepEqual(page.errors, []);
});

