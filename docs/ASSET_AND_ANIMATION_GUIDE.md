# Step-by-Step Asset & Animation Guide

A simple, universal playbook for turning any **reference video clip** (or screenshot) into a working, animated asset inside **FarmFroncy** — written so anyone (beginner, designer, developer, or AI co-worker) can follow the exact same process every time.

---

## Quick Overview (The 8 Steps)

```text
1. Watch Clip  ──▶  2. Extract Frames  ──▶  3. List Art + Motion + Rules
       │
       ▼
4. Create Clean Art  ──▶  5. Cut Background  ──▶  6. Wire Component + UI
       │
       ▼
7. Animate Smoothly  ──▶  8. Build, Test & Double-Check
```

---

## Step 1 — Gather a Short Reference Clip
- Record or pick a **5 to 30 second** close-up clip showing:
  - **Idle state** (resting look, meters, buttons).
  - **Action state** (clicking it, loading, running, pumping, walking, eating).
  - **Completion state** (item pops out, meter resets, sound plays).
- Keep the clip zoomed in on the single object (like `12-06-16.mp4` for the Mill or `12-23-17.mp4` for the Well).

---

## Step 2 — Inspect Frames Carefully (Don't Guess!)
Always look closely at real video frames before coding:
- Check **video size & duration**:
  ```bash
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height,duration -of default=noprint_wrappers=1 "clip.mp4"
  ```
- Inspect at **2 FPS** for overall flow, and **6 FPS** for fast motion/bounce timing.
- For small bars or meters, crop a strip across time and inspect the real pixel colors:
  - Does the bar fill **bottom → top** or **top → bottom**?
  - What color is it when **empty**, **active**, and **full**?
  - Does the UI bar **stay still** while the building bounces?

---

## Step 3 — Write Down the 3-Part Spec
Before creating any art or editing code, write 3 short bullet groups:

| Part | What to record | Example (Wooden Well) |
|---|---|---|
| **Look (Art)** | Shape, colors, angle, props | Square log box, 4 upright posts, open top, wooden shelf + stave bucket |
| **UI (Controls)** | Meters, badges, arrows, click areas | Vertical blue segmented meter; coin + cost above meter when empty; bouncing red arrow |
| **Behavior (Rules)** | What happens on click, duration, limits | Click pays cost once → pumps `2.4s` → bar rises `0% → 100%` → settles full |

---

## Step 4 — Create Clean Original Art
Choose the right format for the object:
- **Buildings, Mills, Well, Warehouse, Truck, Plane** → **Smooth anti-aliased `256×256` RGBA PNG** (crisp, glossy, rounded painted edges — looks much cleaner than pixel-traced SVG at game size).
- **Articulated Walking Animals** → **Pure-vector SVG rig** split into **mutually exclusive layers** (head, body, legs, tail — zero duplicate pixels!) with rounded joint caps so parts never tear or show double heads.

Rules when generating or drawing raw art:
- Ask for a **solid flat pure white (`#FFFFFF`) background** with generous padding on all 4 sides.
- **No** grass patch, dirt, sky, floating UI bars, numbers, arrows, text, or watermarks baked into the image.
- Match the game's warm sunlit 2.5D three-quarter isometric style.

---

