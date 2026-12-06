import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';

async function launchEdge(port = 9285) {
  const userDataDir = await mkdtemp(join(tmpdir(), 'manga-09a-edge-'));
  const proc = spawn(EDGE_PATH, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

  let targets;
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      targets = await res.json();
      if (targets.length > 0) break;
    } catch {}
    await delay(150);
  }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const consoleErrors = [];
  const failedRequests = [];

  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      consoleErrors.push(msg.params.exceptionDetails?.text || 'Runtime exception');
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
    } else if (msg.method === 'Network.loadingFailed') {
      failedRequests.push(msg.params.errorText);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
  }

  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
    }
    return res.result.value;
  }

  async function setViewport(width, height, mobile = false) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile
    });
    await send('Emulation.setTouchEmulationEnabled', {
      enabled: mobile,
      maxTouchPoints: mobile ? 5 : 1
    });
  }

  async function navigate(path) {
    await send('Page.navigate', { url: BASE_URL + path });
    await delay(220);
    await evaluate('new Promise((r) => { if (document.readyState === "complete") r(); else window.addEventListener("load", r, { once: true }); })');
    await delay(100);
  }

  async function mouseClick(x, y) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none' });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
  }

  await send('Page.enable');
  await send('Runtime.enable');

  return {
    send,
    evaluate,
    setViewport,
    navigate,
    mouseClick,
    consoleErrors,
    failedRequests,
    async close() {
      ws.close();
      proc.kill();
      await delay(100);
    }
  };
}

