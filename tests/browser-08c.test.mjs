import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';

async function launchEdge(port = 9245) {
  const userDataDir = await mkdtemp(join(tmpdir(), 'manga-08c-edge-'));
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
  const pageTarget = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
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

  async function inspectInvariants(label) {
    const check = await evaluate(`(() => {
      const layout = document.querySelector('[data-bubble-layout]');
      const scene = layout.closest('.manga-scene').getBoundingClientRect();
      const header = document.querySelector('.site-header').getBoundingClientRect();
      const footer = document.querySelector('.site-footer').getBoundingClientRect();
      const items = [...layout.querySelectorAll('.bubble-hub > li')];
      const sim = layout.__bubblePhysics.getSimulation();
      let visibleBubbles = 0;
      const dualVisible = [];
      const outOfBounds = [];

      for (const li of items) {
        const btn = li.querySelector('button.bubble');
        const panel = li.querySelector('.bubble-preview');
        const btnVis = btn && !btn.hidden && getComputedStyle(btn).display !== 'none';
        const panelVis = panel && !panel.hidden && getComputedStyle(panel).display !== 'none';
        if (btnVis) visibleBubbles++;
        if (panelVis) visibleBubbles++;
        if (btnVis && panelVis) dualVisible.push(btn.dataset.bubble);

        const activeEl = panelVis ? panel : btnVis ? btn : null;
        if (activeEl) {
          const r = activeEl.getBoundingClientRect();
          if (r.top < header.bottom - 2 || r.bottom > footer.top + 2 || r.left < scene.left - 2 || r.right > scene.right + 2) {
            outOfBounds.push({
              id: btn.dataset.bubble,
              top: r.top,
              bottom: r.bottom,
              headerBottom: header.bottom,
              footerTop: footer.top
            });
          }
        }
      }

      const orphanPanel = layout.querySelector(':scope > .bubble-preview');
      const orphanVis = orphanPanel && !orphanPanel.hidden && getComputedStyle(orphanPanel).display !== 'none';
      if (orphanVis) visibleBubbles++;

      return {
        bodyCount: sim ? sim.bodies.length : 0,
        visibleBubbles,
        dualVisible,
        outOfBounds,
        orphanVis: Boolean(orphanVis)
      };
    })()`);
    assert.equal(check.bodyCount, 8, `${label}: 8 physics bodies`);
    assert.equal(check.dualVisible.length, 0, `${label}: never both button and preview visible in same <li>: ${JSON.stringify(check.dualVisible)}`);
    assert.equal(check.orphanVis, false, `${label}: no orphaned visible preview`);
    assert.equal(check.visibleBubbles, 8, `${label}: exactly 8 visible bubble surfaces`);
    assert.equal(check.outOfBounds.length, 0, `${label}: all bubbles inside scene bounds (no footer/header overlap): ${JSON.stringify(check.outOfBounds)}`);
  }

  async function dragBubbleById(id, dx, dy) {
    const start = await evaluate(`(() => {
      const btn = document.querySelector('button[data-bubble="${id}"]');
      const r = btn.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: start.x, y: start.y, button: 'none' });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: start.x, y: start.y, button: 'left', buttons: 1, clickCount: 1 });
    await delay(25);
    const expandedOnDown = await evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`);
    assert.equal(expandedOnDown, false, `pointerdown on ${id} must not immediately open preview`);

    const steps = 14;
    for (let i = 1; i <= steps; i++) {
      const mx = start.x + (dx * i) / steps;
      const my = start.y + (dy * i) / steps;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: mx, y: my, button: 'left', buttons: 1 });
      await delay(14);
    }
    const mid = await evaluate(`(() => {
      const btn = document.querySelector('button[data-bubble="${id}"]');
      const r = btn.getBoundingClientRect();
      return {
        dragging: btn.hasAttribute('data-dragging'),
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2
      };
    })()`);
    assert.equal(mid.dragging, true, `${id} must enter dragging state after moving beyond 7px`);
    assert.ok(Math.hypot(mid.cx - start.x, mid.cy - start.y) > 15, `${id} must visibly follow pointer`);

    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: start.x + dx, y: start.y + dy, button: 'left', buttons: 0, clickCount: 1 });
    await delay(40);
    const expandedOnRelease = await evaluate(`document.querySelector('[data-bubble-layout]').hasAttribute('data-expanded')`);
    assert.equal(expandedOnRelease, false, `releasing dragged ${id} must not open preview`);
    return mid;
  }

  await send('Page.enable');
  await send('Runtime.enable');

  return {
    send,
    evaluate,
    setViewport,
    navigate,
    mouseClick,
    inspectInvariants,
    dragBubbleById,
    consoleErrors,
    failedRequests,
    async close() {
      ws.close();
      proc.kill();
      await delay(100);
    }
  };
}

