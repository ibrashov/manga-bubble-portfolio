import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import test, { after } from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { supportedLocales } from '../src/localization/locales.mjs';
import { browser, until } from './support/browser.mjs';

const report = { accessibility: [], performance: [], automatedAccessibility: [], nativeZoom: [] };
const preview = '#bubble-preview';
const startProject = 'button[data-bubble="projects"]';
const evidence = process.env.TEST_RELEASE_EVIDENCE;

after(async () => {
  if (!process.env.TEST_RELEASE_REPORT) return;
  await mkdir(dirname(process.env.TEST_RELEASE_REPORT), { recursive: true });
  await writeFile(process.env.TEST_RELEASE_REPORT, JSON.stringify(report, null, 2) + '\n');
});

async function key(page, name, code) {
  await page.send('Input.dispatchKeyEvent', {
    type: 'keyDown', key: name, code: name, text: name === 'Enter' ? '\r' : '', windowsVirtualKeyCode: code
  });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code: name, windowsVirtualKeyCode: code });
}

async function screenshot(page, name) {
  if (!evidence) return;
  await mkdir(evidence, { recursive: true });
  const { data } = await page.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(join(evidence, name + '.png'), Buffer.from(data, 'base64'));
}

async function phase(page, expected) {
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').dataset.phase),
    (phase) => phase === expected, expected + ' preview');
}

if (process.env.TEST_CHROME_ZOOM) {
  test('Chrome native 200% zoom keeps the selected localized pages readable', async (t) => {
    const page = await browser(t);
    await page.send('Emulation.clearDeviceMetricsOverride');
    const measure = () => page.evaluate(() => ({
      width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth, pixelRatio: devicePixelRatio
    }));
    await page.navigate('/en/projects/');
    const baseline = await measure();
    await page.send('Page.navigate', { url: 'chrome://settings/appearance' });
    await until(() => page.evaluate(() => typeof chrome.settingsPrivate?.setDefaultZoom === 'function'), Boolean, 'Local Chrome zoom setting');
    await page.evaluate(() => chrome.settingsPrivate.setDefaultZoom(2));
    await until(() => page.evaluate(() => chrome.settingsPrivate.getDefaultZoom()), (zoom) => zoom === 2, '200% setting');
    page.errors.length = 0;
    for (const locale of supportedLocales) {
      for (const suffix of ['', 'projects/', 'education/', 'privacy/']) {
        const path = '/' + locale + '/' + suffix;
        await page.navigate(path);
        const layout = await measure();
        assert.ok(Math.abs(layout.pixelRatio / baseline.pixelRatio - 2) < .03, path + ' zoom ratio');
        assert.ok(layout.width <= Math.ceil(baseline.width / 2) + 4, path + ' CSS viewport at 200%');
        assert.ok(layout.scroll <= layout.width + 1, path + ' horizontal reflow');
        report.nativeZoom.push({ path, baseline, layout });
      }
    }
    await screenshot(page, 'kazakh-privacy-chrome-native-200');
    assert.deepEqual(page.errors, []);
  });
}

