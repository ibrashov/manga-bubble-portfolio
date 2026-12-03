# Navigation and routing

| Candidate | Deep links and refresh | Trade-off |
| --- | --- | --- |
| Hash routing | One entry document, with route resolved after script starts | Easy upload, but fragment routes depend on script and are less suited to per-page metadata. |
| Static multi-page | Each route and locale has a physical document | Ordinary links and document titles work independently of enhancements. More build output and full-page transitions. |
| History SPA | Clean URLs when every app route reaches the entry document | Requires a reliable host rewrite or fallback. Missing fallback breaks direct entry or refresh. |

Recommend static multi-page output. Generate each locale home, section and approved project as a directory index from a shared manifest. Verify directory-index behavior on the actual InfinityFree account. If it fails, emit explicit `index.html` URLs consistently through the manifest, including locale links. Use standard links, stable route IDs, predictable document landmarks and a skip link. Test direct URLs, refresh, Back and Forward, unknown routes and missing assets before release.

The global navigation includes Home, all content sections and Privacy. Keyboard users can reach it before the scene. Home is one action from details. Projects → project detail takes two actions from Home via either the preview or the standard Projects page. Contact uses approved links only. Privacy is also linked from Contact and the footer. Project detail pages link back to the same-locale listing and Home. On Home, standard browser Back may restore view state from cache. Clear stale preview state on a restored document and move focus only when it would otherwise remain inside a dismissed preview.
