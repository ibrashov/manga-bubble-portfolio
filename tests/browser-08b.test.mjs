import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';

async function launchEdge(port = 9234) {
  const userDataDir = await mkdtemp(join(tmpdir(), 'manga-08b-edge-'));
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
  const events = [];
  const consoleErrors = [];
  const failedRequests = [];

  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) {
      events.push(msg);
      if (msg.method === 'Runtime.exceptionThrown') {
        consoleErrors.push(msg.params.exceptionDetails?.text || 'Runtime exception');
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
      } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
        if (!String(msg.params.entry.url || '').includes('/missing-route')) {
          consoleErrors.push(msg.params.entry.text);
        }
      } else if (msg.method === 'Network.loadingFailed') {
        failedRequests.push(msg.params.errorText);
      }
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

  async function setViewport(width, height, mobile = false, finePointer = !mobile) {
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

  async function mouseDrag(fromX, fromY, toX, toY, steps = 28, holdSteps = 8, waypoints = null) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: fromX, y: fromY, button: 'none' });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: fromX, y: fromY, button: 'left', buttons: 1, clickCount: 1 });
    const pts = waypoints ? [{ x: fromX, y: fromY }, ...waypoints, { x: toX, y: toY }] : [{ x: fromX, y: fromY }, { x: toX, y: toY }];
    const perSeg = Math.max(8, Math.ceil(steps / (pts.length - 1)));
    for (let s = 0; s < pts.length - 1; s++) {
      const a = pts[s];
      const b = pts[s + 1];
      for (let i = 1; i <= perSeg; i++) {
        const x = a.x + (b.x - a.x) * (i / perSeg);
        const y = a.y + (b.y - a.y) * (i / perSeg);
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'left', buttons: 1 });
        await delay(16);
      }
    }
    for (let h = 0; h < holdSteps; h++) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: toX, y: toY, button: 'left', buttons: 1 });
      await delay(16);
    }
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: toX, y: toY, button: 'left', buttons: 0, clickCount: 1 });
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Network.enable');

  return {
    send,
    evaluate,
    setViewport,
    navigate,
    mouseClick,
    mouseDrag,
    consoleErrors,
    failedRequests,
    async close() {
      ws.close();
      proc.kill();
      await delay(100);
    }
  };
}

