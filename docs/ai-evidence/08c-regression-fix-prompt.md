# Step 08C — Critical Dragging and Ghost Bubble Regression Fix

## 1. Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Development agent: Antigravity.

Previous stages:

- Step 07: Interactive bubble previews.
- Step 08: Native physics, dragging, collisions, inertia and movable Profile Bubble.
- Step 08B: In-place animated bubble expansion with dynamic collision geometry.

The owner has manually tested Step 08B and confirmed that the new in-place expansion behavior matches the intended design.

However, two critical regressions have been discovered.

Do not redesign the website. Fix these regressions while preserving the successful in-place expansion implementation.

## 2. Owner-reported defects

1. **Defect 01 — Dragging no longer works**: Holding and moving bubbles with the mouse failed; clicking bubbles opened previews, but dragging functionality was lost.
2. **Defect 02 — Ghost bubble after closing**: Closing an expanded bubble temporarily showed an empty pink circle underneath Contact extending outside the physics scene and covering part of the footer (`media_1796404528708_bac94be5.jpg`).

## 3. Required outcome

Restore dragging for all eight bubbles (including central Profile) on supported desktop layouts, eliminate the collapse ghost bubble across all intermediate animation frames, keep all visible bubbles inside scene bounds, verify in both automated regression tests (including 50+ mixed cycles) and a visible non-headless browser, record screenshots and video evidence, and stop for owner review.
