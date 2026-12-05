import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const [base, label, video] = process.argv.slice(2);
const home = '/en/';
const profile = await mkdtemp(join(tmpdir(), 'manga-09c-probe-'));
const browser = spawn(process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-gpu',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
], { stdio: 'ignore' });

async function until(fn) {
  for (let attempt = 0; attempt < 180; attempt++) {
    const value = await fn();
    if (value) return value;
    await wait(50);
  }
  throw new Error('Browser operation timed out');
}

function instrument(frameMs) {
  const request = window.requestAnimationFrame.bind(window);
  const cancel = window.cancelAnimationFrame.bind(window);
  const pending = new Set();
  const trace = { phase: 'idle', rows: [], shows: [], depth: 0 };
  let previousTime;
  let virtualTime = 0;
  window.motionTrace = trace;
  window.addEventListener('pageshow', (event) => trace.shows.push(event.persisted));
  window.requestAnimationFrame = (callback) => {
    const id = request((time) => {
      pending.delete(id);
      if (frameMs && callback.name === 'tick') {
        if (time !== previousTime) virtualTime += frameMs;
        previousTime = time;
        time = virtualTime;
      }
      callback(time);
      let layout = document.querySelector('button[data-bubble]');
      while (layout && !layout.__bubblePhysics) layout = layout.parentElement;
      const simulation = layout?.__bubblePhysics.getSimulation();
      if (simulation && callback.name === 'tick') {
        trace.rows.push([trace.phase, time, pending.size, simulation.bodies.map((b) => [b.id, b.x, b.y, b.vx, b.vy, b.radius])]);
      }
    });
    if (callback.name === 'tick') {
      pending.add(id);
      trace.depth = Math.max(trace.depth, pending.size);
    }
    return id;
  };
  window.cancelAnimationFrame = (id) => { pending.delete(id); cancel(id); };
}

