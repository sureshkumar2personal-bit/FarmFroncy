# Asset Pipeline — From Image to Animated Vector SVG

This document records the exact, repeatable workflow used for `Chicken` so **every future asset** (animals, predators, mills/factories, food items, vehicles, and props) is converted with consistent quality, clean transparency, true vector SVG output, and lively animation.

> Companion list of all assets, themes, and colors: [ASSETS_LIST.md](./ASSETS_LIST.md)

---

## Standard 8-Step Workflow

### Step 1 — Collect & Check Source Image
- Save/receive the source image (JPG/PNG).
- Check **rights & cleanliness**: no stock watermarks.
- Check **facing direction**: game entities use `scaleX(facing)` where `1 = right`. Flip horizontal (`hflip`) **before** exporting if the subject faces left (e.g., done for `pig.png`).
- Identify background type:
  - **Pure white studio** (e.g., hen) → use border flood-fill with luminance + warmth (`R - B`) check so white feathers/fur aren't erased.
  - **Gradient gray studio** (e.g., pig) → fit a smooth wall/floor brightness model from borders and separate subject by chroma (`R - G`, saturation) + distance.

### Step 2 — Precision Background Removal
- Decode image to raw RGB via `ffmpeg`.
- Run border-seeded BFS flood-fill (plus seed any enclosed loops/gaps like **between legs**, **under belly**, and **curly tail loops**).
- Keep **only the largest connected foreground component** to eliminate floating 1–2 px dust speckles.
- Apply **soft anti-aliased edge feathering** and **color decontamination** against the local background color so zero white/gray halo remains.
- Crop tight bounding box with square padding, ground feet near the bottom edge, and export `256×256` RGBA PNG to:
  - `public/assets/<category>/<id>.png`

### Step 3 — Visual Inspection Over Farm Backdrop
- Composite the transparent cutout onto a **split green grass / brown dirt checkerboard** preview.
- Visually verify with `read_file`:
  - No holes punched through white fur/feathers
  - No trapped white/gray shadows between legs, toes, ears, or tail loops
  - No floating speckles or clipped tips (beak, comb, ears, hooves, tail)

### Step 4 — Pixel-to-SVG Pure-Vector Tracing
- Downsample from `256×256` → **`128×128`** using **true premultiplied alpha `2×2` averaging** (prevents white halo bleeding from transparent pixels).
- Cluster colors using **weighted k-means** (42–48 colors):
  - Extra weight on **high-saturation accents** (red comb/wattle, yellow beak/legs, bright roofs) and **dark features** (eye pupils, shadows, outlines) so small important details stay sharp.
- Merge contiguous horizontal runs of each color into exact SVG `<path d="M{x} {y}h{w}v1h-{w}z" />` elements with `shape-rendering="crispEdges"` and a single seamless silhouette base layer.
- Trim tight `viewBox` and save to:
  - `public/assets/<category>/<id>.svg`
- **Rule:** Zero embedded `<image>`, zero `data:image`, zero base64 strings — 100% pure vector geometry.

### Step 5 — Rig Into Mutually Exclusive `<g>` Layers
For animated assets, split the exact SVG pixels into **independent, non-overlapping `<g>` layers** inside `src/components/<Name>Rig.jsx`:

- **Animals (e.g., `ChickenRig.jsx`):**
  - `LEFT_LEG` (pivoted at hip)
  - `RIGHT_LEG` (pivoted at hip, swings 180° opposite)
  - `TAIL` (pivoted at rump base)
  - `HEAD` (pivoted at neck base — dips for pecking/eating, bobs while walking)
  - `BODY` (**MUST strictly exclude** pixels in `HEAD`, `TAIL`, `LEFT_LEG`, and `RIGHT_LEG` to prevent duplicate heads/tails during animation!)
  - Add tiny rounded **joint-cap ellipses** matching the base color underneath pivots (neck/tail base) so bending never exposes a seam gap.
- **Mills / Factories (recommended split):**
  - `BASE_WALLS` (stationary foundation/walls)
  - `ROOF` (color-coded roof — squashes/bounces slightly while chugging)
  - `CHIMNEY` (anchor point for staggered rising smoke puffs)
  - `WINDOW_GLOW` (warm flickering amber light while `processing`)
  - `WHEEL_OR_GEAR` (rotates while `processing`)
  - `OUTPUT_CHUTE` (pulses when dropping finished items)
- **Performance rule:** Hoist static JSX `<path>` groups to **module-level constants** outside the React component so React doesn't rebuild hundreds of SVG nodes every frame.

### Step 6 — Hook Up State-Driven Animations
Connect rigged components to `src/game/engine.js` state & `src/index.css`:
- **Animals:** `idle` (gentle breathe), `walk` (alternating leg stride + body bounce + head bob + tail wag), `run` (faster/deeper stride + trailing dust puffs), `eat` (whole-body gentle dip + head peck + grass crumbs), `producePop` (celebratory pop bounce), `stun` (dimmed/paused).
- **Mills:** `factoryChug` (squash-and-stretch shake while running), `factoryPop` (bounce on completion), staggered `smokePuff` particles, vertical side progress meter.
- **Shadows:** Grounded contact shadow ellipse under every entity that shrinks/softens as it lifts.
- **Pause safety:** `.stage-paused * { animation-play-state: paused !important; }` freezes all animations cleanly when paused.

