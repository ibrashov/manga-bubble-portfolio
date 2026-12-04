# Step 08D — Restore Live Physics and Add Outside-Click Dismissal

## 1. Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Development agent: Antigravity.

Previous stages: Step 07, Step 08, Step 08B, Step 08C.

## 2. Latest owner feedback

Confirmed working after Step 08C:
- Collapse ghost bubble fixed.
- In-place expansion works.
- Direct switching works.

Remaining problems reported in owner's browser:
1. Autonomous floating movement does not work (bubbles remain static).
2. Holding and dragging bubbles does not work (only clicking to expand works).
3. New feature requested: clicking empty space outside the expanded bubble should close it, while clicking another bubble must continue to switch directly in one click.

## 3. Required outcome

Diagnose environment/eligibility/server/cache issues, separate dragging eligibility from autonomous animation, restore live autonomous floating and dragging on all eight bubbles, implement outside-click dismissal without breaking direct switching or dragging, verify across realistic desktop viewports and 60+ stress cycles, record screenshots and a 16-point demonstration video, and stop for owner acceptance testing.
