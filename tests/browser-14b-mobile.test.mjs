import assert from 'node:assert/strict';
import test from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { supportedLocales } from '../src/localization/locales.mjs';
import { browser, until } from './support/browser.mjs';

const bubbleIds = ['about', 'projects', 'skills', 'education', 'achievements', 'activities', 'future', 'contact'];

async function touchTap(page, point) {
  await page.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: point.x, y: point.y, id: 1 }]
  });
  await wait(35);
  await page.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: []
  });
}

async function touchDrag(page, start, dx, dy, steps = 12) {
  await page.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: start.x, y: start.y, id: 1 }]
  });
  for (let s = 1; s <= steps; s++) {
    await page.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: start.x + (dx * s) / steps, y: start.y + (dy * s) / steps, id: 1 }]
    });
    await wait(16);
  }
  const mid = await page.evaluate(() => window.__bubbleDiagnostics().pointerState);
  await page.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: []
  });
  return mid;
}

async function previewPhase(page, expected) {
  await until(
    () => page.evaluate(() => document.querySelector('#bubble-preview')?.dataset.phase),
    (phase) => phase === expected,
    `Preview phase ${expected}`
  );
}

test('Step 14B: responsive spatial geometry, relative ordering, and zero clipping across matrix', async (t) => {
  const page = await browser(t);
  const matrix = [
    [1920, 1080, false],
    [1440, 900, false],
    [1366, 768, false],
    [1280, 720, false],
    [1024, 600, false],
    [960, 800, false],
    [900, 700, false],
    [820, 1180, true],
    [768, 1024, true],
    [712, 792, true],
    [600, 960, true],
    [430, 932, true],
    [414, 896, true],
    [412, 915, true],
    [393, 873, true],
    [390, 844, true],
    [375, 812, true],
    [375, 667, true],
    [360, 800, true],
    [360, 780, true],
    [360, 640, true],
    [340, 720, true],
    [320, 640, true],
    [320, 568, true],
    [844, 390, true],
    [812, 375, true],
    [640, 360, true]
  ];

  for (const locale of supportedLocales) {
    for (const [w, h, mobile] of matrix) {
      await page.viewport(w, h, mobile);
      await page.navigate(`/${locale}/`);
      const check = await page.evaluate(() => {
        const diag = window.__bubbleDiagnostics();
        const map = Object.fromEntries(diag.bodies.map((b) => [b.id, b]));
        const clipped = [...document.querySelectorAll('.bubble-label, .bubble-role')].filter((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          const bounds = el.closest('.bubble').getBoundingClientRect();
          return [...range.getClientRects()].some((r) => r.left < bounds.left - 0.5 || r.right > bounds.right + 0.5);
        }).map((el) => el.textContent.trim());
        const footerRect = document.querySelector('.site-footer').getBoundingClientRect();
        const sceneRect = document.querySelector('.manga-scene').getBoundingClientRect();
        const ctrlRect = document.querySelector('[data-motion-control]').getBoundingClientRect();
        const ctrlHit = [...document.querySelectorAll('button[data-bubble]')].filter((b) => {
          const r = b.getBoundingClientRect();
          return !(ctrlRect.right <= r.left || ctrlRect.left >= r.right || ctrlRect.bottom <= r.top || ctrlRect.top >= r.bottom);
        }).map((b) => b.dataset.bubble);
        const profileIsLargest = diag.bodies.filter((b) => b.id !== 'about').every((b) => map.about.radius > b.radius);
        return {
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          layoutMode: diag.layoutMode,
          bodyCount: diag.bodyCount,
          clipped,
          ctrlHit,
          profileIsLargest,
          footerOverlap: sceneRect.bottom > footerRect.top + 1,
          relativeOrder: {
            profileCentered: map.about.x > map.achievements.x && map.about.x < map.future.x && map.about.y > map.skills.y && map.about.y < map.education.y,
            skillsUpperLeft: map.skills.x < map.about.x && map.skills.y < map.about.y,
            projectsUpperRight: map.projects.x > map.about.x && map.projects.y < map.future.y,
            achievementsLeftMiddle: map.achievements.x < map.about.x && map.achievements.y > map.skills.y && map.achievements.y < map.activities.y,
            activitiesLowerLeft: map.activities.x < map.about.x && map.activities.y > map.achievements.y,
            futureRightLower: map.future.x > map.about.x && map.future.y > map.projects.y,
            contactLowerLeftCenter: map.contact.x < map.education.x && map.contact.y > map.about.y,
            educationLowerRightCenter: map.education.x > map.contact.x && map.education.y > map.about.y
          }
        };
      });
      const label = `${locale} ${w}x${h}`;
      assert.ok(check.overflow <= 1, `${label} horizontal overflow: ${check.overflow}`);
      assert.equal(check.layoutMode, 'spatial', `${label} stays spatial`);
      assert.equal(check.bodyCount, 8, `${label} has 8 bodies`);
      assert.deepEqual(check.clipped, [], `${label} label clipping`);
      assert.deepEqual(check.ctrlHit, [], `${label} motion control bubble overlap`);
      assert.equal(check.profileIsLargest, true, `${label} Profile remains largest`);
      assert.equal(check.footerOverlap, false, `${label} footer not covered by scene`);
      for (const [rule, ok] of Object.entries(check.relativeOrder)) {
        assert.equal(ok, true, `${label} spatial order ${rule}`);
      }
    }
  }
  assert.deepEqual(page.errors, []);
});