test('Step 08C: all 8 bubbles drag reliably, and collapse never produces a ghost bubble', async () => {
  const browser = await launchEdge(9246);
  try {
    // A. Verify dragging works on standard 1280x720 laptop viewport as well as 1440x900
    await browser.setViewport(1280, 720, false);
    await browser.navigate('/en/');
    const motion1280 = await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.motion`);
    assert.equal(motion1280, 'running', 'Desktop motion & drag must be active at 1280x720');
    await browser.dragBubbleById('projects', -120, 70);

    // B. Full 8-bubble dragging test at 1440x900
    await browser.setViewport(1440, 900, false);
    await browser.navigate('/en/');
    const bubbleIds = ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact'];
    for (const id of bubbleIds) {
      const dx = id === 'future' || id === 'projects' ? -100 : 100;
      const dy = id === 'education' || id === 'contact' ? -90 : 80;
      await browser.dragBubbleById(id, dx, dy);
      await delay(300);
    }

    // C. Verify subsequent normal click after drag opens preview, and closing with Close button has zero ghost bubbles across intermediate frames
    const afterDragPos = await browser.dragBubbleById('projects', -140, 90);
    await browser.mouseClick(afterDragPos.cx, afterDragPos.cy);
    await delay(620);
    assert.equal(await browser.evaluate(`document.querySelector('[data-bubble-layout]').dataset.expanded`), 'projects');

    // Close via Close button and sample intermediate frames every 35ms
    const closePos = await browser.evaluate(`(() => {
      const r = document.querySelector('.preview-close').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseClick(closePos.x, closePos.y);
    for (let f = 0; f < 16; f++) {
      await delay(35);
      await browser.inspectInvariants(`projects-close-frame-${f}`);
    }

    // Immediately drag Projects after collapse
    await browser.dragBubbleById('projects', -90, 60);

    // D. Ghost bubble test for ALL 8 bubbles (including Contact at bottom!) via Close button and Escape
    for (const id of bubbleIds) {
      const pos = await browser.evaluate(`(() => {
        const r = document.querySelector('button[data-bubble="${id}"]').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      await browser.mouseClick(pos.x, pos.y);
      for (let f = 0; f < 8; f++) {
        await delay(75);
        await browser.inspectInvariants(`${id}-open-frame-${f}`);
      }

      if (id === 'contact' || id === 'education' || id === 'about') {
        const cPos = await browser.evaluate(`(() => {
          const r = document.querySelector('.preview-close').getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        })()`);
        await browser.mouseClick(cPos.x, cPos.y);
      } else {
        await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
        await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      }

      for (let f = 0; f < 15; f++) {
        await delay(35);
        await browser.inspectInvariants(`${id}-collapse-frame-${f}`);
      }

      // Verify clean collapsed state & restored icon/label & immediate drag
      const clean = await browser.evaluate(`(() => {
        const li = document.querySelector('button[data-bubble="${id}"]').parentElement;
        const btn = li.querySelector('button.bubble');
        return {
          hasState: li.hasAttribute('data-bubble-state'),
          hasInlineW: Boolean(li.style.width),
          btnHidden: btn.hidden,
          hasSvg: Boolean(btn.querySelector('svg')),
          textLen: btn.textContent.trim().length
        };
      })()`);
      assert.equal(clean.hasState, false);
      assert.equal(clean.hasInlineW, false);
      assert.equal(clean.btnHidden, false);
      assert.equal(clean.hasSvg, true);
      assert.ok(clean.textLen > 0);

      // Drag immediately after Escape or Close
      await browser.dragBubbleById(id, id === 'projects' || id === 'future' ? -60 : 60, id === 'contact' || id === 'education' ? -60 : 50);
    }

    // E. Dragging after pointercancel and after viewport resize
    await browser.evaluate(`(() => {
      const btn = document.querySelector('button[data-bubble="skills"]');
      btn.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 1 }));
    })()`);
    await browser.dragBubbleById('skills', 70, 50);

    await browser.setViewport(1366, 768, false);
    await delay(200);
    await browser.dragBubbleById('about', 80, -40);
    await browser.setViewport(1440, 900, false);
    await delay(200);

    // F. 55 mixed rapid interaction cycles (open, mid-expansion switch, mid-collapse open, Escape, drag)
    for (let cycle = 0; cycle < 55; cycle++) {
      const id = bubbleIds[cycle % bubbleIds.length];
      await browser.evaluate(`document.querySelector('button[data-bubble="${id}"]').click()`);
      await delay(cycle % 3 === 0 ? 90 : 210);
      if (cycle % 4 === 1) {
        await browser.evaluate(`document.querySelector('.preview-close')?.click()`);
        await delay(70);
      } else if (cycle % 4 === 2) {
        await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
        await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
        await delay(70);
      }
      await browser.inspectInvariants(`stress-cycle-${cycle}`);
    }

    // Close final open bubble and verify final clean state + dragging works
    await browser.evaluate(`document.querySelector('.preview-close')?.click()`);
    await delay(550);
    await browser.inspectInvariants('post-stress-settled');
    await browser.dragBubbleById('projects', -80, 60);

    assert.deepEqual(browser.consoleErrors, [], `Expected zero console errors, got: ${browser.consoleErrors.join('; ')}`);
    assert.deepEqual(browser.failedRequests, [], `Expected zero failed requests, got: ${browser.failedRequests.join('; ')}`);
  } finally {
    await browser.close();
  }
});
