import assert from 'node:assert/strict';
import test from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { browser, until } from './support/browser.mjs';

test('Step 14C: internal page entrances, scroll reveals, transitions, and no stuck overlays', async (t) => {
  const page = await browser(t);
  await page.viewport(1440, 900, false);

  await page.navigate('/en/about/', undefined, false);
  const entrance = await page.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 760));
    const h1 = document.querySelector('.editorial-heading h1');
    const chapter = document.querySelector('.editorial-chapter .chapter-code');
    const intro = document.querySelector('.editorial-intro');
    const art = document.querySelector('.editorial-art');
    const panel = document.querySelector('.section-copy');
    const h1Style = getComputedStyle(h1);
    const panelStyle = getComputedStyle(panel);
    return {
      motionMode: document.documentElement.dataset.motion,
      chapterText: chapter?.textContent.trim(),
      h1Opacity: h1Style.opacity,
      introOpacity: getComputedStyle(intro).opacity,
      artOpacity: getComputedStyle(art).opacity,
      panelOpacity: panelStyle.opacity,
      panelRevealed: panel?.classList.contains('is-revealed')
    };
  });
  assert.equal(entrance.motionMode, 'enhanced');
  assert.equal(entrance.chapterText, 'Chapter 01');
  assert.equal(entrance.h1Opacity, '1');
  assert.equal(entrance.introOpacity, '1');
  assert.equal(entrance.artOpacity, '1');
  assert.equal(entrance.panelOpacity, '1');
  assert.equal(entrance.panelRevealed, true);

  // Check native internal transition via header link click & hit-testing after navigation
  const earlierOrigin = await page.evaluate(() => performance.timeOrigin);
  await page.click('.wide-navigation a[href="/en/projects/"]');
  await page.ready('/en/projects/', earlierOrigin, false);
  await until(() => page.evaluate(() => {
    const link = document.querySelector('.catalogue-entry h2 a');
    if (!link) return false;
    const rect = link.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return Boolean(hit && link.contains(hit));
  }), Boolean, 'Catalogue first link receives hit-test after transition finishes');

  const catalogue = await page.evaluate(async () => {
    const entries = [...document.querySelectorAll('.catalogue-entry')];
    const featured = entries.filter((el) => el.classList.contains('catalogue-featured'));
    const link = entries[0]?.querySelector('h2 a');
    const rect = link.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));
    await new Promise((r) => setTimeout(r, 700));
    return {
      count: entries.length,
      featuredCount: featured.length,
      allVisible: entries.every((el) => getComputedStyle(el).opacity === '1'),
      firstLinkClickable: Boolean(hit && link.contains(hit)),
      viewTransitionDeclared: [...document.styleSheets].some((sheet) => {
        try {
          return [...sheet.cssRules].some((rule) => rule.cssText?.includes('@view-transition'));
        } catch {
          return false;
        }
      })
    };
  });
  assert.equal(catalogue.count, 5);
  assert.equal(catalogue.featuredCount, 2);
  assert.equal(catalogue.allVisible, true);
  assert.equal(catalogue.firstLinkClickable, true);
  assert.equal(catalogue.viewTransitionDeclared, true);

  // Scroll-triggered reveal check on tall mobile page + slight upward scroll stays revealed
  await page.viewport(390, 844, true);
  await page.navigate('/en/projects/ai-video-production-pipeline/', undefined, false);
  const beforeScroll = await page.evaluate(() => {
    const diagram = document.querySelector('.case-diagram');
    return {
      pendingBefore: diagram?.classList.contains('is-reveal-pending'),
      revealedBefore: diagram?.classList.contains('is-revealed')
    };
  });
  assert.equal(beforeScroll.pendingBefore || beforeScroll.revealedBefore, true);

  await page.evaluate(() => {
    document.querySelector('.case-diagram')?.scrollIntoView({ block: 'center', behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));
  });
  await wait(700);
  const afterScroll = await page.evaluate(() => {
    const diagram = document.querySelector('.case-diagram');
    const metrics = document.querySelector('.case-metrics');
    return {
      diagramRevealed: diagram?.classList.contains('is-revealed'),
      diagramOpacity: getComputedStyle(diagram).opacity,
      metricsCount: document.querySelectorAll('.case-metrics .metric-card').length,
      metricsOpacity: getComputedStyle(metrics).opacity
    };
  });
  assert.equal(afterScroll.diagramRevealed, true);
  assert.equal(afterScroll.diagramOpacity, '1');
  assert.equal(afterScroll.metricsCount, 3);
  assert.equal(afterScroll.metricsOpacity, '1');

  // Scroll up slightly: diagram stays revealed permanently
  await page.evaluate(() => {
    window.scrollBy(0, -140);
    window.dispatchEvent(new Event('scroll'));
  });
  await wait(120);
  assert.equal(await page.evaluate(() => document.querySelector('.case-diagram')?.classList.contains('is-revealed')), true);
  assert.deepEqual(page.errors, []);
});