test('Step 14B: mobile autonomous floating, first touch drag across all 8 bubbles, and tap vs drag threshold', async (t) => {
  const page = await browser(t);
  await page.viewport(390, 844, true);

  for (const id of bubbleIds) {
    await page.navigate('/en/');
    const diag0 = await page.evaluate(() => window.__bubbleDiagnostics());
    assert.equal(diag0.bodyCount, 8);
    assert.equal(diag0.continuousMotionRunning, true, `${id}: autonomous float starts on load`);
    assert.equal(diag0.pointerDraggingEnabled, true, `${id}: dragging enabled`);

    // Verify real rendered displacement before any touch interaction
    const p0 = await page.center(`button[data-bubble="${id}"]`);
    await wait(650);
    const p1 = await page.center(`button[data-bubble="${id}"]`);
    assert.ok(Math.hypot(p1.x - p0.x, p1.y - p0.y) > 0.2, `${id}: untouched rendered displacement on mobile`);

    // First touch interaction is a drag -> moves bubble and does NOT open preview
    const dx = id === 'projects' || id === 'future' || id === 'education' ? -60 : 60;
    const dy = id === 'contact' || id === 'education' ? -60 : 50;
    const mid = await touchDrag(page, p1, dx, dy, 10);
    const p2 = await page.center(`button[data-bubble="${id}"]`);
    assert.equal(mid.dragged, true, `${id}: touch drag active`);
    assert.equal(mid.pointerType, 'touch', `${id}: pointerType is touch`);
    assert.ok(Math.hypot(p2.x - p1.x, p2.y - p1.y) > 15, `${id}: touch drag moved bubble`);
    await wait(80);
    assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), null, `${id}: touch drag must not open preview`);
  }

  assert.deepEqual(page.errors, []);
});