test('Accessibility tree, keyboard focus restoration and scaled reflow in each locale', async (t) => {
  const page = await browser(t);
  await page.send('Accessibility.enable');
  await page.send('Emulation.setDeviceMetricsOverride', { width: 640, height: 450, deviceScaleFactor: 2, mobile: false });
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

  for (const locale of supportedLocales) {
    await page.navigate('/' + locale + '/');
    const { nodes } = await page.send('Accessibility.getFullAXTree');
    const exposed = nodes.filter((node) => !node.ignored);
    for (const role of ['banner', 'main', 'contentinfo', 'heading', 'navigation']) {
      assert.ok(exposed.some((node) => node.role?.value === role), locale + ' ' + role);
    }
    const names = exposed.filter((node) => node.role?.value === 'button').map((node) => node.name?.value);
    assert.equal(names.length, 8);
    assert.ok(names.every(Boolean));

    let triggerFocused = false;
    for (let index = 0; index < 24; index++) {
      await key(page, 'Tab', 9);
      triggerFocused = await page.evaluate((selector) =>
        document.activeElement.matches(selector + ':focus-visible'), startProject);
      if (triggerFocused) break;
    }
    assert.ok(triggerFocused, locale + ' projects button by Tab');
    await key(page, 'Enter', 13);
    await phase(page, 'open');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'preview-title');
    const { nodes: openNodes } = await page.send('Accessibility.getFullAXTree');
    assert.ok(openNodes.some((node) => !node.ignored && node.role?.value === 'button' && node.name?.value));
    assert.ok(await page.evaluate(() => Boolean(document.querySelector('#bubble-preview button[aria-label]')?.ariaLabel)));
    await key(page, 'Tab', 9);
    assert.ok(await page.evaluate(() => document.activeElement.matches('.preview-close:focus-visible')));
    await key(page, 'Escape', 27);
    assert.ok(await page.evaluate((selector) =>
      document.querySelector('#bubble-preview').hidden &&
      document.activeElement.matches(selector + ':focus-visible'), startProject));

    for (const path of ['projects/', 'education/', 'privacy/', 'projects/ai-clip-finder/']) {
      await page.navigate('/' + locale + '/' + path);
      const layout = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
        scale: devicePixelRatio,
        titleCount: document.querySelectorAll('h1').length,
        unnamedSvg: document.querySelectorAll('svg:not([aria-hidden="true"])').length
      }));
      assert.equal(layout.titleCount, 1);
      assert.equal(layout.unnamedSvg, 0);
      assert.equal(layout.scale, 2);
      assert.ok(layout.scroll <= layout.width + 1);
    }
    report.accessibility.push({ locale, bubbleNames: names, landmarks: true, escapeRestoredVisibleFocus: true, scaledLayoutWidth: 640 });
  }
  await screenshot(page, 'kazakh-case-study-scaled');
  assert.deepEqual(page.errors, []);
});

test('Motion preference is same-tab and touch emulation scrolls the native document', async (t) => {
  const page = await browser(t);
  for (const locale of supportedLocales) {
    const home = '/' + locale + '/';
    await page.navigate(home);
    const control = '[data-motion-control]';
    const initial = await page.evaluate((selector) => document.querySelector(selector).textContent, control);
    await page.click(control);
    const paused = await page.evaluate((selector) => ({
      label: document.querySelector(selector).textContent,
      paused: window.__bubbleDiagnostics().userPaused,
      local: Object.keys(localStorage), session: Object.keys(sessionStorage), cookie: document.cookie
    }), control);
    assert.notEqual(paused.label, initial);
    assert.equal(paused.paused, true);
    assert.deepEqual(paused.local, []);
    assert.deepEqual(paused.session, ['manga-bubble-motion-paused']);
    assert.equal(paused.cookie, '');
    await page.reload();
    assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().userPaused), true);
    await page.click(control);
    assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().userPaused), false);
  }

  await page.viewport(375, 812, true);
  await page.navigate('/ru/projects/');
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight + 200));
  await page.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 240, y: 660 }] });
  for (let step = 1; step <= 12; step++) {
    await page.send('Input.dispatchTouchEvent', {
      type: 'touchMove', touchPoints: [{ x: 240, y: 660 - step * 35 }]
    });
    await wait(18);
  }
  await page.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await until(() => page.evaluate(() => scrollY), (offset) => offset > 200, 'Native touch scroll offset');
  await screenshot(page, 'russian-projects-native-scroll');
  assert.deepEqual(page.errors, []);
});

function observePerformance() {
  const info = window.__releaseMetrics = { lcp: null, active: null };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) info.lcp = entry.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  info.start = () => {
    const data = info.active = { times: [], phases: [], start: performance.now() };
    const panel = document.querySelector('#bubble-preview');
    data.observer = new MutationObserver(() => {
      data.phases.push([panel.hidden ? 'hidden' : panel.dataset.phase, performance.now()]);
    });
    data.observer.observe(panel, { attributeFilter: ['data-phase', 'hidden'] });
    function observeFrame(time) {
      if (info.active !== data) return;
      data.times.push(time);
      requestAnimationFrame(observeFrame);
    }
    requestAnimationFrame(observeFrame);
  };
  info.stop = () => {
    const { start, times, phases, observer } = info.active;
    observer.disconnect();
    info.active = null;
    return { start, times, phases, end: performance.now() };
  };
}