test('Step 14C: accessible interactive diagrams across all 5 projects and PRJ-01 metrics boundary', async (t) => {
  const page = await browser(t);
  await page.viewport(1440, 900, false);

  const routes = [
    ['/en/projects/ai-video-production-pipeline/', true, 7],
    ['/en/projects/ai-clip-finder/', false, 5],
    ['/en/projects/deep-learning/', false, 6],
    ['/en/projects/free-ai/', false, 6],
    ['/en/projects/unebil/', false, 5]
  ];

  for (const [route, expectsMetrics, expectedStages] of routes) {
    await page.navigate(route, undefined, false);
    await page.evaluate(() => {
      document.querySelector('.case-diagram')?.scrollIntoView({ block: 'center', behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));
    });
    await wait(300);

    const state = await page.evaluate(() => ({
      hasMetrics: Boolean(document.querySelector('.case-metrics')),
      nodes: document.querySelectorAll('.case-diagram .diagram-node').length,
      replayVisible: !document.querySelector('.case-diagram .diagram-replay')?.hidden
    }));
    assert.equal(state.hasMetrics, expectsMetrics, route + ' metrics boundary');
    assert.equal(state.nodes, expectedStages, route + ' stage count');
    assert.equal(state.replayVisible, true, route + ' replay control visible');
  }

  // Interactive click on stage node + replay flow on PRJ-01
  await page.navigate('/en/projects/ai-video-production-pipeline/', undefined, false);
  await page.evaluate(() => {
    document.querySelector('.case-diagram')?.scrollIntoView({ block: 'center', behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));
  });
  await wait(250);
  await page.click('.diagram-node[data-stage-index="2"]');
  const stageSelected = await page.evaluate(() => ({
    pressed: document.querySelector('.diagram-node[data-stage-index="2"]')?.getAttribute('aria-pressed'),
    status: document.querySelector('.diagram-stage-status')?.textContent.trim()
  }));
  assert.equal(stageSelected.pressed, 'true');
  assert.match(stageSelected.status, /3\/7:.*Model Routing/);

  await page.click('.diagram-replay');
  await until(() => page.evaluate(() =>
    document.querySelector('.diagram-node[data-stage-index="6"]')?.getAttribute('aria-pressed') === 'true'
  ), Boolean, 'Diagram replay finishes on final stage');
  assert.deepEqual(page.errors, []);
});