test('Step 14B: mobile in-place expansion, neighbor response, smooth ghost-free collapse, outside/inside tap, and direct switch', async (t) => {
  const page = await browser(t);
  await page.viewport(390, 844, true);
  await page.navigate('/en/');

  // Record initial positions and expand Profile from live position
  const initialAbout = await page.center('button[data-bubble="about"]');
  const initialSkills = await page.center('button[data-bubble="skills"]');

  await page.evaluate(() => {
    window.__14bFrames = [];
    let start;
    function record(ts) {
      start ??= ts;
      const panel = document.querySelector('#bubble-preview');
      if (!panel.hidden) {
        const r = panel.getBoundingClientRect();
        window.__14bFrames.push({ w: r.width, cx: r.x + r.width / 2, cy: r.y + r.height / 2 });
      }
      if (ts - start < 650) requestAnimationFrame(record);
    }
    requestAnimationFrame(record);
  });

  await touchTap(page, initialAbout);
  await previewPhase(page, 'open');
  const frames = await page.evaluate(() => window.__14bFrames);
  assert.ok(frames.length >= 8, 'Captured intermediate expansion frames');
  assert.ok(Math.hypot(frames[0].cx - initialAbout.x, frames[0].cy - initialAbout.y) < 16, 'Expansion begins from actual rendered position');
  assert.ok(frames.at(-1).w > frames[0].w + 100, 'Bubble expands in place smoothly');

  const movedSkills = await page.center('button[data-bubble="skills"]');
  assert.ok(Math.hypot(movedSkills.x - initialSkills.x, movedSkills.y - initialSkills.y) > 3, 'Neighboring bubble responds to expanding geometry');

  // Inside-content tap must NOT dismiss preview
  const headingPoint = await page.center('#preview-title');
  await touchTap(page, headingPoint);
  await wait(120);
  assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), 'about', 'Inside tap keeps preview open');

  // Direct switching to another collapsed bubble (future or contact)
  const futureBtn = await page.center('button[data-bubble="future"]');
  await touchTap(page, futureBtn);
  await previewPhase(page, 'open');
  assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), 'future', 'Direct switch opens future');

  // Outside tap dismisses preview and collapse runs smoothly with zero ghost bubbles
  await page.evaluate(() => {
    window.__14bCollapse = [];
    let active = true;
    function sample() {
      if (!active) return;
      const dual = [...document.querySelectorAll('.bubble-hub > li')].filter(
        (li) => !li.querySelector('button.bubble').hidden && li.querySelector('.bubble-preview') && !li.querySelector('.bubble-preview').hidden
      ).length;
      const panel = document.querySelector('#bubble-preview');
      const r = panel.getBoundingClientRect();
      window.__14bCollapse.push({ dual, hidden: panel.hidden, w: r.width });
      if (!panel.hidden) requestAnimationFrame(sample);
      else active = false;
    }
    requestAnimationFrame(sample);
  });

  // Tap empty background area (top-left scene corner, clear of bubbles and motion button)
  await touchTap(page, { x: 18, y: 80 });
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden), Boolean, 'Outside tap dismisses preview');
  const collapseLog = await page.evaluate(() => window.__14bCollapse);
  assert.ok(collapseLog.every((f) => f.dual === 0), 'Zero ghost bubbles during mobile collapse');
  assert.ok(collapseLog.filter((f) => !f.hidden).length >= 5, 'Animated mobile collapse observed across multiple frames');
  assert.deepEqual(page.errors, []);
});