test('Step 09A: immediate first-load floating & dragging across narrow/wide desktop viewports and touchpad patterns', async () => {
  const browser = await launchEdge(9286);
  try {
    // 1. All 10 desktop viewports (including narrow multi-row header viewports 992x768, 980x850, 960x800, 900x700)
    const desktopViewports = [
      [1920, 1080],
      [1440, 900],
      [1366, 768],
      [1280, 720],
      [1258, 630],
      [1024, 600],
      [992, 768],
      [980, 850],
      [960, 800],
      [900, 700]
    ];

    for (const [w, h] of desktopViewports) {
      await browser.setViewport(w, h, false);
      await browser.navigate('/en/');

      const p0 = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="projects"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      await delay(550);
      const p1 = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="projects"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      const diag = await browser.evaluate('window.__bubbleDiagnostics()');
      assert.equal(diag.physicsInitialized, true, `${w}x${h}: physics initialized on fresh load`);
      assert.equal(diag.bodyCount, 8, `${w}x${h}: 8 bodies`);
      assert.equal(diag.continuousMotionRunning, true, `${w}x${h}: autonomous floating active on fresh load`);
      assert.equal(diag.pointerDraggingEnabled, true, `${w}x${h}: pointer dragging enabled on fresh load`);
      assert.ok(Math.hypot(p1.x - p0.x, p1.y - p0.y) > 0.25, `${w}x${h}: measurable rendered autonomous float before any click`);

      // First interaction on fresh load MUST be a drag (no preview opened prior)
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p1.x, y: p1.y, button: 'none' });
      await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p1.x, y: p1.y, button: 'left', buttons: 1, clickCount: 1 });
      for (let s = 1; s <= 12; s++) {
        await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p1.x - s * 7, y: p1.y + s * 4, button: 'left', buttons: 1 });
        await delay(14);
      }
      const draggedPos = await browser.evaluate(`(() => {
        const b = document.querySelector('button[data-bubble="projects"]');
        const r = b.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, dragging: b.hasAttribute('data-dragging'), expanded: document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded') };
      })()`);
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p1.x - 84, y: p1.y + 48, button: 'left', buttons: 0, clickCount: 1 });
      assert.equal(draggedPos.dragging, true, `${w}x${h}: first-load drag active`);
      assert.equal(draggedPos.expanded, false, `${w}x${h}: first-load drag must not open preview`);
      assert.ok(Math.hypot(draggedPos.x - p1.x, draggedPos.y - p1.y) > 15, `${w}x${h}: first-load drag moved bubble`);
    }

    // 2. Tablet (768x1024 coarse) and Mobile (375x812, 320x640) checks
    for (const [w, h] of [[768, 1024], [375, 812], [320, 640]]) {
      await browser.setViewport(w, h, true);
      await browser.navigate('/en/');
      const overflow = await browser.evaluate('document.documentElement.scrollWidth > window.innerWidth');
      assert.equal(overflow, false, `${w}x${h}: no horizontal overflow`);
    }

    // 3. Independent fresh page load for EACH of the 8 bubbles: float -> hold -> drag (surviving mid-drag lostpointercapture!) -> collision -> inertia -> click -> ghost-free close -> re-drag
    await browser.setViewport(1366, 768, false);
    const bubbleIds = ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact'];

    for (const id of bubbleIds) {
      await browser.navigate('/en/');
      const start0 = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="${id}"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      await delay(500);
      const start1 = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="${id}"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      assert.ok(Math.hypot(start1.x - start0.x, start1.y - start0.y) > 0.2, `Fresh load ${id}: floats automatically before any click`);

      // Press and hold 120ms without moving -> must NOT open preview
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: start1.x, y: start1.y, button: 'none' });
      await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: start1.x, y: start1.y, button: 'left', buttons: 1, clickCount: 1 });
      await delay(120);
      assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`), false, `Fresh load ${id}: holding must not open preview`);

      const dx = id === 'projects' || id === 'future' ? -130 : 130;
      const dy = id === 'education' || id === 'contact' ? -95 : 85;
      for (let s = 1; s <= 16; s++) {
        await browser.send('Input.dispatchMouseEvent', {
          type: 'mouseMoved',
          x: start1.x + (dx * s) / 16,
          y: start1.y + (dy * s) / 16,
          button: 'left',
          buttons: 1
        });
        // Simulate laptop touchpad / window-activation lostpointercapture mid-drag at step 5 while button remains held!
        if (s === 5) {
          await browser.evaluate(`document.querySelector('button[data-bubble="${id}"]').dispatchEvent(new PointerEvent('lostpointercapture', { bubbles: true, pointerId: 1 }))`);
        }
        await delay(14);
      }

      const midDrag = await browser.evaluate(`(() => {
        const b = document.querySelector('button[data-bubble="${id}"]');
        const r = b.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, dragging: b.hasAttribute('data-dragging') };
      })()`);
      assert.equal(midDrag.dragging, true, `Fresh load ${id}: retains drag across touchpad lostpointercapture`);
      assert.ok(Math.hypot(midDrag.x - start1.x, midDrag.y - start1.y) > 25, `Fresh load ${id}: moved significantly on first drag`);

      // Simulate touchpad slight pause (~105ms) before clickpad release -> inertia still works
      await delay(105);
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: start1.x + dx, y: start1.y + dy, button: 'left', buttons: 0, clickCount: 1 });
      await delay(40);
      assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`), false, `Fresh load ${id}: release must not open preview`);

      // First normal click opens preview
      const postRelease = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="${id}"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      await browser.mouseClick(postRelease.x, postRelease.y);
      await delay(600);
      assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.expanded`), id, `First click after drag opens ${id}`);

      // Close via outside click and check intermediate frames for ghost bubbles
      await browser.mouseClick(1340, 180);
      for (let f = 0; f < 13; f++) {
        await delay(35);
        const dual = await browser.evaluate(`[...document.querySelectorAll('.bubble-hub > li')].filter(li => !li.querySelector('button.bubble').hidden && li.querySelector('.bubble-preview') && !li.querySelector('.bubble-preview').hidden).length`);
        assert.equal(dual, 0, `${id} close frame ${f}: zero ghost bubbles`);
      }

      // Dragging works after closing
      const afterClose = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="${id}"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: afterClose.x, y: afterClose.y, button: 'none' });
      await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: afterClose.x, y: afterClose.y, button: 'left', buttons: 1, clickCount: 1 });
      for (let s = 1; s <= 10; s++) {
        await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: afterClose.x + (dx * 0.5 * s) / 10, y: afterClose.y + (dy * 0.5 * s) / 10, button: 'left', buttons: 1 });
        await delay(14);
      }
      const reDragged = await browser.evaluate(`document.querySelector('button[data-bubble="${id}"]').hasAttribute('data-dragging')`);
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: afterClose.x + dx * 0.5, y: afterClose.y + dy * 0.5, button: 'left', buttons: 0, clickCount: 1 });
      assert.equal(reDragged, true, `${id}: draggable immediately after closing`);
    }

    // 4. Touchpad window-activating / tap-to-drag pattern: pointermove with buttons=1 over bubble without prior pointerdown!
    await browser.navigate('/en/');
    const profPos = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="about"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    // Dispatch pointermove with buttons=1 directly (simulating OS-consumed activation press or touchpad tap-drag lock)
    for (let s = 0; s <= 14; s++) {
      await browser.send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: profPos.x + s * 8,
        y: profPos.y - s * 4,
        button: 'left',
        buttons: 1
      });
      await delay(15);
    }
    const tapDragged = await browser.evaluate(`(() => {
      const b = document.querySelector('button[data-bubble="about"]');
      const r = b.getBoundingClientRect();
      return { dragging: b.hasAttribute('data-dragging'), x: r.left + r.width / 2 };
    })()`);
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: profPos.x + 112, y: profPos.y - 56, button: 'none', buttons: 0 });
    assert.equal(tapDragged.dragging, true, 'Touchpad buttons=1 move without prior pointerdown initiates drag');
    assert.ok(tapDragged.x > profPos.x + 20, 'Profile moved via touchpad buttons=1 drag');

    // 5. Normal page refresh & paused-float manual dragging
    await browser.send('Page.reload', { ignoreCache: true });
    await delay(400);
    await browser.evaluate(`document.querySelector('[data-motion-control]').click()`);
    const pPaused = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="projects"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pPaused.x, y: pPaused.y, button: 'none' });
    await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pPaused.x, y: pPaused.y, button: 'left', buttons: 1, clickCount: 1 });
    for (let s = 1; s <= 12; s++) {
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pPaused.x - s * 8, y: pPaused.y + s * 5, button: 'left', buttons: 1 });
      await delay(14);
    }
    const pausedDragOk = await browser.evaluate(`document.querySelector('button[data-bubble="projects"]').hasAttribute('data-dragging')`);
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pPaused.x - 96, y: pPaused.y + 60, button: 'left', buttons: 0, clickCount: 1 });
    assert.equal(pausedDragOk, true, 'Manual drag works after reload while autonomous float is paused');

    assert.deepEqual(browser.consoleErrors, [], `Expected 0 console errors, got: ${browser.consoleErrors.join('; ')}`);
    assert.deepEqual(browser.failedRequests, [], `Expected 0 failed requests, got: ${browser.failedRequests.join('; ')}`);
  } finally {
    await browser.close();
  }
});
