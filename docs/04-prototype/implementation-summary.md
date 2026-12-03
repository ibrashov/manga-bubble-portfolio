# Initial functional prototype v0.1.0

Step 04 builds the local prototype for PB-01 through PB-03. The official Task 04 brief, pp. 24–25, calls for an AI-assisted first version, a saved prompt, semantic HTML, maintainable CSS, separate content and a source review. The [saved prompt](../ai-evidence/04-initial-prototype-prompt.md) and current implementation provide the first-version evidence. Repository commits and teacher review are separate steps.

## Stack and structure

```text
scripts/build.mjs             Dependency-free static generator
src/
  content/en.json             Section fields and project candidate names
  localization/en.json        Stable English UI keys
  localization/locales.mjs    Supported and active locale configuration
  navigation/routes.mjs       Shared route manifest and project detail route
  templates/pages.mjs         Shared HTML layout and page rendering
  styles/site.css             Neutral styling and responsive bubble layout
dist/                         Generated HTML and CSS, ignored by Git
```

Node runs the build only. The generated pages have no client script. A standard local static file server is enough to serve the prototype. The build has no npm dependencies. Vite and TypeScript remain candidates for later interactive work. Skipping them here keeps the build small while following ADR-01 and ADR-02, with a simple generator to maintain if requirements expand.

## Prototype decisions

- The shared layout emits landmarks, unique page titles, a skip link, conventional navigation and visible keyboard focus. The built documents use `lang="en"` and UTF-8.
- The hub uses one centered profile bubble and seven positioned category bubbles on desktop. A static grid is used on narrower screens. Selecting any bubble opens its section directly under the Step 04 brief. The Step 03 preview interaction remains the later design baseline.
- All six project candidates are labeled draft. AI Clip Finder has the only representative detail route, and every unconfirmed field is a development placeholder. The other entries are text only.
- English is the only active locale. Locale codes `en`, `ru` and `kk`, shared route IDs and stable UI keys prepare later localization. The root currently opens English and provides an ordinary link. Language-selection controls and reviewed translations remain pending.
- Education includes previous high school as a required assignment category, with the actual name pending. Contact contains no unapproved details. The privacy page is a draft and hosting practices are unverified.

## Build and preview

```powershell
npm.cmd run build
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open [Home](http://127.0.0.1:4173/en/) or [the sample project](http://127.0.0.1:4173/en/projects/ai-clip-finder/). Rebuild after changing source files. The generator overwrites current pages in `dist/`. Use a clean output directory if routes have been removed before packaging a future release. The static artifact needs no persistent Node process. Approval, a release build without development placeholders, and HTTPS and directory index checks on InfinityFree remain pending.
