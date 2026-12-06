import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import test from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { supportedLocales } from '../src/localization/locales.mjs';
import { localizedPages, projects, routeUrl } from '../src/navigation/routes.mjs';
import { browser, until } from './support/browser.mjs';

const homeViewports = [
  [1920, 1080], [1440, 900], [1366, 768], [1280, 720], [1258, 630], [1024, 600],
  [992, 768], [980, 850], [960, 800], [900, 700], [768, 1024], [375, 812], [320, 640]
];
const internalViewports = [[1920, 1080], [1440, 900], [1280, 720], [1024, 600],
  [960, 800], [768, 1024], [375, 812], [320, 640]];
const internalShots = new URL('../docs/10-internal-pages/screenshots/', import.meta.url);
const localeShots = new URL('../docs/11-localization/screenshots/', import.meta.url);
const projectButton = 'button[data-bubble="projects"]';
const profileButton = 'button[data-bubble="about"]';

async function screenshot(page, directory, name) {
  if (!process.env.TEST_CAPTURE_SCREENSHOTS) return;
  await mkdir(directory, { recursive: true });
  const { data } = await page.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(new URL(name + '.png', directory), Buffer.from(data, 'base64'));
}

async function previewPhase(page, phase) {
  await until(() => page.evaluate(() => document.querySelector('#bubble-preview').dataset.phase),
    (value) => value === phase, 'Preview phase ' + phase);
}

async function openProjects(page) {
  await page.click(projectButton);
  await previewPhase(page, 'open');
}

async function routeByClick(page, selector, path) {
  await page.click(selector);
  await page.ready(path);
}

async function switchLocale(page, path) {
  await page.click('.locale-menu summary');
  await routeByClick(page, '.locale-menu a[href="' + path + '"]', path);
}

async function floating(page, path) {
  const start = await page.evaluate(() => window.__bubbleDiagnostics());
  assert.equal(start.bodyCount, 8, path);
  assert.equal(start.continuousMotionRunning, true, path);
  assert.equal(start.pointerDraggingEnabled, true, path);
  const first = await page.center(projectButton);
  await wait(700);
  const last = await page.center(projectButton);
  assert.ok(Math.hypot(last.x - first.x, last.y - first.y) > .4, path + ' untouched Projects movement');
}

async function dragProfileIntoProjects(page) {
  const origin = await page.center(profileButton);
  const target = await page.center(projectButton);
  await page.mouse('mouseMoved', origin);
  await page.mouse('mousePressed', origin, 1);
  let point;
  for (let step = 1; step <= 18; step++) {
    const progress = step / 22;
    point = { x: origin.x + (target.x - origin.x) * progress, y: origin.y + (target.y - origin.y) * progress };
    await page.mouse('mouseMoved', point, 1);
    await wait(18);
  }
  const dragged = await page.center(profileButton);
  const pushed = await page.center(projectButton);
  assert.ok(Math.hypot(dragged.x - origin.x, dragged.y - origin.y) > 80, 'Profile drag displacement');
  assert.ok(Math.hypot(pushed.x - target.x, pushed.y - target.y) > 16, 'Projects collision displacement');
  await page.mouse('mouseReleased', point);
  assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), null);
}

async function dragWithInertia(page) {
  const start = await page.center(profileButton);
  await page.mouse('mouseMoved', start);
  await page.mouse('mousePressed', start, 1);
  let target;
  for (let step = 1; step <= 8; step++) {
    target = { x: start.x + step * 7, y: start.y + step * 3 };
    await page.mouse('mouseMoved', target, 1);
    await wait(16);
  }
  const held = await page.center(profileButton);
  assert.ok(Math.hypot(held.x - start.x, held.y - start.y) > 24, 'Immediate Profile drag');
  await page.mouse('mouseReleased', target);
  const samples = [];
  for (let frame = 0; frame < 5; frame++) {
    await wait(24);
    samples.push(await page.center(profileButton));
  }
  assert.ok(samples.some(({ x, y }) => Math.hypot(x - held.x, y - held.y) > 2), 'Profile continues moving after release');
}

