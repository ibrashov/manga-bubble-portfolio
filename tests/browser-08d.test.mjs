import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';

async function launchEdge(port = 9281) {
  const userDataDir = await mkdtemp(join(tmpdir(), 'manga-08d-edge-'));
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
    await delay(250);
    await evaluate('new Promise((r) => { if (document.readyState === "complete") r(); else window.addEventListener("load", r, { once: true }); })');
    await delay(120);
  }

  async function mouseClick(x, y) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none' });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
  }

  async function dragBubble(id, dx, dy, steps = 16) {
    const start = await evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="${id}"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: start.x, y: start.y, button: 'none' });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: start.x, y: start.y, button: 'left', buttons: 1, clickCount: 1 });
    await delay(20);
    assert.equal(await evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`), false, 'pointerdown must not open preview');
    for (let i = 1; i <= steps; i++) {
      await send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: start.x + (dx * i) / steps,
        y: start.y + (dy * i) / steps,
        button: 'left',
        buttons: 1
      });
      await delay(14);
    }
    const mid = await evaluate(`(() => {
      const b = document.querySelector('button[data-bubble="${id}"]');
      const r = b.getBoundingClientRect();
      return { dragging: b.hasAttribute('data-dragging'), cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    })()`);
    assert.equal(mid.dragging, true, `${id} must be dragging`);
    assert.ok(Math.hypot(mid.cx - start.x, mid.cy - start.y) > 12, `${id} must visibly follow pointer`);
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: start.x + dx, y: start.y + dy, button: 'left', buttons: 0, clickCount: 1 });
    await delay(30);
    assert.equal(await evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`), false, 'drag release must not open preview');
    return mid;
  }

  async function checkNoGhostOrFooterOverlap(label) {
    const res = await evaluate(`(() => {
      const layout = document.querySelector('[data-bubble-layout]');
      const footerTop = document.querySelector('.site-footer').getBoundingClientRect().top;
      const items = [...layout.querySelectorAll('.bubble-hub > li')];
      let dual = 0;
      let visible = 0;
      let maxBottom = 0;
      for (const li of items) {
        const b = li.querySelector('button.bubble');
        const p = li.querySelector('.bubble-preview');
        const bv = b && !b.hidden;
        const pv = p && !p.hidden;
        if (bv) { visible++; maxBottom = Math.max(maxBottom, b.getBoundingClientRect().bottom); }
        if (pv) { visible++; maxBottom = Math.max(maxBottom, p.getBoundingClientRect().bottom); }
        if (bv && pv) dual++;
      }
      return { dual, visible, maxBottom, footerTop };
    })()`);
    assert.equal(res.dual, 0, `${label}: zero dual-visible bubble surfaces`);
    assert.equal(res.visible, 8, `${label}: strictly 8 visible bubble surfaces`);
    assert.ok(res.maxBottom <= res.footerTop + 2, `${label}: no footer overlap (${res.maxBottom} <= ${res.footerTop})`);
  }

  await send('Page.enable');
  await send('Runtime.enable');

  return {
    send, evaluate, setViewport, navigate, mouseClick, dragBubble, checkNoGhostOrFooterOverlap,
    consoleErrors, failedRequests,
    async close() { ws.close(); proc.kill(); await delay(100); }
  };
}