let socket;
try {
  const portData = await until(() => readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => ''));
  const endpoint = 'http://127.0.0.1:' + portData.split(/\r?\n/)[0];
  const tabs = await (await fetch(endpoint + '/json/list')).json();
  socket = new WebSocket(tabs.find((tab) => tab.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let next = 0;
  const pending = new Map();
  const responses = new Map();
  const frames = [];
  const errors = [];
  function send(method, params = {}) {
    const id = ++next;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    const { method, params } = message;
    if (message.id) {
      const command = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) command.reject(new Error(JSON.stringify(message.error)));
      else command.resolve(message.result);
    }
    if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description);
    if (method === 'Network.responseReceived' && /\.(css|mjs)$/.test(params.response.url)) responses.set(params.requestId, params.response);
    if (method === 'Page.screencastFrame') {
      frames.push([params.metadata.timestamp, params.data]);
      void send('Page.screencastFrameAck', { sessionId: params.sessionId });
    }
  });
  for (const domain of ['Page', 'Runtime', 'Network']) await send(domain + '.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const frameInterval = Number(process.env.MANGA_TEST_FRAME_MS || 0);
  if (!video || frameInterval) await send('Page.addScriptToEvaluateOnNewDocument', { source: '(' + instrument + ')(' + frameInterval + ')' });

  async function evaluate(fn, ...args) {
    const result = await send('Runtime.evaluate', { expression: '(' + fn + ')(...' + JSON.stringify(args) + ')', returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  async function ready(path) {
    await until(() => evaluate((path, home) => location.pathname === path && document.readyState === 'complete' && (path !== home || !!window.__bubbleDiagnostics), path, home));
  }
  function snapshot() {
    return evaluate(() => ({
      ...window.__bubbleDiagnostics(),
      pageFocused: document.hasFocus(),
      centers: [...document.querySelectorAll('button[data-bubble]')].map((button) => {
        const r = button.getBoundingClientRect();
        return [button.dataset.bubble, +(r.x + r.width / 2).toFixed(2), +(r.y + r.height / 2).toFixed(2)];
      })
    }));
  }
  async function point(selector) {
    return evaluate((selector) => {
      const rect = document.querySelector(selector).getBoundingClientRect();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    }, selector);
  }
  async function mouse(type, point, buttons = 0) {
    await send('Input.dispatchMouseEvent', { type, ...point, buttons, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 });
  }
  async function click(selector) {
    const coords = await point(selector);
    await mouse('mouseMoved', coords);
    await mouse('mousePressed', coords, 1);
    await mouse('mouseReleased', coords);
  }
  async function stage(name, duration = 0) {
    if (!video) await evaluate((name) => { window.motionTrace.phase = name; }, name);
    if (duration) await wait(duration);
  }

  await send('Page.navigate', { url: base + home });
  await ready(home);
  if (video) {
    await evaluate(() => {
      const marker = document.createElement('span');
      Object.assign(marker.style, {
        position: 'fixed', zIndex: '10000', width: '17px', height: '17px',
        border: '2px solid #48276f', boxShadow: '0 0 0 2px white', borderRadius: '50%',
        pointerEvents: 'none', translate: '-100px -100px'
      });
      document.body.append(marker);
      const update = (event) => {
        marker.style.translate = (event.clientX - 8) + 'px ' + (event.clientY - 8) + 'px';
        marker.style.background = event.buttons ? '#654393bc' : '#ffffff80';
      };
      for (const type of ['pointermove', 'pointerdown', 'pointerup']) document.addEventListener(type, update, { capture: true });
    });
    await send('Page.startScreencast', { format: 'jpeg', quality: 82, maxWidth: 1280, maxHeight: 800 });
  }
  const start = await snapshot();
  await stage('idle', 1000);
  const end = await snapshot();

  const profileStart = await point('button[data-bubble="about"]');
  await mouse('mouseMoved', profileStart);
  await stage('drag');
  await mouse('mousePressed', profileStart, 1);
  const destination = await point('button[data-bubble="projects"]');
  let cursor = profileStart;
  for (let step = 1; step <= 20; step++) {
    const fraction = 0.66 * step / 20;
    cursor = { x: profileStart.x + (destination.x - profileStart.x) * fraction, y: profileStart.y + (destination.y - profileStart.y) * fraction };
    await mouse('mouseMoved', cursor, 1);
    await wait(16);
  }
  await stage('release');
  await mouse('mouseReleased', cursor);
  await wait(250);
  await stage('return', 1050);
  const beforeOpen = await snapshot();
  await stage('expansion');
  await click('button[data-bubble="projects"]');
  const afterOpen = await snapshot();
  await wait(850);
  await stage('collapse');
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 23, y: 372, button: 'left', buttons: 1, clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 23, y: 372, button: 'left', buttons: 0, clickCount: 1 });
  await wait(950);
  await stage('resumed', 800);
  const afterClose = await snapshot();

  if (video) {
    await send('Page.stopScreencast');
    const first = frames[0][0];
    const encoder = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '60', '-i', '-', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', video], { stdio: ['pipe', 'ignore', 'inherit'] });
    const encoding = new Promise((resolve, reject) => { encoder.on('error', reject); encoder.on('exit', (code) => code ? reject(new Error('ffmpeg: ' + code)) : resolve()); });
    let index = 0;
    for (let frame = 0; frame <= Math.round((frames.at(-1)[0] - first) * 60); frame++) {
      while (index + 1 < frames.length && Math.round((frames[index + 1][0] - first) * 60) <= frame) index++;
      if (!encoder.stdin.write(Buffer.from(frames[index][1], 'base64'))) await new Promise((resolve) => encoder.stdin.once('drain', resolve));
    }
    encoder.stdin.end();
    await encoding;
  }

  const trace = video ? undefined : await evaluate(() => window.motionTrace);
  const assets = await Promise.all([...responses].map(async ([id, response]) => {
    const payload = await send('Network.getResponseBody', { requestId: id });
    return { url: response.url, status: response.status, cache: response.headers['Cache-Control'], cached: response.fromDiskCache, sha256: createHash('sha256').update(Buffer.from(payload.body, payload.base64Encoded ? 'base64' : 'utf8')).digest('hex') };
  }));
  const reportPath = join(tmpdir(), 'manga-09c-' + label + '.json');
  await writeFile(reportPath, JSON.stringify({ start, end, beforeOpen, afterOpen, afterClose, trace, assets, errors }));
  const motion = (a, b) => Object.fromEntries(a.centers.map(([id, x, y], i) => [id, +Math.hypot(x - b.centers[i][1], y - b.centers[i][2]).toFixed(2)]));
  const phaseSummary = {};
  for (const phase of ['idle', 'drag', 'release', 'return', 'expansion', 'collapse', 'resumed']) {
    const rows = trace?.rows.filter((row) => row[0] === phase) ?? [];
    const gaps = rows.slice(1).map((row, i) => row[1] - rows[i][1]).sort((a, b) => a - b);
    const displacement = rows.slice(1).flatMap((row, i) => row[3].map((b, j) => Math.hypot(b[1] - rows[i][3][j][1], b[2] - rows[i][3][j][2])));
    if (gaps.length) phaseSummary[phase] = { ticks: rows.length, duplicateTimes: gaps.filter((n) => n === 0).length, p95Ms: gaps[Math.floor(gaps.length * .95)], maxMs: gaps.at(-1), maxBodyStepPx: +Math.max(...displacement).toFixed(2) };
  }
  console.log(JSON.stringify({ reportPath, assets, motion: motion(start, end), scene: start.scene, pointer: start.pointerCapabilities, status: [start.suspensionReasons, beforeOpen.suspensionReasons, afterOpen.suspensionReasons, afterClose.suspensionReasons], maxPending: trace?.depth, phaseSummary, errors }, null, 2));
} finally {
  socket?.close();
  browser.kill();
}