test('Step 07 & Step 08B full browser regression and in-place expansion verification', async () => {
  const browser = await launchEdge(9241);
  try {
    // 1. All 12 static routes & missing route 404
    const routes = [
      '/', '/en/', '/en/about/', '/en/projects/', '/en/projects/ai-clip-finder/',
      '/en/skills/', '/en/education/', '/en/achievements/', '/en/activities/',
      '/en/future/', '/en/contact/', '/en/privacy/'
    ];
    for (const r of routes) {
      const resp = await fetch(BASE_URL + r);
      assert.equal(resp.status, 200, `Route ${r} should return 200`);
    }
    const missing = await fetch(BASE_URL + '/en/missing-route/');
    assert.equal(missing.status, 404, 'Unknown route should return 404');

    // 2. Desktop 1440x900: All 8 bubbles expand in place, no duplicates, 8 physics bodies, no left-side grid
    await browser.setViewport(1440, 900, false);
    await browser.navigate('/en/');

    const initialCheck = await browser.evaluate(`(() => {
      const layout = document.querySelector('[data-bubble-layout]');
      const sim = layout.__bubblePhysics.getSimulation();
      const buttons = [...layout.querySelectorAll('button[data-bubble]')];
      return {
        motion: layout.dataset.motion,
        bodyCount: sim.bodies.length,
        buttonCount: buttons.length,
        nestedInteractive: layout.querySelectorAll('button button, button a, a button, a a').length
      };
    })()`);
    assert.equal(initialCheck.motion, 'running');
    assert.equal(initialCheck.bodyCount, 8);
    assert.equal(initialCheck.buttonCount, 8);
    assert.equal(initialCheck.nestedInteractive, 0);

    const bubbleIds = ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact'];
    for (const id of bubbleIds) {
      const before = await browser.evaluate(`(() => {
        const layout = document.querySelector('[data-bubble-layout]');
        const sim = layout.__bubblePhysics.getSimulation();
        const body = sim.bodies.find((b) => b.id === '${id}');
        const btn = layout.querySelector('button[data-bubble="${id}"]');
        const r = btn.getBoundingClientRect();
        return { x: body.x, y: body.y, radius: body.radius, cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width };
      })()`);

      await browser.mouseClick(before.cx, before.cy);
      await delay(100);

      // Mid-expansion check: growing collision radius & starting near actual position
      const mid = await browser.evaluate(`(() => {
        const layout = document.querySelector('[data-bubble-layout]');
        const sim = layout.__bubblePhysics.getSimulation();
        const body = sim.bodies.find((b) => b.id === '${id}');
        const btn = layout.querySelector('button[data-bubble="${id}"]');
        const panel = layout.querySelector('.bubble-preview');
        return {
          bodyCount: sim.bodies.length,
          radius: body.radius,
          btnHidden: btn.hidden,
          panelParentMatches: panel.parentElement === btn.parentElement
        };
      })()`);
      assert.equal(mid.bodyCount, 8, `Physics body count must remain 8 for ${id}`);
      assert.ok(mid.radius > before.radius, `Collision radius must grow during expansion for ${id}`);
      assert.equal(mid.btnHidden, true, `Collapsed button must be hidden so there is no duplicate for ${id}`);
      assert.equal(mid.panelParentMatches, true, `Preview must render inside the selected bubble item for ${id}`);

      await delay(650);

      // Settled expanded state check
      const settled = await browser.evaluate(`(() => {
        const layout = document.querySelector('[data-bubble-layout]');
        const scene = layout.closest('.manga-scene').getBoundingClientRect();
        const sim = layout.__bubblePhysics.getSimulation();
        const body = sim.bodies.find((b) => b.id === '${id}');
        const panel = layout.querySelector('.bubble-preview');
        const pr = panel.getBoundingClientRect();
        const content = panel.querySelector('.preview-content');
        const cr = content.getBoundingClientRect();
        const closeBtn = panel.querySelector('.preview-close').getBoundingClientRect();
        const actionLink = panel.querySelector('.preview-primary').getBoundingClientRect();
        const hubComputed = getComputedStyle(layout.querySelector('.bubble-hub')).display;
        const visibleButtons = [...layout.querySelectorAll('button[data-bubble]')].filter((b) => !b.hidden);
        const overlaps = [];
        for (let i = 0; i < sim.bodies.length; i++) {
          for (let j = i + 1; j < sim.bodies.length; j++) {
            const a = sim.bodies[i];
            const b = sim.bodies[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < a.radius + b.radius - 1) overlaps.push([a.id, b.id, d, a.radius + b.radius]);
          }
        }
        return {
          hubDisplay: hubComputed,
          visibleButtonCount: visibleButtons.length,
          nestedInteractive: layout.querySelectorAll('button button, button a, a button, a a').length,
          panelWidth: pr.width,
          bodyDiameter: body.radius * 2,
          inSceneLeft: pr.left >= scene.left - 1,
          inSceneTop: pr.top >= scene.top - 1,
          inSceneRight: pr.right <= scene.right + 1,
          inSceneBottom: pr.bottom <= scene.bottom + 1,
          contentInsidePanel: cr.top >= pr.top - 1 && cr.bottom <= pr.bottom + 1 && cr.left >= pr.left - 1 && cr.right <= pr.right + 1,
          closeSizeOk: closeBtn.width >= 43.8 && closeBtn.height >= 43.8,
          actionSizeOk: actionLink.width >= 43.8 && actionLink.height >= 43.8,
          closeDims: [closeBtn.width, closeBtn.height],
          actionDims: [actionLink.width, actionLink.height],
          overlaps,
          speed: Math.hypot(body.vx, body.vy),
          horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
        };
      })()`);

      assert.equal(settled.hubDisplay, 'block', 'Hub must remain spatial block, not snap to left-side grid');
      assert.equal(settled.visibleButtonCount, 7, 'Exactly 7 other collapsed bubbles visible and 0 duplicate of selected');
      assert.equal(settled.nestedInteractive, 0, 'No invalid nested interactive elements');
      assert.ok(Math.abs(settled.panelWidth - settled.bodyDiameter) < 2, 'Collision diameter matches visible diameter');
      assert.ok(settled.inSceneLeft && settled.inSceneTop && settled.inSceneRight && settled.inSceneBottom, `Expanded ${id} stays inside scene bounds`);
      assert.ok(settled.contentInsidePanel, `Expanded ${id} content is not clipped outside bubble`);
      assert.ok(settled.closeSizeOk && settled.actionSizeOk, `Expanded ${id} interactive targets >= 44px: close=${JSON.stringify(settled.closeDims)} action=${JSON.stringify(settled.actionDims)}`);
      assert.equal(settled.overlaps.length, 0, `No bubble overlap when ${id} is expanded: ${JSON.stringify(settled.overlaps)}`);
      assert.equal(settled.speed, 0, `Expanded ${id} remains stable during reading`);
      assert.equal(settled.horizontalOverflow, false, 'No horizontal overflow');

      // Stability check over 250ms while reading
      const pos1 = await browser.evaluate(`(() => {
        const r = document.querySelector('.bubble-preview').getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width };
      })()`);
      await delay(250);
      const pos2 = await browser.evaluate(`(() => {
        const r = document.querySelector('.bubble-preview').getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width };
      })()`);
      assert.ok(Math.abs(pos1.left - pos2.left) < 0.2 && Math.abs(pos1.top - pos2.top) < 0.2, `Expanded ${id} must not drift while reading`);

      // Close via Escape and verify focus restoration
      await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await delay(520);

      const afterClose = await browser.evaluate(`(() => {
        const btn = document.querySelector('button[data-bubble="${id}"]');
        const panel = document.querySelector('.bubble-preview');
        return {
          focusedId: document.activeElement?.dataset?.bubble,
          ariaExpanded: btn.getAttribute('aria-expanded'),
          btnHidden: btn.hidden,
          panelHidden: panel.hidden
        };
      })()`);
      assert.equal(afterClose.focusedId, id, `Escape restores focus to ${id}`);
      assert.equal(afterClose.ariaExpanded, 'false');
      assert.equal(afterClose.btnHidden, false);
      assert.equal(afterClose.panelHidden, true);

      // Blur focus so autonomous motion resumes for next iteration
      await browser.evaluate('document.activeElement?.blur()');
      await delay(150);
    }

    // 3. Displaced expansion tests: Drag Projects to lower-left, Education to upper-center, Profile away from center
    await browser.navigate('/en/');
    // Pause anchor pull? No, keep motion running and click immediately after drag!
    // Wait: when released, anchor spring pulls bubble back toward anchor unless clicked quickly or dragged and clicked!
    // Let's test dragging Projects from upper-right to lower-left (e.g. x=360, y=580), releasing, and immediately clicking it at its displaced position!
    const projStart = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="projects"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseDrag(projStart.x, projStart.y, 260, 620, 32, 10, [{ x: 760, y: 710 }]);
    const projDisplaced = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="projects"]').getBoundingClientRect();
      const layout = document.querySelector('[data-bubble-layout]');
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        expandedAfterDrag: layout.hasAttribute('data-expanded')
      };
    })()`);
    assert.equal(projDisplaced.expandedAfterDrag, false, 'Dragging must not open preview on release');
    assert.ok(projDisplaced.x < 600, `Projects was dragged to left half (x=${projDisplaced.x})`);

    // Click immediately at its displaced position
    await browser.mouseClick(projDisplaced.x, projDisplaced.y);
    await delay(650);
    const projExpandedLeft = await browser.evaluate(`(() => {
      const r = document.querySelector('.bubble-preview').getBoundingClientRect();
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width };
    })()`);
    assert.ok(projExpandedLeft.cx < 650, `Projects expanded in lower-left area (cx=${projExpandedLeft.cx}), did NOT teleport to right`);

    // Close Projects via Close button click
    const closePos = await browser.evaluate(`(() => {
      const r = document.querySelector('.preview-close').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseClick(closePos.x, closePos.y);
    await delay(2300);

    // Neighboring bubbles & Projects return toward anchors
    const returnedCheck = await browser.evaluate(`(() => {
      const sim = document.querySelector('[data-bubble-layout]').__bubblePhysics.getSimulation();
      const p = sim.bodies.find((b) => b.id === 'projects');
      return Math.hypot(p.x - p.anchorX, p.y - p.anchorY);
    })()`);
    assert.ok(returnedCheck < 35, `Projects returned toward its anchor after closing (dist=${returnedCheck})`);

    // Drag Education to another position and expand
    const eduStart = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="education"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseDrag(eduStart.x, eduStart.y, 480, 340, 20);
    const eduDisplaced = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="education"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseClick(eduDisplaced.x, eduDisplaced.y);
    await delay(650);
    const eduExpanded = await browser.evaluate(`(() => {
      const r = document.querySelector('.bubble-preview').getBoundingClientRect();
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    })()`);
    assert.ok(Math.hypot(eduExpanded.cx - eduDisplaced.x, eduExpanded.cy - eduDisplaced.y) < 120, 'Education expanded near its displaced location');

    // Close Education
    await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await delay(550);
    await browser.evaluate('document.activeElement?.blur()');
    await delay(100);

    // Drag Profile away from center to right side and expand
    const profStart = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="about"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseDrag(profStart.x, profStart.y, 980, 460, 22);
    const profDisplaced = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="about"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    assert.ok(profDisplaced.x > 850, `Profile displaced to right (x=${profDisplaced.x})`);
    await browser.mouseClick(profDisplaced.x, profDisplaced.y);
    await delay(650);
    const profExpanded = await browser.evaluate(`(() => {
      const r = document.querySelector('.bubble-preview').getBoundingClientRect();
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    })()`);
    assert.ok(profExpanded.cx > 800, `Profile expanded from displaced right position (cx=${profExpanded.cx})`);

    // 4. Rapid switching and interrupted animations
    const skillsPos = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="skills"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseClick(skillsPos.x, skillsPos.y);
    await delay(140); // interrupt mid-expansion!
    const futurePos = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="future"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseClick(futurePos.x, futurePos.y);
    await delay(120); // interrupt again!
    const contactPos = await browser.evaluate(`(() => {
      const r = document.querySelector('button[data-bubble="contact"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    await browser.mouseClick(contactPos.x, contactPos.y);
    await delay(700);

    const afterRapid = await browser.evaluate(`(() => {
      const layout = document.querySelector('[data-bubble-layout]');
      const sim = layout.__bubblePhysics.getSimulation();
      const visibleBtns = [...layout.querySelectorAll('button[data-bubble]')].filter((b) => !b.hidden);
      const expandedBtns = [...layout.querySelectorAll('button[data-bubble][aria-expanded="true"]')];
      return {
        expandedAttr: layout.dataset.expanded,
        bodyCount: sim.bodies.length,
        visibleBtnCount: visibleBtns.length,
        expandedBtnCount: expandedBtns.length,
        expandedBtnId: expandedBtns[0]?.dataset.bubble,
        pinnedCount: sim.bodies.filter((b) => b.pinned).length
      };
    })()`);
    assert.equal(afterRapid.expandedAttr, 'contact');
    assert.equal(afterRapid.bodyCount, 8);
    assert.equal(afterRapid.visibleBtnCount, 7);
    assert.equal(afterRapid.expandedBtnCount, 1);
    assert.equal(afterRapid.expandedBtnId, 'contact');
    assert.equal(afterRapid.pinnedCount, 1);

    // 5. Resize during expansion
    await browser.setViewport(1920, 1080, false);
    await delay(250);
    const afterResize = await browser.evaluate(`(() => {
      const layout = document.querySelector('[data-bubble-layout]');
      const scene = layout.closest('.manga-scene').getBoundingClientRect();
      const pr = layout.querySelector('.bubble-preview').getBoundingClientRect();
      return {
        expanded: layout.dataset.expanded,
        inside: pr.left >= scene.left - 1 && pr.right <= scene.right + 1 && pr.top >= scene.top - 1 && pr.bottom <= scene.bottom + 1
      };
    })()`);
    assert.equal(afterResize.expanded, 'contact');
    assert.equal(afterResize.inside, true);

    // 6. Responsive viewports: 1920x1080, 1440x900, 768x1024, 375x812, 320x640
    const viewports = [
      [1920, 1080, false],
      [1440, 900, false],
      [768, 1024, true],
      [375, 812, true],
      [320, 640, true]
    ];
    for (const [vw, vh, isTouch] of viewports) {
      await browser.setViewport(vw, vh, isTouch);
      await browser.navigate('/en/');
      const overflowCollapsed = await browser.evaluate('document.documentElement.scrollWidth > window.innerWidth');
      assert.equal(overflowCollapsed, false, `No horizontal overflow collapsed at ${vw}x${vh}`);

      for (const id of ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact']) {
        await browser.evaluate(`document.querySelector('button[data-bubble="${id}"]').click()`);
        await delay(vw >= 736 ? 560 : 440);
        const vpCheck = await browser.evaluate(`(() => {
          const panel = document.querySelector('.bubble-preview');
          const pr = panel.getBoundingClientRect();
          const cr = panel.querySelector('.preview-content').getBoundingClientRect();
          const btn = document.querySelector('button[data-bubble="${id}"]');
          return {
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            btnHidden: btn.hidden,
            panelFitsWidth: pr.left >= -1 && pr.right <= window.innerWidth + 1,
            contentFits: cr.top >= pr.top - 1 && cr.bottom <= pr.bottom + 1 && cr.left >= pr.left - 1 && cr.right <= pr.right + 1
          };
        })()`);
        assert.equal(vpCheck.overflow, false, `No overflow for ${id} at ${vw}x${vh}`);
        assert.equal(vpCheck.btnHidden, true, `Original button hidden for ${id} at ${vw}x${vh}`);
        assert.equal(vpCheck.panelFitsWidth, true, `Panel fits viewport width for ${id} at ${vw}x${vh}`);
        assert.equal(vpCheck.contentFits, true, `Content not clipped for ${id} at ${vw}x${vh}`);
      }
    }

    // 7. Reduced motion check
    await browser.setViewport(1440, 900, false);
    await browser.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
    });
    await browser.navigate('/en/');
    const rmCheck = await browser.evaluate(`(() => {
      const layout = document.querySelector('[data-bubble-layout]');
      layout.querySelector('button[data-bubble="projects"]').click();
      const panel = layout.querySelector('.bubble-preview');
      return {
        motion: layout.dataset.motion,
        phaseImmediate: panel.dataset.phase,
        btnHidden: layout.querySelector('button[data-bubble="projects"]').hidden
      };
    })()`);
    assert.equal(rmCheck.motion, 'static');
    assert.equal(rmCheck.phaseImmediate, 'open');
    assert.equal(rmCheck.btnHidden, true);
    await browser.send('Emulation.setEmulatedMedia', { features: [] });

    // 8. Preview links navigation check
    await browser.navigate('/en/');
    await browser.evaluate(`document.querySelector('button[data-bubble="projects"]').click()`);
    await delay(600);
    const detailHref = await browser.evaluate(`document.querySelector('.preview-rows a').getAttribute('href')`);
    assert.equal(detailHref, '/en/projects/ai-video-production-pipeline/');
    await browser.evaluate(`document.querySelector('.preview-rows a').click()`);
    await delay(300);
    const currentPath = await browser.evaluate('location.pathname');
    assert.equal(currentPath, '/en/projects/ai-video-production-pipeline/');

    // 9. Script-free navigation check
    await browser.send('Emulation.setScriptExecutionDisabled', { value: true });
    await browser.navigate('/en/');
    const noJsLinks = await browser.evaluate(`(() => {
      const links = [...document.querySelectorAll('a[data-bubble]')];
      return links.length;
    })()`);
    assert.equal(noJsLinks, 8, 'All 8 bubbles remain ordinary links when JS is disabled');
    await browser.send('Emulation.setScriptExecutionDisabled', { value: false });

    assert.deepEqual(browser.consoleErrors, [], `Expected zero console errors, got: ${browser.consoleErrors.join('; ')}`);
    assert.deepEqual(browser.failedRequests, [], `Expected zero failed requests, got: ${browser.failedRequests.join('; ')}`);
  } finally {
    await browser.close();
  }
});
