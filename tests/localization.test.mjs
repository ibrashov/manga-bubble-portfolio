import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { defaultLocale, supportedLocales } from '../src/localization/locales.mjs';
import { localizedPages, projects, routeUrl } from '../src/navigation/routes.mjs';
import { escapeHtml } from '../src/templates/pages.mjs';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4216';
const dist = new URL('../dist/', import.meta.url);
const decoder = new TextDecoder('utf-8', { fatal: true });
const readJson = async (path) => JSON.parse(decoder.decode(await readFile(new URL(path, import.meta.url))));
const expectedProjects = [
  'ai-video-production-pipeline', 'ai-clip-finder', 'deep-learning', 'free-ai', 'unebil'
];
const approvedExternalLinks = new Set([
  'https://github.com/ibrashov',
  'https://www.linkedin.com/in/anuar-ibrashov-846427401/',
  'https://github.com/ibrashov/video-maker',
  'https://github.com/ibrashov/DeepLearning',
  'https://github.com/ibrashov/Free-Ai',
  'https://github.com/ibrashov/UneBil'
]);
const assetPaths = [
  '/assets/site.css', '/assets/internal-pages.css', '/assets/bubble-preview.css', '/assets/bubble-motion.css',
  '/assets/bubble-preview.mjs', '/assets/bubble-physics.mjs', '/assets/bubble-drag.mjs', '/assets/bubble-simulation.mjs', '/assets/page-motion.mjs',
  '/assets/images/manga-campus-desktop.webp', '/assets/images/manga-campus-mobile.webp',
  '/favicon.svg', '/favicon.ico', '/apple-touch-icon.png'
];

function entries(value, prefix = '') {
  return typeof value === 'object' && value !== null
    ? Object.entries(value).flatMap(([key, child]) => entries(child, prefix + '.' + key))
    : [[prefix, value]];
}

test('Locale datasets cover all keys without accidental English fallback', async () => {
  const variants = await Promise.all(supportedLocales.map(async (locale) => ({
    strings: await readJson('../src/localization/' + locale + '.json'),
    content: await readJson('../src/content/' + locale + '.json')
  })));
  assert.deepEqual(supportedLocales, ['en', 'ru', 'kk']);
  const english = new Map(entries(variants[0]));
  const languageIndependent = new Set([
    '.strings.site.title',
    '.strings.profile.name',
    '.content.sections.about.fields.CNT-01.value',
    '.content.sections.contact.fields.CNT-15_github.label',
    '.content.sections.contact.fields.CNT-15_github.value',
    '.content.sections.contact.fields.CNT-15_github.url',
    '.content.sections.contact.fields.CNT-15_linkedin.label',
    '.content.sections.contact.fields.CNT-15_linkedin.value',
    '.content.sections.contact.fields.CNT-15_linkedin.url',
    '.content.previews.skills.0',
    '.content.previews.skills.1',
    '.content.previews.contact.0',
    '.content.previews.contact.1',
    '.content.projects.PRJ-01.title',
    '.content.projects.PRJ-01.fields.repository',
    '.content.projects.PRJ-02.title',
    '.content.projects.PRJ-02.fields.technologies',
    '.content.projects.PRJ-03.title',
    '.content.projects.PRJ-03.fields.technologies',
    '.content.projects.PRJ-03.fields.repository',
    '.content.projects.PRJ-04.fields.repository',
    '.content.projects.PRJ-05.title',
    '.content.projects.PRJ-05.fields.technologies',
    '.content.projects.PRJ-05.fields.repository'
  ]);
  for (const variant of variants.slice(1)) {
    const localized = new Map(entries(variant));
    assert.deepEqual([...localized.keys()].sort(), [...english.keys()].sort());
    for (const [path, original] of english) {
      const value = localized.get(path);
      if (original === null) {
        assert.equal(value, null, path);
      } else {
        assert.ok(typeof value === 'string' && value.trim() && !value.includes('\uFFFD'), path);
        if (!languageIndependent.has(path)) assert.notEqual(value, original, path);
      }
    }
  }
});

