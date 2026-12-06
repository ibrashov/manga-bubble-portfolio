# Step 11 · Localization architecture

The dependency-free Node.js build reads each locale's `src/content/<locale>.json` and `src/localization/<locale>.json`. Templates render physical HTML pages using the stable IDs in `src/navigation/routes.mjs`. Strings carry interface text. Content records carry localized section fields, preview labels and project copy. Same-language navigation uses one route function for all pages and assets are shared under `/assets/`.

## Language and equivalent routes

English uses `en`, Russian uses `ru`, and Kazakh uses `kk`. The selector displays EN, RU and KZ in the compact masthead, then uses each language's own name in its native disclosure panel. Its links carry `lang` and `hreflang`, with `aria-current="page"` on the current option. Navigation follows the current page's stable path or project slug into the selected locale. Native links, the section menu and the language selector work without JavaScript. The page URL controls the language. Only the existing motion pause preference uses `sessionStorage`, within the same tab.

All localized pages declare UTF-8, carry localized titles and descriptions, and link to their three matching language alternates. The English equivalent is the `x-default` alternate. The root has the English entry redirect and a regular link. This review build retains the existing noindex marker.

## Maintenance

To update a confirmed project title, edit its record in each locale's content file. The same title supplies the catalogue, preview, detail heading, metadata and neighbor link. Record approval in the content inventory before replacing a null field. Keep nullable fields consistent across languages. Project repository and demonstration fields accept approved public HTTPS URLs. Recheck link validation and the rendered Privacy page when adding a destination. Use the shared route manifest for new project slugs. The build checks dictionary and content shape, nonempty values, stray replacement characters and equivalent pending fields. The route and translation test checks generated links, accidental English fallback and UTF-8 against the local server.