### Step 7 — Visual Pose Verification & Code Audit
- Render a **multi-pose contact sheet** (`IDLE`, `WALKING`, `PECKING`/`EATING`, or `OFF`/`RUNNING`/`DONE` for mills) with `rsvg-convert` and inspect visually with `read_file`:
  - Confirm **single head, single tail, clean legs**
  - Confirm **no hip/neck gaps** and **feet stay grounded near shadow**
- Optional co-worker check via Codex CLI (`codex exec -s read-only`) confirming valid XML/SVG, zero embedded raster, path/color counts, and clean imports.

### Step 8 — Wire Into App, Build & Check Off
- Update `src/components/Icons.jsx` (and `src/components/GameBoard.jsx` if adding new rig props).
- Run `npm run build` and verify asset files are copied cleanly into `dist/assets/`.
- Check off the asset in the tracker below.

---

## Asset Pipeline Progress Tracker

### Animals
- [x] **Chicken / Hen** — Cutout (`chicken.png`) → Vector SVG (`chicken.svg`) → Rigged Single-Body (`ChickenRig.jsx`: walk/run/eat/idle/pop)
- [x] **Pig** — Cutout (`pig.png`, flipped right) → Vector SVG (`pig.svg`) → Rigged Single-Body (`PigRig.jsx`: quadruped trot/run/eat/idle/pop)
- [x] **Cow** — Original sprite (`cow.png`) → Vector SVG (`cow.svg`) → Rigged Single-Body (`CowRig.jsx`: diagonal walk/run/graze/swish/pop)
- [ ] **Ostrich**
- [ ] **Cat**
- [ ] **Dog**

### Predators (Bears)
- [ ] **Panda**
- [ ] **Grizzly**
- [ ] **Black Bear**
- [ ] **White Bear**

### Mills / Factories (11)
- [x] **Egg Chain:** [x] Powder Plant (purple-roof open-front stall `powder-plant.png` → `PowderPlantRig.jsx` with Egg Powder hanging sign, spinning grinder shimmer & thermometer bar), [x] Bakery (warm orange `#e67e22` brick-oven stall `bakery.png` → `BakeryRig.jsx` with Cupcake gable sign, glowing brick oven & chimney smoke), [x] Confectionery (bright pink `#ec407a` cake boutique `confectionery.png` → `ConfectioneryRig.jsx` with Cake gable sign, striped awnings, glowing pastry oven & chimney smoke)
- [ ] **Meat Chain:** Meat Cutter, Smokehouse, Packing Plant
- [ ] **Milk Chain:** Separator, Cheese Mill
- [ ] **Feather Chain:** Fan Factory, Hat Studio, Atelier

### Infrastructure & Vehicles
- [x] **Well** — Rustic square wooden log well (`public/assets/environment/well.png` matching `12-23-17.mp4`, animated `0.72s` up/down pump while refilling, still blue segmented meter, empty coin badge & bouncing red arrow)
- [x] **Grass Meadow & Tufts** — Scalloped clearing (`public/assets/environment/meadow-bg.jpg`) + painted spiky grass tufts (`public/assets/environment/grass-tuft.png`) with daisies on lush cells matching `12-31-24.mp4`
- [x] **Warehouse / Store** — Open-front rustic log-roof shed (`public/assets/environment/warehouse.png`, transparent side slats, dynamically stacks stored item crates inside + segmented slot bar underneath matching `12-31-24.mp4`)
- [x] **Market Truck** — Bright red delivery truck with yellow cargo banner (`public/assets/environment/truck.png`, facing flip on trip & driving bounce)
- [x] **Cargo Plane** — Bright blue fuselage, red tail fin, golden-yellow wings (`public/assets/environment/plane.png`, facing flip west/east & propeller shimmer while flying)

### Goods, Imports & Badges
- [ ] Raw Products (Egg, Meat, Milk, Feather)
- [ ] Processed Foods & Goods (11 items)
- [ ] Imported Goods (Flour, Spices, Package, Plain Hat, Cloth)
- [ ] Caged Bears (4 items)
- [ ] UI Badges (Star, Gold/Silver/Bronze Medals)

---

## Reference Mills & Shops Observed in User Screencasts

From the two *Farm Frenzy 2* reference clips (`2026-12-29`):

1. **Clip 1 — `Screencast From 2026-12-29 10-09-05.mp4` (Meat Chain Focus)**
   - **Meat Cutter** (right-top): red tiled roof, wooden slats, side hopper/silo, vertical green progress bar.
   - **Smokehouse** (right-mid): bright green shingle roof, glowing firebox front, vertical progress bar, upgrade pill (`6000`).
   - **Packing Plant** (right-bottom): red-and-yellow striped roof, open table/trays workbench, upgrade pill (`8000`).
   - **Well** (top-left): timber post roof over stone rim.
   - **Cargo Plane** (top-right): flying across the sky above the `200` button.

2. **Clip 2 — `Screencast From 2026-12-29 10-24-04.mp4` (Egg Chain & Walking Hens)**
   - **Powder Plant** (left-top): purple-and-yellow striped awning roof, churning side hopper.
   - **Bakery** (left-bottom): warm brown/cream shingled roof, chimney, oven window.
   - **Right-side Meat Mill**: bright orange/red roof, wooden barn walls.
   - **Well** (top-center): stone well with blue water beside wooden planks.
   - **Warehouse** (bottom-center): wooden shed/stall holding crates & eggs.
   - **Cargo Plane** (bottom-right): yellow-and-green biplane parked near the grass strip.