## Step 5 — Remove Background & Resize Cleanly
- Flood-fill remove the outer white background into real transparency (`alpha = 0`).
- Keep **only the single main object** (remove stray specks or shadows that shouldn't float).
- Crop tightly with ~6–10% breathing padding and export to `public/assets/<category>/<name>.png`:
  - Animals → `public/assets/animals/`
  - Factories / Mills → `public/assets/factories/`
  - Environment / Well / Props → `public/assets/environment/`
- Always visually inspect the cut-out PNG on a dark/checkered background to verify clean edges and zero leftover white halo.

---

## Step 6 — Wire Logic & UI Separately
Keep **simulation rules** and **visual UI** cleanly separated:
1. **Simulation (`src/game/engine.js`)**:
   - Add initial state fields in `createInitialGameState` (e.g., `queue: 0`, `wellRefilling: false`).
   - Guard clicks against double-charging, missing inputs, unaffordable costs, and paused/won/lost states.
   - Advance timers inside `stepGame(state, rawDt)` and clamp values so nothing goes negative or `NaN`.
2. **Visual Component (`src/components/`)**:
   - Create a small reusable sprite/rig component (or add to `Icons.jsx`).
   - Mark decorative overlays with `pointerEvents: 'none'` so clicks always hit the button reliably.
3. **Board Placement (`src/components/GameBoard.jsx`)**:
   - Keep HUD overlays (**thermometers, queue dots, price/coin badges, hammer upgrade buttons, arrows**) as **siblings OUTSIDE** the animated sprite wrapper so they stay crisp and rock-still.
   - Call `e.stopPropagation()` on nested upgrade buttons so clicking upgrade never triggers the main building.

---

## Step 7 — Animate Smoothly (Match Real Video Timing)
Use CSS `@keyframes` anchored at the **bottom center** (`transform-origin: center bottom`) so buildings plant firmly on the ground:
- **Running / Pumping motion**: Smooth sinusoidal squash-and-stretch (`scaleX`, `scaleY`) — **no jerky sideways wobble or harsh rotation**.
  - Example Mill (`0.66s` cycle): `scale(1.06, 0.89)` ↔ `scale(0.94, 1.12)`.
  - Example Well (`0.72s` cycle): `scale(1.08, 0.87)` ↔ `scale(0.95, 1.08)`.
- **Completion pop (mills)**: Short elastic bounce (`0.44s`, bottom-anchored) when a product drops.
- **Empty / attention cue (Well)**: Gentle vertical bobbing arrow (`0.75s`).
- **Hover safety**: Apply `transform: none` on `.mill-static-btn:hover` / `:active` (and animated buttons) so global hover lifts never fight the bounce animation.
- **Meter sync**: Animate progress bars smoothly (`transition: height 0.08s linear` on mills, `0.06s`–`0.12s` on the Well) and disable transition (`'none'`) on mill meters when snapping back to `0%` after completion.

---

## Step 8 — Build, Test & Double-Check
Never stop right after editing — run all 4 checks before calling an asset done:

1. **Production build**:
   ```bash
   npm run build
   ```
   Confirm **0 errors** and note the bundle output.
2. **Logic smoke test** (Node simulation script):
   - Test empty click, active click (no double-charge/overflow), upgrade mid-run, completion reset, and check for `NaN`.
3. **Visual check in-game** (`npm run dev`):
   - Confirm alignment on the scalloped meadow clearing.
   - Confirm the sprite stretches up/down cleanly **without clipping** nearby arrows, dots, or bars.
   - Confirm meters, badges, and buttons stay still while the object moves.
4. **Co-worker audit + docs update**:
   - Run a read-only review (e.g., Codex CLI `codex exec -s read-only --ephemeral`, skipping gracefully if rate-limited).
   - Mark the item complete in `ASSET_PIPELINE.md` and record any newly discovered clip rules in `docs/VIDEO_REFERENCE_SPEC.md`.

---

## Handy Checklist Template (Copy for Any New Asset)

- [ ] Reference clip inspected (2 FPS overview + 6 FPS motion check)
- [ ] Look, UI, and Behavior written down
- [ ] Original art created on solid white background (no UI/text/watermarks)
- [ ] Transparent PNG (buildings) or mutually exclusive SVG layers (animals) saved in `public/assets/`
- [ ] Edges visually checked for clean cutout & no white halo
- [ ] State & rules wired in `src/game/engine.js`
- [ ] UI overlays separated outside the animated wrapper in `src/components/GameBoard.jsx`
- [ ] Smooth bottom-anchored animation & hover-safe CSS added in `src/index.css`
- [ ] `npm run build` passed
- [ ] Node simulation test passed (edge cases + no `NaN`)
- [ ] Tested visually in `npm run dev`
- [ ] `ASSET_PIPELINE.md` updated