test('The preview serves 46 UTF-8 documents with complete equivalent routes, metadata and links', async () => {
  assert.equal(localizedPages.length, 15);
  assert.deepEqual(projects.map(({ path }) => path), expectedProjects.map((slug) => 'projects/' + slug + '/'));
  const expected = new Set(['/', ...supportedLocales.flatMap((locale) =>
    localizedPages.map(({ path }) => routeUrl(locale, path)))]);
  const built = await readdir(dist, { recursive: true, withFileTypes: true });
  const files = built.filter((entry) => !entry.isDirectory()).map((entry) => {
    assert.ok(entry.isFile() && !entry.isSymbolicLink(), entry.name);
    return relative(fileURLToPath(dist), join(entry.parentPath, entry.name)).replaceAll('\\', '/');
  });
  assert.deepEqual(new Set(files), new Set([
    ...[...expected].map((path) => path.slice(1) + 'index.html'),
    ...assetPaths.map((path) => path.slice(1))
  ]));

  const links = new Set();
  const responses = new Map();
  async function check(path) {
    const response = await fetch(base + path, { redirect: 'error' });
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('cache-control'), 'no-store', path);
    assert.equal(response.headers.get('set-cookie'), null, path);
    if (path.endsWith('.mjs')) assert.match(response.headers.get('content-type') ?? '', /^(?:text|application)\/javascript\b/, path);
    const bytes = Buffer.from(await response.arrayBuffer());
    const file = path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1);
    assert.deepEqual(bytes, await readFile(new URL(file, dist)), path);
    responses.set(path, bytes);
    return bytes;
  }

  for (const path of expected) {
    const html = decoder.decode(await check(path));
    assert.match(html, /<meta charset="utf-8">/);
    assert.doesNotMatch(html, /\uFFFD|>undefined<|>null</);
    for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (link === '#main') assert.match(html, /id="main"/);
      else if (link.startsWith('https://')) {
        assert.ok(approvedExternalLinks.has(link), 'Only owner-approved external links allowed: ' + link);
      } else {
        const normalized = link.split('?')[0];
        assert.ok(expected.has(link) || assetPaths.includes(normalized), 'Canonical, case-sensitive path: ' + link);
        links.add(normalized);
      }
    }
    if (path === '/') assert.ok(html.includes('url=/en/'));
  }

  for (const locale of supportedLocales) {
    const strings = await readJson('../src/localization/' + locale + '.json');
    const content = await readJson('../src/content/' + locale + '.json');
    for (const page of localizedPages) {
      const path = routeUrl(locale, page.path);
      const html = decoder.decode(responses.get(path));
      const project = content.projects[page.id];
      const title = project?.title ?? (page.id === 'home' ? strings['site.title'] : strings['nav.' + page.id]);
      const description = project?.overview ?? (page.id === 'home' ? strings['home.description'] : content.sections[page.id].intro);
      assert.ok(html.includes('<html lang="' + locale + '">'), path);
      assert.ok(html.includes('<title>' + escapeHtml(title) + (page.id === 'home' ? '' : ' | ' + strings['site.title']) + '</title>'), path);
      assert.ok(html.includes('name="description" content="' + escapeHtml(description) + '"'), path);
      for (const label of ['nav.skip', 'nav.main', 'nav.menu', 'locale.menu']) {
        assert.ok(html.includes(escapeHtml(strings[label])), path + ' ' + label);
      }
      const selector = html.match(/<details class="locale-menu"[\s\S]+?<\/details>/)[0];
      assert.equal([...selector.matchAll(/aria-current="page"/g)].length, 1, path);
      for (const language of supportedLocales) {
        const alternate = routeUrl(language, page.path);
        assert.ok(html.includes('rel="alternate" hreflang="' + language + '" href="' + alternate + '"'), path);
        assert.ok(selector.includes('href="' + alternate + '" lang="' + language + '" hreflang="' + language + '"' +
          (locale === language ? ' aria-current="page"' : '')), path);
      }
      assert.ok(html.includes('hreflang="x-default" href="' + routeUrl(defaultLocale, page.path) + '"'), path);
      const wordmark = html.match(/<a class="site-title"[^>]*>/)?.[0] ?? '';
      assert.ok(wordmark.includes('href="' + routeUrl(locale, '') + '"'), path + ' wordmark href');
      assert.ok(wordmark.includes('aria-label="' + escapeHtml(strings['site.homeLink']) + '"'), path + ' wordmark label');
      const mainNav = html.match(/<ul class="main-nav">[\s\S]+?<\/ul>/)?.[0] ?? '';
      assert.equal(mainNav.includes('href="' + routeUrl(locale, '') + '"'), false, path + ' no redundant Home nav item');
      assert.equal([...mainNav.matchAll(/<li>/g)].length, 9, path + ' nine header menu items');
      if (page.id !== 'home') {
        const breadcrumb = html.match(/<nav class="breadcrumb"[^>]*>[\s\S]+?<\/nav>/)?.[0] ?? '';
        assert.ok(breadcrumb.includes('href="' + routeUrl(locale, '') + '"'), path);
        assert.ok(breadcrumb.includes('aria-current="page">' + escapeHtml(title)), path);
        assert.ok(html.includes('class="editorial-home" href="' + routeUrl(locale, '') + '"'), path);
      }
      if (project) {
        const position = projects.findIndex(({ id }) => id === page.id);
        const neighbors = [projects[position - 1], projects[position + 1]].filter(Boolean);
        const navigation = html.match(/<nav class="project-navigation"[^>]*>[\s\S]+?<\/nav>/)?.[0] ?? '';
        const destinations = [...navigation.matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
        assert.deepEqual(destinations, [routeUrl(locale, 'projects/'), ...neighbors.map(({ path }) => routeUrl(locale, path))]);
        if (page.id === 'PRJ-02') {
          assert.equal(html.includes('github.com/ibrashov/ai-clip-finder'), false, path + ' private repo link omitted');
          assert.ok(html.includes(escapeHtml(strings['project.privateStatus'])), path + ' private status rendered');
        }
      }
      if (page.id === 'home') {
        const template = html.match(/<template data-preview="projects">[\s\S]+?<\/template>/)[0];
        assert.equal([...template.matchAll(/href="[^"]+\/projects\/[^"]+\//g)].length, 5, path);
        for (const projectPage of projects) assert.ok(template.includes('href="' + routeUrl(locale, projectPage.path) + '"'), path);
        for (const label of ['preview.close', 'motion.pause', 'motion.resume', 'nav.bubbles']) {
          assert.ok(html.includes(escapeHtml(strings[label])), path + ' ' + label);
        }
      }
    }
  }

  // Include shared modules and alternate-resolution images referenced from CSS or JS.
  for (const path of assetPaths) {
    const bytes = await check(path);
    const suffix = path.split('.').at(-1);
    if (['webp', 'ico', 'png'].includes(suffix)) continue;
    const code = decoder.decode(bytes);
    const references = suffix === 'mjs'
      ? [...code.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)]
      : [...code.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)];
    for (const [, reference] of references) {
      const destination = new URL(reference, base + path);
      assert.equal(destination.origin, new URL(base).origin);
      assert.ok(assetPaths.includes(destination.pathname), reference);
    }
  }
  for (const path of links) {
    assert.ok(responses.has(path), path);
  }
  const missing = await fetch(base + '/kk/proof-of-missing-route/');
  assert.equal(missing.status, 404);
});