test('Step 08D: live floating, separated drag eligibility, outside-click dismissal, direct switch, realistic viewports & 60-cycle stress', async () => {
  const browser = await launchEdge(9282);
  try {
    // 1. Realistic desktop viewports check: autonomous floating + dragging + diagnostics
    const desktopViewports = [
      [1920, 1080],
      [1440, 900],
      [1366, 768],
      [1280, 720],
      [1258, 630],
      [1280, 600],
      [1024, 600]
    ];
    for (const [w, h] of desktopViewports) {
      await browser.setViewport(w, h, false);
      await browser.navigate('/en/');
      await delay(300);
      const diag = await browser.evaluate(`window.__bubbleDiagnostics()`);
      assert.equal(diag.physicsInitialized, true, `${w}x${h}: physics initialized`);
      assert.equal(diag.continuousMotionRunning, true, `${w}x${h}: autonomous floating running`);
      assert.equal(diag.pointerDraggingEnabled, true, `${w}x${h}: pointer dragging enabled`);
      assert.equal(diag.bodyCount, 8, `${w}x${h}: 8 bodies`);
      assert.ok(diag.recentFrameCount > 5, `${w}x${h}: rAF loop running (${diag.recentFrameCount} frames)`);
    }

    // 2. Autonomous floating rendered DOM measurement over 1.2s at 1440x900
    await browser.setViewport(1440, 900, false);
    await browser.navigate('/en/');
    const t0 = await browser.evaluate(`[...document.querySelectorAll('button[data-bubble]')].map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.bubble, x: r.left + r.width/2, y: r.top + r.height/2 }; })`);
    await delay(1200);
    const t1 = await browser.evaluate(`[...document.querySelectorAll('button[data-bubble]')].map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.bubble, x: r.left + r.width/2, y: r.top + r.height/2 }; })`);
    for (let i = 0; i < 8; i++) {
      const moved = Math.hypot(t1[i].x - t0[i].x, t1[i].y - t0[i].y);
      assert.ok(moved > 0.4, `Bubble ${t0[i].id} must visibly float over time (moved=${moved.toFixed(2)}px)`);
    }

    // 3. Separated drag eligibility: dragging works even when autonomous floating is paused via Pause button!
    await browser.evaluate(`document.querySelector('[data-motion-control]').click()`);
    const pausedDiag = await browser.evaluate(`window.__bubbleDiagnostics()`);
    assert.equal(pausedDiag.continuousMotionRunning, false);
    assert.equal(pausedDiag.pointerDraggingEnabled, true, 'Dragging remains enabled when user pauses autonomous float');
    await browser.dragBubble('projects', -110, 70);
    // Resume autonomous float
    await browser.evaluate(`document.querySelector('[data-motion-control]').click()`);
    await delay(150);
    assert.equal(await browser.evaluate(`window.__bubbleDiagnostics().continuousMotionRunning`), true);

    // 4. Visibility resume check
    await browser.evaluate(`Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange'));`);
    assert.equal(await browser.evaluate(`window.__bubbleDiagnostics().continuousMotionRunning`), false);
    await browser.evaluate(`Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange'));`);
    await delay(80);
    assert.equal(await browser.evaluate(`window.__bubbleDiagnostics().continuousMotionRunning`), true, 'Motion resumes when page becomes visible');

    // 5. All 8 bubbles drag + immediate post-drag click + outside-click dismissal across all 8 categories
    const bubbleIds = ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact'];
    for (const id of bubbleIds) {
      const dx = id === 'projects' || id === 'future' ? -90 : 90;
      const dy = id === 'education' || id === 'contact' ? -70 : 70;
      const pos = await browser.dragBubble(id, dx, dy);
      // Immediate post-drag click opens preview
      await browser.mouseClick(pos.cx, pos.cy);
      await delay(620);
      assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.expanded`), id, `Immediate post-drag click opens ${id}`);

      // Clicking inside preview must NOT dismiss it
      const inside = await browser.evaluate(`(() => { const r = document.querySelector('.preview-content h2').getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2 }; })()`);
      await browser.mouseClick(inside.x, inside.y);
      await delay(100);
      assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.expanded`), id, `Clicking inside ${id} preview must not dismiss it`);

      // Clicking empty background outside expanded bubble & other bubbles dismisses it
      const emptyPoint = await browser.evaluate(`(() => {
        const scene = document.querySelector('.manga-scene').getBoundingClientRect();
        const rects = [...document.querySelectorAll('.bubble-hub > li button.bubble:not([hidden]), .bubble-hub > li .bubble-preview:not([hidden]), [data-motion-control]')].map(el => el.getBoundingClientRect());
        for (let y = scene.top + 80; y < scene.bottom - 30; y += 45) {
          for (let x = scene.left + 30; x < scene.right - 30; x += 45) {
            if (!rects.some(r => x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12)) {
              return { x, y };
            }
          }
        }
        return { x: scene.right - 25, y: scene.top + 85 };
      })()`);
      await browser.mouseClick(emptyPoint.x, emptyPoint.y);

      for (let f = 0; f < 14; f++) {
        await delay(35);
        await browser.checkNoGhostOrFooterOverlap(`${id}-outside-close-${f}`);
      }
      assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`), false, `Outside click closed ${id}`);
      assert.equal(await browser.evaluate(`window.__bubbleDiagnostics().continuousMotionRunning`), true, `Autonomous floating resumed after closing ${id}`);
    }

    // 6. Direct switching with 1 click & completed drag not treated as outside click
    await browser.evaluate(`document.querySelector('button[data-bubble="education"]').click()`);
    await delay(600);
    const skillsPos = await browser.evaluate(`(() => { const r = document.querySelector('button[data-bubble="skills"]').getBoundingClientRect(); return { x: r.left+r.width/2, y: r.top+r.height/2 }; })()`);
    await browser.mouseClick(skillsPos.x, skillsPos.y);
    await delay(620);
    assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.expanded`), 'skills', 'Direct 1-click switch from Education to Skills');

    // Dragging inside preview and releasing outside must NOT dismiss preview
    const h2 = await browser.evaluate(`(() => { const r = document.querySelector('.preview-content h2').getBoundingClientRect(); return { x: r.left+r.width/2, y: r.top+r.height/2 }; })()`);
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: h2.x, y: h2.y, button: 'none' });
    await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: h2.x, y: h2.y, button: 'left', buttons: 1, clickCount: 1 });
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: h2.x + 350, y: h2.y + 100, button: 'left', buttons: 1 });
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: h2.x + 350, y: h2.y + 100, button: 'left', buttons: 0, clickCount: 1 });
    await delay(100);
    assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.expanded`), 'skills', 'Pressing inside and releasing outside must not dismiss preview');

    // Close via empty background
    await browser.mouseClick(1410, 180);
    await delay(500);

    // 7. 64 mixed stress cycles (clicks, drags, outside clicks, direct switches, Escape)
    for (let c = 0; c < 64; c++) {
      const id = bubbleIds[c % bubbleIds.length];
      if (c % 5 === 0) {
        if (await browser.evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`)) {
          await browser.mouseClick(1415, 220);
          await delay(500);
        }
        await browser.dragBubble(id, id === 'projects' || id === 'future' ? -50 : 50, id === 'contact' || id === 'education' ? -50 : 50, 8);
      } else {
        await browser.evaluate(`document.querySelector('button[data-bubble="${id}"]').click()`);
        await delay(c % 2 === 0 ? 110 : 220);
        if (c % 3 === 1) {
          await browser.mouseClick(1415, 220);
          await delay(90);
        } else if (c % 4 === 3) {
          await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
          await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
          await delay(90);
        }
      }
      await browser.checkNoGhostOrFooterOverlap(`stress-08d-${c}`);
    }

    // Close any open bubble and verify physics & all 8 bubbles remain operational
    await browser.mouseClick(1415, 220);
    await delay(550);
    await browser.evaluate(`document.activeElement?.blur()`);
    await delay(120);
    const finalDiag = await browser.evaluate(`window.__bubbleDiagnostics()`);
    assert.equal(finalDiag.continuousMotionRunning, true, 'Physics operational after 64 stress cycles');
    assert.equal(finalDiag.pointerDraggingEnabled, true);
    assert.equal(finalDiag.bodyCount, 8);
    await browser.dragBubble('about', 75, -35);

    assert.deepEqual(browser.consoleErrors, [], `Expected 0 console errors, got: ${browser.consoleErrors.join('; ')}`);
    assert.deepEqual(browser.failedRequests, [], `Expected 0 failed requests, got: ${browser.failedRequests.join('; ')}`);
  } finally {
    await browser.close();
  }
});
