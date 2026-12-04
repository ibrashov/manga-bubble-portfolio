# Step 08 — Interactive bubble physics

Added a dependency-free native solver to the existing Home disclosure experience. All eight bubbles are dynamic circles on supported desktop layouts. Profile uses three times the mass of a category and has a stronger spring toward its original central anchor. It can be dragged, shove its neighbors and move in response to their impacts. The approved art, neutral placeholder and draft content are preserved.

Mouse and trackpad gestures drag with pointer capture, an offset-preserving spring and release inertia. Ordinary clicks still open previews. Touch-first and constrained layouts keep their static grid and normal scrolling. The desktop motion control pauses the scene, and keyboard focus, reduced motion and an open preview hold the bubbles steady.

The [architecture](physics-architecture.md), [parameters](physics-parameters.md), [decisions](design-decisions.md), [requirements trace](requirements-change.md) and [verification](verification.md) describe the implementation and evidence.

Build with `npm.cmd run build`, then serve `dist` with `python -m http.server 4210 --bind 127.0.0.1 --directory dist`. Preview at [localhost](http://127.0.0.1:4210/en/). No npm install is required.

## Step 08B — In-place animated bubble expansion refinement

Following owner feedback on the Step 07/08 preview presentation, the separate right-hand preview bubble and left-side compact grid rearrangement were removed. Selecting any of the eight bubbles (including the central Profile bubble) now expands that bubble itself from its actual current physics position, hides its collapsed duplicate, and grows its collision radius continuously so neighboring bubbles push away naturally and settle without overlap. See [in-place-expansion.md](in-place-expansion.md) and the updated [verification record](verification.md).