test('Step 14B: scrolling, multi-touch pinch/cancel safety, orientation/resize, navigation, pause & reduced motion', async (t) => {
  const page = await browser(t);

  // 1. Normal scrolling at 320x640 where scene extends below viewport fold
  await page.viewport(320, 640, true);
  await page.navigate('/en/');
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight > window.innerHeight));
  await page.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 18, y: 520, id: 1 }] });
  for (let s = 1; s <= 10; s++) {
    await page.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 18, y: 520 - s * 22, id: 1 }] });
    await wait(16);
  }
  await page.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await wait(80);
  assert.ok(await page.evaluate(() => window.scrollY > 15), 'Background swipe scrolls page normally');
  assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), null, 'Background scroll does not open bubbles');

  // 2. Multi-touch pinch & touchCancel do not leave stuck drag state
  await page.viewport(390, 844, true);
  await page.navigate('/en/');
  const p = await page.center('button[data-bubble="about"]');
  await page.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p.x, y: p.y, id: 1 }] });
  await page.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: p.x + 15, y: p.y, id: 1 }] });
  // Second finger arrives (pinch) -> cancels active drag cleanly
  await page.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: p.x + 15, y: p.y, id: 1 }, { x: p.x - 40, y: p.y + 40, id: 2 }]
  });
  await page.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
  const afterPinch = await page.evaluate(() => window.__bubbleDiagnostics().pointerState);
  assert.equal(afterPinch.active, false, 'Pinch/cancel leaves no stuck drag');

  // Subsequent drag works normally
  const pAfter = await page.center('button[data-bubble="about"]');
  const dragOk = await touchDrag(page, pAfter, 45, 25, 8);
  assert.equal(dragOk.dragged, true, 'Touch drag recovers cleanly after pinch/cancel');

  // 3. Orientation change & resize preserve valid spatial state
  await page.viewport(844, 390, true);
  await wait(180);
  const landscape = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(landscape.layoutMode, 'spatial');
  assert.equal(landscape.bodyCount, 8);
  assert.equal(landscape.continuousMotionRunning, true);

  await page.viewport(1440, 900, false);
  await wait(180);
  const desktop = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(desktop.layoutMode, 'spatial');
  assert.equal(desktop.bodyCount, 8);
  assert.equal(desktop.continuousMotionRunning, true);

  // 4. Navigation to project and wordmark return on mobile restores autonomous floating + language switching
  await page.viewport(390, 844, true);
  await page.navigate('/en/');
  await touchTap(page, await page.center('button[data-bubble="projects"]'));
  await previewPhase(page, 'open');
  await page.click('#bubble-preview .preview-projects a');
  await page.ready('/en/projects/ai-video-production-pipeline/');
  await page.click('.locale-menu summary');
  await page.click('.locale-menu a[lang="kk"]');
  await page.ready('/kk/projects/ai-video-production-pipeline/');
  await page.click('.site-title');
  await page.ready('/kk/');
  const kkHome0 = await page.center('button[data-bubble="projects"]');
  await wait(650);
  const kkHome1 = await page.center('button[data-bubble="projects"]');
  assert.ok(Math.hypot(kkHome1.x - kkHome0.x, kkHome1.y - kkHome0.y) > 0.2, 'Mobile wordmark return in Kazakh restores autonomous floating');

  // 5. Compact pause/resume control and scaled Kazakh text at 393x873 & 320x568
  await page.viewport(393, 873, true);
  await page.navigate('/kk/');
  const kkCompact = await page.evaluate(() => {
    const ctrl = document.querySelector('[data-motion-control]');
    const r = ctrl.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height), label: ctrl.getAttribute('aria-label') };
  });
  assert.ok(kkCompact.w >= 44 && kkCompact.w <= 46, `Mobile motion icon compact width=${kkCompact.w}`);
  assert.ok(kkCompact.h >= 44 && kkCompact.h <= 46, `Mobile motion icon compact height=${kkCompact.h}`);
  await touchTap(page, await page.center('button[data-bubble="projects"]'));
  await previewPhase(page, 'open');
  const kkPreviewShape = await page.evaluate(() => {
    const p = document.querySelector('#bubble-preview');
    const r = p.getBoundingClientRect();
    return { br: getComputedStyle(p).borderRadius, diff: Math.abs(r.width - r.height) };
  });
  assert.equal(kkPreviewShape.br, '50%');
  assert.ok(kkPreviewShape.diff <= 1.5, 'Expanded preview remains circular on 393x873');
  await touchTap(page, await page.center('#bubble-preview .preview-close'));
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden), Boolean, 'Close 393x873 preview');

  // Address-bar viewport height shrink simulation preserves spatial mode cleanly
  await page.viewport(393, 760, true);
  await wait(160);
  assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().layoutMode), 'spatial');

  // Text scaling at 20px keeps Kazakh bubbles unclipped and header overflow <= 1 on 320x568
  await page.viewport(320, 568, true);
  await page.evaluate(() => { document.documentElement.style.fontSize = '20px'; window.dispatchEvent(new Event('resize')); });
  await wait(160);
  const scaledKk = await page.evaluate(() => ({
    ovf: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    clipped: [...document.querySelectorAll('.bubble-label')].filter((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const b = el.closest('.bubble').getBoundingClientRect();
      return [...range.getClientRects()].some((cr) => cr.left < b.left || cr.right > b.right);
    }).length
  }));
  assert.ok(scaledKk.ovf <= 1, `320x568 font=20px overflow=${scaledKk.ovf}`);
  assert.equal(scaledKk.clipped, 0, '320x568 font=20px zero Kazakh label clipping');
  await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  await page.viewport(390, 844, true);

  // 6. Pause and resume on mobile
  await page.click('[data-motion-control]');
  const paused = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(paused.continuousMotionRunning, false);
  assert.equal(paused.pointerDraggingEnabled, true);
  await page.click('[data-motion-control]');
  const resumed = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(resumed.continuousMotionRunning, true);

  // 7. Reduced motion respected on mobile
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await page.reload();
  const reduced = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(reduced.continuousMotionRunning, false);
  assert.equal(reduced.pointerDraggingEnabled, false);
  assert.deepEqual(page.errors, []);
});