function frameSummary(trace) {
  const durations = trace.times.slice(1).map((time, index) => time - trace.times[index]).sort((a, b) => a - b);
  const round = (value) => value === undefined ? null : +value.toFixed(2);
  return {
    samples: durations.length,
    medianMs: round(durations[Math.floor(durations.length / 2)]),
    p95Ms: round(durations[Math.floor(durations.length * .95)]),
    maximumMs: round(durations.at(-1))
  };
}

async function sample(page, action) {
  await page.evaluate(() => window.__releaseMetrics.start());
  await action();
  const trace = await page.evaluate(() => window.__releaseMetrics.stop());
  return { ...frameSummary(trace), phases: trace.phases.map(([phase, time]) => [phase, +(time - trace.start).toFixed(2)]) };
}

test('Capture cold local page metrics and native preview-frame timings', async (t) => {
  const page = await browser(t, { documentScript: '(' + observePerformance + ')()' });
  await page.send('Network.setCacheDisabled', { cacheDisabled: true });
  for (const locale of supportedLocales) {
    await page.send('Network.clearBrowserCache');
    await page.navigate('/' + locale + '/');
    await wait(500);
    const navigation = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return {
        loadMs: +nav.loadEventEnd.toFixed(2),
        lcpCandidateMs: Number(window.__releaseMetrics.lcp?.toFixed(2)),
        resources: [nav, ...performance.getEntriesByType('resource')].map(({ name, encodedBodySize }) =>
          ({ path: new URL(name).pathname, local: new URL(name).origin === location.origin, encodedBodySize }))
      };
    });
    assert.ok(navigation.resources.length > 1);
    assert.ok(navigation.resources.every(({ local }) => local));
    const idle = await sample(page, () => wait(650));
    const expanded = await sample(page, async () => {
      await page.click(startProject);
      await phase(page, 'open');
    });
    await screenshot(page, locale + '-projects-expanded');
    const collapsed = await sample(page, async () => {
      await page.click(preview + ' .preview-close');
      await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden), Boolean, 'Preview collapsed');
    });
    assert.ok(idle.samples > 0 && expanded.samples > 0 && collapsed.samples > 0);
    report.performance.push({ locale, navigation, idle, expanded, collapsed, errors: [...page.errors] });
  }
  assert.deepEqual(page.errors, []);
});

if (process.env.TEST_AXE_SCRIPT) {
  test('Run axe-core on representative localized routes and the open Projects preview', async (t) => {
    const page = await browser(t);
    const axe = await readFile(process.env.TEST_AXE_SCRIPT, 'utf8');
    const paths = ['', 'about/', 'projects/', 'projects/ai-clip-finder/', 'education/', 'contact/', 'privacy/'];
    async function scan(path, state) {
      const setup = await page.send('Runtime.evaluate', { expression: axe });
      assert.equal(setup.exceptionDetails, undefined);
      const result = await page.evaluate(async () => {
        const { testEngine, violations, incomplete, passes } = await window.axe.run({
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
        });
        const issues = (items) => items.map(({ id, impact, nodes }) =>
          ({ id, impact, targets: nodes.map(({ target }) => target) }));
        return { version: testEngine.version, passedRules: passes.length, violations: issues(violations), review: issues(incomplete) };
      });
      report.automatedAccessibility.push({ path, state, ...result });
    }
    for (const locale of supportedLocales) {
      await page.viewport(1440, 900);
      for (const pagePath of paths) {
        const path = '/' + locale + '/' + pagePath;
        await page.navigate(path);
        await scan(path, 'desktop');
      }
      await page.viewport(375, 812, true);
      const path = '/' + locale + '/';
      await page.navigate(path);
      await page.evaluate((selector) => document.querySelector(selector).scrollIntoView({ block: 'center' }), startProject);
      await page.click(startProject);
      await phase(page, 'open');
      await scan(path, 'mobile Projects preview');
    }
    const violations = report.automatedAccessibility.filter((result) => result.violations.length);
    assert.deepEqual(violations, []);
    assert.deepEqual(page.errors, []);
  });
}
