# Step 09C — Homepage physics lifecycle

Codex continued from the uncommitted Step 09B redesign on `main`, based on `v0.5.1-physics-stable`. The owner accepted 8 of 9 checks, including the visual redesign, compact masthead, mouse and physical laptop touchpad dragging, movable Profile, expansion/collapse, outside dismissal and direct switching. The owner reported a homepage-entry floating failure and raised a separate concern about expansion smoothness.

## What reproduced

- **Stalled Back navigation.** On the Step 09B build, Tab to a bubble, navigate to Projects through the browser, then use Back. Edge reported `pageshow.persisted === true`. The restored page stayed suspended with `keyboard-focus`; no preview had been opened. The transient focus lock survived the page boundary.
- **Duplicate frame callbacks.** Open Projects and dismiss it with a real outside click. When collapse finished, focus restoration synchronously scheduled a physics frame. The in-progress tick scheduled another frame after returning from that focus callback. Instrumentation observed two queued controller callbacks.
- **Pause lost on ordinary navigation.** Choose Pause, go to Projects and return through the actual Home link. The Step 09B page initialized its in-memory pause flag to false and floated again.
- **Fresh-tab limitation.** Ordinary foreground direct entry, reload and header returns moved automatically in the Step 09B test environment. The exact owner-reported stall on an untouched fresh tab was not reproduced. The confirmed stale-lock failure occurred on a native back-forward cache return.

## Correction

The controller evaluates document visibility, page activity, measured spatial geometry, fine-pointer support, reduced motion, intentional pause and temporary interaction gates before running the solver. Initial mount, load, resize, visible recovery and `pageshow` all reach the same refresh and frame scheduler. Leaving the page clears the temporary keyboard state and stops the tracked frame before canceling a drag. Genuine keyboard navigation still holds a focused bubble steady while the visitor uses it.

Home loads the preview controller as a deferred module after the document has been parsed. It enhances the eight static links and mounts physics once. The immediate refresh tests for usable geometry. Load, the existing ResizeObserver, media-query changes and foreground recovery cover remeasurement without retry timers or repeated mounting. Native Back and Forward entry uses the retained controller when Edge restores the page from cache.

A reentrant completion or drag callback now enters the same guarded scheduler. The intentional pause is stored in the current tab's session where storage is available and read again on restoration. Manual drag eligibility remains separate from the autonomous pause. The solver, accepted mouse/touchpad drag code, collision invariants and static fallback routes remain the existing implementation.

The accepted visual design was preserved. Step 09C keeps translating layers promoted through expansion, collapse and switching, sizes preview text against the target diameter during the transition, and ties the existing reveal point to the geometry clock. [Animation analysis](09c-animation-analysis.md)

[Verification](09c-verification.md) · [Browser demonstration](09c-browser-demonstration.mp4) · [Exact prompt](../ai-evidence/09c-lifecycle-fix-prompt.md)