async function viewportCheck(page, path, isHome, [width, height]) {
  await page.viewport(width, height, width <= 768);
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const result = await page.evaluate((isHome) => {
    const outside = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.width && (rect.left < -1 || rect.right > document.documentElement.clientWidth + 1);
    };
    const header = [...document.querySelectorAll('.site-title, .header-tools summary, .wide-navigation a')].filter(outside);
    const clipped = isHome ? [...document.querySelectorAll('.bubble-label')].filter((label) => {
      const range = document.createRange();
      range.selectNodeContents(label);
      const bounds = label.closest('.bubble').getBoundingClientRect();
      return [...range.getClientRects()].some((rect) => rect.left < bounds.left || rect.right > bounds.right);
    }).map((item) => item.textContent) : [];
    return {
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      header: header.map((element) => element.textContent.trim()), clipped,
      catalogueNumbers: [...document.querySelectorAll('.catalogue-number')].map((number) => {
        const range = document.createRange();
        range.selectNodeContents(number);
        return range.getClientRects().length;
      }),
      headings: document.querySelectorAll('h1').length
    };
  }, isHome);
  const context = path + ' at ' + width + '×' + height;
  assert.ok(result.overflow <= 1, context + ' horizontal overflow: ' + result.overflow);
  assert.deepEqual(result.header, [], context + ' header clipping');
  assert.deepEqual(result.clipped, [], context + ' bubble label clipping');
  assert.ok(result.catalogueNumbers.every((lines) => lines === 1), context + ' catalogue numbers stay on one line');
  assert.equal(result.headings, 1, context);
}

test('All localized pages reflow and all localized homepages fit their bubble labels', async (t) => {
  const page = await browser(t);
  const findings = [];
  for (const locale of supportedLocales) {
    for (const route of localizedPages) {
      const path = routeUrl(locale, route.path);
      await page.viewport(1440, 900);
      await page.navigate(path);
      const isHome = route.id === 'home';
      for (const viewport of isHome ? homeViewports : internalViewports) {
        try {
          await viewportCheck(page, path, isHome, viewport);
        } catch (error) {
          if (!(error instanceof assert.AssertionError)) throw error;
          findings.push(error.message);
        }
      }
      if (locale === 'en' && !isHome) {
        await page.viewport(1440, 900);
        await screenshot(page, internalShots, route.path.replaceAll('/', '-').slice(0, -1) + '-1440');
      }
      if (locale !== 'en' && ['projects', 'education', 'PRJ-02'].includes(route.id)) {
        await page.viewport(375, 812, true);
        await screenshot(page, internalShots, locale + '-' + route.path.replaceAll('/', '-').slice(0, -1) + '-375');
      }
    }
  }
  assert.deepEqual(findings, []);
  assert.deepEqual(page.errors, []);
});

test('The five localized preview links and Close remain reachable on short and narrow screens', async (t) => {
  const page = await browser(t);
  const findings = [];
  for (const locale of supportedLocales) {
    for (const [width, height] of [[1258, 630], [1024, 600], [960, 800], [768, 1024], [375, 812], [320, 640]]) {
      const mobile = width < 768;
      await page.viewport(width, height, width <= 768);
      await page.navigate(routeUrl(locale, ''));
      if (mobile) {
        await page.evaluate((selector) => document.querySelector(selector).scrollIntoView({ block: 'center' }), projectButton);
      }
      await openProjects(page);
      const unreachable = await page.evaluate((mobile) => {
        const controls = [...document.querySelectorAll('#bubble-preview .preview-close, #bubble-preview a')];
        return controls.flatMap((control) => {
          if (mobile) control.scrollIntoView({ block: 'center' });
          const { x, y, width, height } = control.getBoundingClientRect();
          const hit = document.elementFromPoint(x + width / 2, y + height / 2);
          return hit && control.contains(hit) ? [] : [control.textContent.trim() || control.ariaLabel];
        });
      }, mobile);
      if (unreachable.length) findings.push({ locale, width, height, unreachable });
      if (width === 375) {
        await page.evaluate(() => document.querySelector('#bubble-preview').scrollIntoView({ block: 'center' }));
        await screenshot(page, localeShots, locale + '-expanded-projects-375');
      }
    }
  }
  assert.deepEqual(findings, []);
  assert.deepEqual(page.errors, []);
});

