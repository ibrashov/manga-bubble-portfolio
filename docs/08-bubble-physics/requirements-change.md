# Requirements change and traceability

On 2026-12-04 the owner explicitly requested that all eight bubbles, including the central Profile, move, drag and respond to collisions on supported layouts. This extends the original FR-14 motion scope and supersedes the fixed-center proposal in Step 03 for Step 08. The original requirements and ADR text are preserved.

| Trace | Step 08 status |
| --- | --- |
| FR-14, AC-06, PB-07 | Native drift, anchor return, speed limits, damping, drag and two-way collision response for all eight bodies. Profile remains centered by attraction and is fully dynamic. |
| FR-02, FR-10, FR-11, FR-12, AC-01, AC-03 and AC-06 | Preview selection, focus restoration, ordinary links and existing project detail remain available. Additional approved project pages remain pending. |
| NFR-01, NFR-02, NFR-03, NFR-04, AC-07 and AC-08 | Static grid where motion would compete with narrow targets or touch scrolling. Motion control, keyboard stability and reduced motion covered by local checks. Full accessibility and localization acceptance remain open. |
| NFR-07 and NFR-09, AC-10 | Local frame cadence is recorded separately. Lighthouse, physical devices, additional browsers and hosted acceptance remain pending. |

This stage adds implementation evidence for PB-07 and the applicable preview and responsiveness portions of PB-08. [Verification](verification.md)

## Step 08B owner correction — In-place expansion without duplication

On 2026-12-04 the owner rejected the Step 07 separate preview panel and left-column compact bubble grid:

- **Previous behavior**: Clicking a bubble kept the original small bubble visible in a rearranged left-side 3-column grid while opening a separate large preview circle on the right.
- **Approved replacement (FR-10, FR-11, FR-14, AC-06)**: Clicking any of the eight bubbles transforms that bubble in place from its actual current position (including after pointer dragging), with zero duplicate bubble copies, no 9th physics body, and continuous collision-radius growth that naturally pushes neighboring bubbles aside within scene boundaries. See [in-place-expansion.md](in-place-expansion.md).
- **Step 08C & Step 08D acceptance (`v0.5.0-interactive-physics`)**: Subsequent regression fixes restored dragging across `1280 × 720`–`1920 × 1080` viewports, eliminated intermediate collapse ghost circles, decoupled manual dragging from autonomous floating, and added pointer-validated outside-click dismissal while preserving 1-click direct switching. On 2026-12-04, the owner manually tested Step 08D and accepted Steps 08, 08B, 08C, and 08D as `v0.5.0-interactive-physics`. See [08c-regression-fixes.md](08c-regression-fixes.md) and [08d-physics-restoration.md](08d-physics-restoration.md).