test('Step 14C: reduced motion, JS-disabled visibility, keyboard, localization, Back/Forward & responsive overflow', async (t) => {
  const page = await browser(t);

  // 1. Reduced motion: immediate reveal and dataset flag
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await page.viewport(1440, 900, false);
  await page.navigate('/en/future/', undefined, false);
  const reduced = await page.evaluate(() => ({
    motion: document.documentElement.dataset.motion,
    pending: document.querySelectorAll('[data-reveal].is-reveal-pending').length,
    allVisible: [...document.querySelectorAll('[data-reveal]')].every((el) => getComputedStyle(el).opacity === '1')
  }));
  assert.equal(reduced.motion, 'reduced');
  assert.equal(reduced.pending, 0);
  assert.equal(reduced.allVisible, true);
  await page.send('Emulation.setEmulatedMedia', { features: [] });

  // 2. JavaScript-disabled: all content, diagrams and panels visible immediately, no orphan JS-only controls
  await page.send('Emulation.setScriptExecutionDisabled', { value: true });
  await page.navigate('/en/projects/ai-video-production-pipeline/', undefined, false);
  const noJs = await page.evaluate(() => ({
    panelCount: document.querySelectorAll('.editorial-panel').length,
    allVisible: [...document.querySelectorAll('.editorial-panel, [data-reveal]')].every((el) => getComputedStyle(el).opacity === '1'),
    diagramSteps: document.querySelectorAll('.diagram-node').length,
    controlsHidden: document.querySelector('.diagram-controls')?.hidden
  }));
  assert.ok(noJs.panelCount >= 5);
  assert.equal(noJs.allVisible, true);
  assert.equal(noJs.diagramSteps, 7);
  assert.equal(noJs.controlsHidden, true);
  await page.send('Emulation.setScriptExecutionDisabled', { value: false });

  // 3. Language switch, Refresh, Direct route, Browser Back/Forward, and External links check
  await page.navigate('/en/projects/free-ai/', undefined, false);
  await page.click('.locale-menu summary');
  const t1 = await page.evaluate(() => performance.timeOrigin);
  await page.click('.locale-menu a[href="/kk/projects/free-ai/"]');
  await page.ready('/kk/projects/free-ai/', t1, false);
  const kkInfo = await page.evaluate(() => ({
    chapter: document.querySelector('.chapter-code')?.textContent.trim(),
    replay: document.querySelector('.diagram-replay')?.textContent.trim(),
    repoHref: document.querySelector('.case-materials a')?.href
  }));
  assert.equal(kkInfo.chapter, 'Тарау 02.4');
  assert.match(kkInfo.replay, /Сызбаны қайталау/);
  assert.equal(kkInfo.repoHref, 'https://github.com/ibrashov/Free-Ai');

  // Direct route + reload
  await page.navigate('/ru/skills/', undefined, false);
  await page.reload(false);
  assert.equal(await page.evaluate(() => document.querySelector('.chapter-code')?.textContent.trim()), 'Глава 03');

  // Scroll related-links button into view, then test Forward / Back between internal routes
  await page.evaluate(() => {
    document.querySelector('.editorial-button[href="/ru/projects/"]')?.scrollIntoView({ block: 'center', behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));
  });
  await wait(450);
  const t2 = await page.evaluate(() => performance.timeOrigin);
  await page.click('.editorial-button[href="/ru/projects/"]');
  await page.ready('/ru/projects/', t2, false);
  const t3 = await page.evaluate(() => performance.timeOrigin);
  await page.evaluate(() => history.back());
  await page.ready('/ru/skills/', t3, false);
  const t4 = await page.evaluate(() => performance.timeOrigin);
  await page.evaluate(() => history.forward());
  await page.ready('/ru/projects/', t4, false);

  // Touch scrolling on mobile internal page reveals lower rows cleanly
  await page.viewport(390, 844, true);
  await page.navigate('/en/skills/', undefined, false);
  await page.evaluate(async () => {
    window.scrollTo({ top: 700, behavior: 'instant' });
    window.dispatchEvent(new Event('scroll'));
    await new Promise((r) => setTimeout(r, 480));
  });
  const scrolledSkills = await page.evaluate(() => ({
    scrollY: window.scrollY,
    allVisible: [...document.querySelectorAll('.editorial-fields > div')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight;
    }).every((el) => getComputedStyle(el).opacity === '1')
  }));
  assert.ok(scrolledSkills.scrollY > 200);
  assert.equal(scrolledSkills.allVisible, true);

  // External links intact on Contact without custom click blocking
  await page.navigate('/en/contact/', undefined, false);
  const externalHrefs = await page.evaluate(() => [...document.querySelectorAll('.editorial-fields a')].map((a) => a.href));
  assert.deepEqual(externalHrefs, ['https://github.com/ibrashov', 'https://www.linkedin.com/in/anuar-ibrashov-846427401/']);

  // Zero overflow across representative desktop & mobile viewports + touch scrolling
  for (const [width, height, mobile] of [[1920, 1080, false], [1440, 900, false], [768, 1024, true], [390, 844, true], [320, 640, true], [844, 390, true]]) {
    await page.viewport(width, height, mobile);
    for (const checkRoute of ['/en/about/', '/en/projects/', '/en/projects/ai-video-production-pipeline/', '/en/future/', '/en/skills/']) {
      await page.navigate(checkRoute, undefined, false);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(overflow <= 1, `${checkRoute} at ${width}x${height} overflow=${overflow}`);
    }
  }
  assert.deepEqual(page.errors, []);
});

test('Step 14C: returning to Home via wordmark restores immediate physics and dragging', async (t) => {
  const page = await browser(t);
  await page.viewport(1440, 900, false);
  await page.navigate('/en/education/', undefined, false);
  await wait(300);

  // Navigate Home via site-title wordmark
  const tHome = await page.evaluate(() => performance.timeOrigin);
  await page.click('.site-title');
  await page.ready('/en/', tHome, true);

  const diag = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(diag.bodyCount, 8);
  assert.equal(diag.continuousMotionRunning, true);
  assert.equal(diag.pointerDraggingEnabled, true);

  // Immediate untouched floating
  const firstPos = await page.center('button[data-bubble="projects"]');
  await wait(700);
  const laterPos = await page.center('button[data-bubble="projects"]');
  assert.ok(Math.hypot(laterPos.x - firstPos.x, laterPos.y - firstPos.y) > 0.4, 'Untouched Projects moves after internal navigation');

  // First mouse drag moves Profile > 24px
  const origin = await page.center('button[data-bubble="about"]');
  await page.mouse('mouseMoved', origin);
  await page.mouse('mousePressed', origin, 1);
  let target;
  for (let i = 1; i <= 8; i++) {
    target = { x: origin.x + i * 7, y: origin.y + i * 3 };
    await page.mouse('mouseMoved', target, 1);
    await wait(16);
  }
  const dragged = await page.center('button[data-bubble="about"]');
  assert.ok(Math.hypot(dragged.x - origin.x, dragged.y - origin.y) > 24, 'Profile drags immediately after internal navigation');
  await page.mouse('mouseReleased', target);

  // Mobile return to Home preserves spatial mobile floating & touch drag
  await page.viewport(390, 844, true);
  await page.navigate('/en/projects/', undefined, false);
  await wait(250);
  const tMobileHome = await page.evaluate(() => performance.timeOrigin);
  await page.click('.site-title');
  await page.ready('/en/', tMobileHome, true);
  const mDiag = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(mDiag.continuousMotionRunning, true);
  assert.equal(mDiag.pointerDraggingEnabled, true);
  assert.equal(mDiag.touchDraggingEligible, true);
  assert.deepEqual(page.errors, []);
});
