# Step 08C — Critical Dragging and Ghost Bubble Regression Fixes

## Owner-reported defects

After manual testing of Step 08B, the owner reported two critical regressions while confirming that the in-place bubble expansion design itself matched expectations:

1. **Defect 01 — Dragging no longer works**: Holding and moving bubbles with the mouse failed on the owner's desktop browser; clicking still opened previews, but dragging was lost.
2. **Defect 02 — Ghost bubble after closing**: Closing an expanded bubble temporarily displayed a second empty pink circle underneath the restored bubble (e.g., underneath Contact, extending below the scene and overlapping the footer, as shown in [08c-00-owner-reported-ghost-bubble.jpg](screenshots/08c/08c-00-owner-reported-ghost-bubble.jpg)).

## Confirmed root causes

### 1. Dragging regression (`desktopMotion` media-query mismatch)

- In `src/styles/site.css`, the desktop spatial composition activates at `@media (min-width: 62.01rem)` (`992px`) with no minimum-height cutoff.
- However, `src/interaction/bubble-physics.mjs` gated `desktopMotion` (which enables `layout.dataset.motion = 'running'` and `bindBubbleDrag` `canDrag()`) on `(min-width: 68rem) and (min-height: 42rem) and (any-pointer: fine)` (`1088px × 672px`).
- On standard laptop viewports such as `1280 × 720` (including `1920 × 1080` displays at `150%` Windows DPI scaling, where Edge's viewport measures `~1258 × 630` CSS px after browser chrome) or `1366 × 768` or narrower desktop windows (`993–1087px`), `tall42` (`min-height: 42rem`) evaluated to `false`, forcing `layout.dataset.motion = 'static'` and disabling all pointer dragging while clicks still opened previews.
- Additionally, when closing a bubble via pointer click on `.preview-close` after the `420 ms` collapse animation, `finishClose()` restored `.focus()` to the trigger button after the `350 ms` `lastPointerDownTime` window had elapsed, risking misclassifying pointer-close focus restoration as keyboard focus and pausing motion/dragging.

### 2. Ghost bubble during collapse (dual visible children inside `<li>`)

- In Step 08B `src/interaction/bubble-preview.mjs`, `close()` immediately set `trigger.hidden = false` on the collapsed `<button class="bubble">` **while** `#bubble-preview` (`<section class="bubble-preview">`) remained mounted inside the same `<li>` with `panel.hidden = false` for the `420 ms` collapse animation.
- Because `<button class="bubble">` (`width: 100%; aspect-ratio: 1`) and `<section class="bubble-preview">` (`width: 100%; height: 100%; border-radius: 50%`) were both visible block-flow children inside `<li>`, `button` occupied the top `100%` of `<li>` and pushed `#bubble-preview` directly below it in normal flow—extending outside `<li>` and over `.site-footer` (measured `261.85 px` below `footerTop` for Contact at `1440 × 900`).
- With `.preview-content` faded to `opacity: 0` during `data-phase="closing"`, that displaced `#bubble-preview` rendered as an empty pink circle with halftone shading and glossy highlight.

## Why previous Step 08B tests missed both defects

1. `tests/browser-08b.test.mjs` only tested dragging at `1440 × 900` (`innerHeight = 900 >= 672px`), never at `1280 × 720` or `1366 × 768` where `innerHeight < 42rem`.
2. `tests/browser-08b.test.mjs` only checked `panel.hidden === true` **after** waiting `520 ms` for the collapse animation to finish, never inspecting intermediate collapse frames (`35–420 ms`) or checking whether both `button.bubble` and `.bubble-preview` were simultaneously visible inside `<li>` or overlapping `.site-footer`.

## Exact implementation changes

1. **`src/interaction/bubble-physics.mjs`**:
   - Aligned `desktopMotion` with `site.css`'s desktop breakpoint: `matchMedia('(min-width: 62.01rem) and (min-height: 30rem) and (any-pointer: fine)')`, restoring dragging and motion across `1280 × 720`, `1366 × 768`, `1080p @ 150%`, `1440 × 900`, and `1920 × 1080`.
   - Passed `viaKeyboard` metadata through `collapseBubble()` and `onTransitionComplete`, and tracked `pointerRestoredTarget` in `focusin`/`focusout` so pointer-initiated close focus restoration never triggers `keyboardFocus` pause.
2. **`src/interaction/bubble-preview.mjs`**:
   - Updated `close()` to keep `trigger.hidden = true` throughout the spatial collapse animation so `<li>` contains **only one visible circular surface** (`#bubble-preview`) while shrinking from expanded radius back to `baseRadius`.
   - Updated `finishClose()` to atomically hide `#bubble-preview`, move it back to `layout` root (only if `panel.parentElement === li` so interrupted switches cannot clobber a newly opened bubble), and restore `trigger.hidden = false` with its icon and label at the exact collapsed size.