for (const [index, locale] of supportedLocales.entries()) {
  test('Localized physics and navigation in ' + locale, async (t) => {
    const page = await browser(t);
    const home = routeUrl(locale, '');
    const detail = routeUrl(locale, projects[0].path);
    const alternate = supportedLocales[(index + 1) % supportedLocales.length];
    await page.navigate(home);
    await floating(page, home);
    await screenshot(page, localeShots, locale + '-home-1440');
    await dragWithInertia(page);
    await page.reload();
    await floating(page, home);
    await dragProfileIntoProjects(page);
    await openProjects(page);

    assert.deepEqual(await page.evaluate(() =>
      [...document.querySelectorAll('#bubble-preview .preview-projects a')].map((a) => a.pathname)
    ), projects.map(({ path }) => routeUrl(locale, path)));
    assert.equal(await page.evaluate(() =>
      document.querySelector('#bubble-preview').closest('li').classList.contains('bubble-projects')), true);
    assert.equal(await page.evaluate(() => document.querySelector('button[data-bubble="projects"]').hidden), true);
    await screenshot(page, localeShots, locale + '-expanded-projects-1440');
    await page.click({ x: 8, y: 95 });
    const closing = await page.evaluate(() => ({
      phase: document.querySelector('#bubble-preview').dataset.phase,
      triggerHidden: document.querySelector('button[data-bubble="projects"]').hidden
    }));
    assert.equal(closing.phase, 'closing');
    assert.equal(closing.triggerHidden, true);
    await until(() => page.evaluate(() => document.querySelector('#bubble-preview').hidden), Boolean, 'Outside dismissal');
    await page.click(profileButton);
    await previewPhase(page, 'open');
    await page.click(projectButton);
    await previewPhase(page, 'open');
    assert.equal(await page.evaluate(() => window.__bubbleDiagnostics().expandedBubble), 'projects');

    await routeByClick(page, '#bubble-preview .preview-projects a', detail);
    await page.reload();
    const switchedDetail = routeUrl(alternate, projects[0].path);
    await switchLocale(page, switchedDetail);
    await page.history(-1, detail);
    await page.history(1, switchedDetail);
    const switchedHome = routeUrl(alternate, '');
    await routeByClick(page, '.site-title', switchedHome);
    await floating(page, switchedHome);
    await switchLocale(page, home);
    await floating(page, home);

    const section = routeUrl(locale, 'skills/');
    await page.link(section);
    await page.history(-1, home);
    await floating(page, home);
    await page.history(1, section);
    await page.link(home);
    await floating(page, home);

    await page.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
    });
    await page.reload();
    const reduced = await page.evaluate(() => window.__bubbleDiagnostics());
    assert.equal(reduced.continuousMotionRunning, false);
    await openProjects(page);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#bubble-preview')).transitionDuration), '0s');
    assert.deepEqual(page.errors, []);
  });
}

async function key(page, key, windowsVirtualKeyCode) {
  const text = key === 'Enter' ? '\r' : '';
  await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, text, windowsVirtualKeyCode });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode });
}

test('Keyboard and script-free navigation work in the compact header', async (t) => {
  const page = await browser(t);
  await page.viewport(320, 640, true);
  await page.navigate('/kk/privacy/');
  const tab = () => key(page, 'Tab', 9);
  const enter = () => key(page, 'Enter', 13);
  await tab();
  assert.ok(await page.evaluate(() => document.activeElement.matches('.skip-link:focus-visible')));
  await enter();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
  await page.navigate('/kk/privacy/');
  for (let index = 0; index < 3; index++) await tab();
  assert.ok(await page.evaluate(() => document.activeElement.matches('.locale-menu summary:focus-visible')));
  await enter();
  assert.ok(await page.evaluate(() => document.querySelector('.locale-menu').open), 'Enter opens native language selector');
  await tab();
  assert.ok(await page.evaluate(() => document.activeElement.matches('.locale-menu a[lang="en"]:focus-visible')));
  await screenshot(page, localeShots, 'kk-mobile-language-switch-320');
  await tab();
  await enter();
  await page.ready('/ru/privacy/');

  await page.send('Emulation.setScriptExecutionDisabled', { value: true });
  await page.send('Page.navigate', { url: (process.env.TEST_BASE_URL || 'http://127.0.0.1:4216') + '/ru/' });
  await page.ready('/ru/', undefined, false);
  await page.click('.section-menu summary');
  await routeByClick(page, '.section-menu a[href="/ru/projects/"]', '/ru/projects/');
  await switchLocale(page, '/kk/projects/');
  await routeByClick(page, '.catalogue h2 a', '/kk/projects/ai-video-production-pipeline/');
  assert.deepEqual(page.errors, []);
});
