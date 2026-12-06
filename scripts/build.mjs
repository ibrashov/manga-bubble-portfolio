import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { defaultLocale, supportedLocales } from '../src/localization/locales.mjs';
import { localizedPages, routeUrl } from '../src/navigation/routes.mjs';
import { renderPage } from '../src/templates/pages.mjs';

const output = new URL('../dist/', import.meta.url);

async function readJson(path) {
  return JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
}

async function writePage(path, html) {
  const directory = new URL(path, output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html, 'utf8');
}

function validateTranslation(reference, value, path) {
  if (typeof reference === 'string') {
    if (typeof value !== 'string' || !value.trim() || value.includes('\uFFFD')) {
      throw new Error(`Invalid translation: ${path}`);
    }
    return;
  }
  if (reference === null) {
    if (value !== null) throw new Error(`Inconsistent pending field: ${path}`);
    return;
  }
  if (!value || typeof value !== 'object' || Array.isArray(reference) !== Array.isArray(value)
      || Object.keys(reference).sort().join() !== Object.keys(value).sort().join()) {
    throw new Error(`Inconsistent translation keys: ${path}`);
  }
  for (const [key, child] of Object.entries(reference)) {
    validateTranslation(child, value[key], `${path}.${key}`);
  }
}

const datasets = new Map();
for (const locale of supportedLocales) {
  const strings = await readJson(`../src/localization/${locale}.json`);
  const content = await readJson(`../src/content/${locale}.json`);
  datasets.set(locale, { strings, content });
}
for (const [locale, { strings, content }] of datasets) {
  validateTranslation(datasets.get(defaultLocale), { strings, content }, locale);
}
await rm(output, { recursive: true, force: true });
for (const [locale, { strings, content }] of datasets) {
  for (const page of localizedPages) {
    await writePage(`${locale}/${page.path}`, renderPage({ locale, page, strings, content }));
  }
}

const homeUrl = routeUrl(defaultLocale, '');
await writePage('', `<!doctype html>
<html lang="${defaultLocale}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Open Manga Bubble Portfolio</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1.0.3">
    <link rel="icon" href="/favicon.ico?v=1.0.3" sizes="any">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=1.0.3">
    <meta http-equiv="refresh" content="0; url=${homeUrl}">
  </head>
  <body><main><h1>Manga Bubble Portfolio</h1><p><a href="${homeUrl}">Open the portfolio</a></p></main></body>
</html>
`);

const assets = new URL('assets/', output);
await mkdir(assets, { recursive: true });
await copyFile(new URL('../src/styles/site.css', import.meta.url), new URL('site.css', assets));
await copyFile(new URL('../src/styles/internal-pages.css', import.meta.url), new URL('internal-pages.css', assets));
await copyFile(new URL('../src/styles/bubble-preview.css', import.meta.url), new URL('bubble-preview.css', assets));
await copyFile(new URL('../src/styles/bubble-motion.css', import.meta.url), new URL('bubble-motion.css', assets));
for (const name of ['bubble-preview.mjs', 'bubble-physics.mjs', 'bubble-drag.mjs', 'bubble-simulation.mjs', 'page-motion.mjs']) {
  await copyFile(new URL('../src/interaction/' + name, import.meta.url), new URL(name, assets));
}
const images = new URL('images/', assets);
await mkdir(images, { recursive: true });
for (const name of ['manga-campus-desktop.webp', 'manga-campus-mobile.webp']) {
  await copyFile(new URL(`../src/assets/images/${name}`, import.meta.url), new URL(name, images));
}
for (const name of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png']) {
  await copyFile(new URL(`../src/assets/${name}`, import.meta.url), new URL(name, output));
}
console.log(`Built ${supportedLocales.length * localizedPages.length + 1} static HTML files in dist/.`);
