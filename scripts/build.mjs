import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { activeLocales, defaultLocale, supportedLocales } from '../src/localization/locales.mjs';
import { exampleProject, pages, routeUrl } from '../src/navigation/routes.mjs';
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

for (const locale of activeLocales) {
  if (!supportedLocales.includes(locale)) {
    throw new Error(`Unsupported locale: ${locale}`);
  }
  const strings = await readJson(`../src/localization/${locale}.json`);
  const content = await readJson(`../src/content/${locale}.json`);
  for (const page of [...pages, exampleProject]) {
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
    <meta http-equiv="refresh" content="0; url=${homeUrl}">
  </head>
  <body><main><h1>Manga Bubble Portfolio</h1><p><a href="${homeUrl}">Open the prototype</a></p></main></body>
</html>
`);

const assets = new URL('assets/', output);
await mkdir(assets, { recursive: true });
await copyFile(new URL('../src/styles/site.css', import.meta.url), new URL('site.css', assets));
await copyFile(new URL('../src/styles/bubble-preview.css', import.meta.url), new URL('bubble-preview.css', assets));
await copyFile(new URL('../src/styles/bubble-motion.css', import.meta.url), new URL('bubble-motion.css', assets));
for (const name of ['bubble-preview.mjs', 'bubble-physics.mjs', 'bubble-drag.mjs', 'bubble-simulation.mjs']) {
  await copyFile(new URL('../src/interaction/' + name, import.meta.url), new URL(name, assets));
}
const images = new URL('images/', assets);
await mkdir(images, { recursive: true });
for (const name of ['manga-campus-desktop.webp', 'manga-campus-mobile.webp']) {
  await copyFile(new URL(`../src/assets/images/${name}`, import.meta.url), new URL(name, images));
}
console.log(`Built ${activeLocales.length * (pages.length + 1) + 1} static HTML files in dist/.`);
