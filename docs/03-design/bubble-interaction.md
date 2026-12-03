# Bubble interaction

Use the [editable state diagram](diagrams/bubble-state-machine.mmd). The hub has one active preview ID and at most one pending replacement. Hover, keyboard focus and dragging apply to individual collapsed triggers. Reduced motion is an independent preference.

| State | Event and expected behavior |
| --- | --- |
| Idle | Pointer entry or keyboard focus changes affordance. Click, tap, Enter or Space activates the labeled native button. |
| Hover | Highlight only. Pointer exit clears hover. Activation selects the bubble. |
| Keyboard focus | Show a strong outline. Freeze motion while the hub has keyboard focus. Tab follows document order. |
| Dragging | Optional desktop experiment only. Capture after deliberate movement from a collapsed trigger, suppress activation on release, return to its anchor and cancel cleanly. Touch scrolling and keyboard navigation remain available. |
| Selected | Store the trigger, pause hub drift, and select the preview. An expanded selection request replaces the previous one through Collapsing. |
| Expanding | Transition to the preview layout. On completion open the stable preview. Close and replacement can interrupt. Ignore stale completion events. |
| Expanded | Show heading, preview links and Close. Focus the preview heading when it is available, then allow normal Tab navigation. |
| Navigating | Follow the native detail link. A canceled navigation leaves the preview usable. Home loads the hub in Idle. |
| Collapsing | Restore the original layout. Close or Escape returns focus to the trigger. If unavailable, focus the hub heading. For replacement, skip intermediate focus restoration and open only the latest requested bubble. |
| Reduced motion | Disable continuous drift and skip expand and collapse animations. If enabled mid-transition, settle immediately into the intended state. |

Use an inline, nonmodal preview with a visible heading, native controls and expanded-state metadata on the trigger. Other controls remain reachable. Skip stale transitions using the current selection and transition identity. Desktop aims for twice the collapsed diameter only if measured available space, text and focus outlines fit. Otherwise reflow into a stable panel. Mobile uses an in-flow panel after its trigger in a static grid layout. Restore focus without unexpected scrolling, preserving native scroll and keyboard reading behavior. Keep DOM order stable independently of physics. Pause drift on pointer interaction, focus, and while a preview is open. No essential interaction requires drag.
