# Security and privacy review

The review covers the current source tree and the generated artifact. A filename-only credential signature scan yielded zero private-key, GitHub, AWS, Google, Slack or API-token pattern matches. The public artifact yielded zero email, local Windows account path, student-identifier assignment, form, iframe or password-control matches in the selected patterns. These are representative pattern checks. Owner review of actual facts and future linked destinations remains required.

| Check | Evidence and result |
| --- | --- |
| Client input and DOM insertion | The compiler escapes editable content. The home controller clones compiled templates and uses DOM attributes and `textContent`. No active HTML-string sink or string-evaluation call was found in production source |
| External destinations | Current output points to its own origin and has no external form or script request. Future project URLs are parsed and limited to HTTPS without embedded username/password. Owner approval and public-link checking are still required |
| Storage and contacts | Browser verification confirmed one Boolean motion preference in same-tab `sessionStorage`, persistence after reload, empty `localStorage` and no document cookie. Language comes from the URL. Contact is a pending state with a Privacy link. There is no account or form |
| Diagnostic surface | `window.__bubbleDiagnostics()` returns layout, motion, input flags, rendered geometry and elapsed frame counters calculated in the current tab. It provides no credentials, identity, backend data or privileged action. The explicit physics debug query only logs this public geometry and state |
| Build output and paths | The expanded test enforces the exact 59-file case-sensitive inventory, rejects symlinks/outliers, checks JavaScript MIME locally and resolves shared module and CSS/image paths from their own locations |
| Images | The original campus art's provenance and owner-authorized homepage use are documented. Its two production WebP derivatives match the reviewed hashes and have no EXIF/XMP metadata. Inline vector decorations and CSS dots ship as source markup/styles |
| Live host | Local 404 and no-store behavior pass. HTTPS, host headers, actual host logging, mixed content, provider MIME and the deployed 404 behavior await publication |

The release gate correction is the exact upload inventory and strict reference audit. It prevents a stale or unexpected file in an incremental build from passing local release verification. Rebuild clean and recheck the live Privacy statement once a host and public content are approved. See [deployment preparation](../14-deployment/deployment-guide.md) and [asset provenance](../06-visual-design/asset-provenance.md).
