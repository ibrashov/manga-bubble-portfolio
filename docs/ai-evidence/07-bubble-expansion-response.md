# Step 07 — Implementation response

All eight homepage bubbles now open manga-styled previews. One preview can be open at a time. Close, Escape and a second activation of the selected bubble restore the collapsed composition. Keyboard focus moves into an opened preview and returns to its trigger on dismissal. The campus background and neutral profile placeholder remain in use, and existing pages and script-free navigation still work.

The build remains dependency-free. It generates the preview templates from shared content and route data, then loads a homepage-only JavaScript module and stylesheet. Desktop uses a circular preview beside the compact constellation. Tablet and phone layouts use an in-flow preview. Reduced-motion users get immediate transitions.

The production build and local Edge verification passed. This covered all 12 routes, all eight previews at five viewport sizes, keyboard focus, rapid switching, project reload, no-JavaScript navigation and reduced motion. The [verification record](../07-bubble-expansion/verification.md) includes eight real screenshots. Physical-device and cross-browser checks remain pending, as do physics, full localization and approved personal content.

Local preview is at `http://127.0.0.1:4195/en/`. Proposed commit message is `feat: add interactive manga bubble previews`. Step 07 remains uncommitted for owner review.
