# Asset Roles, Behaviors & Strokes Pipeline Guide

This document defines **what each game asset does (its work/role)**, **what functionalities & animations it must have**, and **what exact SVG layers, contour strokes, and action strokes suit it** — so every existing and upcoming asset in **FarmFroncy** feels alive, unmistakable, and consistent.

> Companion docs:
> - [MULTI_DIR_VIEWS_GUIDE.md](./MULTI_DIR_VIEWS_GUIDE.md) — front (`down`), back (`up`), and side (`left`/`right`) 4-direction view standard, matching & animation checklist
> - [ASSET_PIPELINE.md](./ASSET_PIPELINE.md) — step-by-step image → cutout → vector SVG → rig workflow
> - [ASSETS_LIST.md](./ASSETS_LIST.md) — 2-column asset checklist (`Asset & Description | Status`)
> - [ASSET_CHECKLIST.md](./ASSET_CHECKLIST.md) — category progress counts

---

## 1. Core Principles (Apply to Every Asset)

1. **Pure-Vector Rigging (Zero Raster in Animated Animals):**
   - Animals use strictly mutually exclusive hoisted `<g>` layers (`0` cross-layer duplicate pixels) traced from `public/assets/animals/<id>.svg`.
   - Zero `<image>`, zero `data:image`, zero base64 strings inside animal SVGs/rigs.
2. **Exact Pixel-Derived Outer Contour Strokes:**
   - Never hand-guess Bézier outlines around pixel art. Compute 1px 4-neighbor outer contours directly from each layer's pixel map, rendered **behind** the colored `<g>` layer using a species-matched warm dark ink (e.g., `#5c4632` Chicken, `#6b3b36` Pig, `#4a2a18` Cow, `#4d2612` Cat, `#462614` Dog).
3. **Seamless Pivot Caps (Zero Slits During Motion):**
   - Place tiny color-matched ellipses tucked strictly **inside** the torso/rump/shoulder/ear joint behind the rotating piece so bending, walking, pecking, kicking, or barking never exposes a green background slit.
4. **Action Strokes Only When Active:**
   - Extra motion strokes (bark sound waves, kick swish rays, wag arcs, furrowed brows, skid ticks, smoke puffs, wheel spin glints) **only appear during their active state** — idle stays clean and faithful to the character art.
5. **4-Direction Views (Front / Back / Side):**
   - For multi-direction animals (`MULTI_DIR_ANIMALS`: **all 6 animals — Cow, Ostrich, Pig, Chicken, Cat, Dog!**), `up` renders a dedicated **back view** (zero face, swinging tail/plume), `down` renders a dedicated **front view** (both eyes, snout/beak, chest, alternating feet), and `left`/`right` use the articulated side rig — matched in height & ground baseline per [MULTI_DIR_VIEWS_GUIDE.md](./MULTI_DIR_VIEWS_GUIDE.md).
6. **Priority Care Order:**
   - **Priority 1 (Highest care — articulated pure-vector rigs):** Animals
   - **Priority 2 (Highest care — crisp readable silhouettes):** Raw Products, Processed Foods & Goods, Imported Supplies
   - **Priority 3 (Solid clean care — themed stalls + active animations):** Factories / Mills
   - **Priority 4 (Clean & efficient):** Bears, Caged Bears (reuse bear art + iron bars), Shop Icons, UI Badges

---

## 2. Animals — Role, Functionalities & Stroke Spec

| Animal | Role / Work | Required Functionalities & States | Required Articulated Layers | Required Strokes & Action Cues |
| --- | --- | --- | --- | --- |
| **Chicken / Hen** ✅ | Producer — eats grass, lays **Eggs** | `idle` (breathe + tail sway), `walk` / `run` (smooth steering + speed-locked stride), `eat` (head-down peck + grass crumbs), `producePop` (bounce when laying egg), `stun` | `LEFT_LEG`, `RIGHT_LEG`, `TAIL`, `HEAD`, `BODY` (5 layers) | 5 exact `#5c4632` contour outlines; counter-phase head-bob; `hen-tail-idle` / `hen-tail-eat`; tucked neck & rump joint caps |
| **Pig** ✅ | Producer — eats grass, drops **Meat** | **4-dir views** (`left`/`right`, `down` front face, `up` back with curly tail), `idle`, `walk` / `run` (diagonal quadruped trot), `eat` (gentle whole-body dip + graze), `producePop`, `stun` | Side: 7 layers (`PigRig.jsx`). Vertical: `PigFrontBack.jsx` (`pig-front.svg`, `pig-back.svg`) | 7 exact `#6b3b36` contour outlines; rounded shoulder seam caps; `pig-tail-idle` / `pig-tail-eat`; tucked curly tail cap; front/back alternating hooves |
| **Cow** ✅ | Producer — eats grass, produces **Milk** | 4-direction views (`left`, `right`, `down` front face, `up` back with swinging tail), `idle`, `walk` / `run` (diagonal gait), `eat`, `producePop`, `stun` | Side: 7 layers (`CowRig.jsx`). Vertical: `cow-front` & `cow-back` (`CowFrontBack.jsx`) | Exact `#4a2a18` contour outlines; wide rump/udder backing behind swinging tail on back view; `cow-tail-idle` / `cow-tail-eat` / `cow-back-tail-*` / `cow-front-eat` |
| **Cat** ✅ | Helper — automatically collects items by **kicking products to the Store** | `idle`, `walk` / `run` (low feline trot), `kick` (soccer-style arc kick to `WAREHOUSE_TARGET` with parabolic flight + spin + `sfx.kick()` + warehouse-full bounce-back), `stun` | `HIND_BACK`, `FRONT_BACK`, `TAIL`, `BODY`, `HIND_FRONT`, `FRONT_FRONT`, `HEAD` (7 layers) | 7 exact `#4d2612` contour outlines; clean muzzle whiskers; `cat-tail-idle`; `kickPhase`-driven golden-white swish rays & leg snap; hidden neck bridge |
| **Dog** ✅ | Guard — chases and **barks at roaming Bears** to help cage them (`barkAnimTimer = 0.36s`, `barkPhase` 0→1) | `idle` (breathe + continuous tail wag), `walk` / `run` (energetic diagonal trot + ear bounce), `bark` (crouch-to-lunge stance, snapping jaw, tongue/fangs, furrowed brow, ear flap, collar/chest puff, rapid tail wag), `stun` | **10 layers:** `TAIL`, `HIND_BACK`, `FRONT_BACK`, `BODY` (red collar + gold tag locked here!), `HIND_FRONT`, `FRONT_FRONT`, `EAR_BACK`, `EAR_FRONT`, `JAW`, `HEAD_MAIN` | Exact `#462614` contours on **all 10 layers**; **mouth strokes** (hinged jaw, maroon cavity, pink tongue, upper/lower white fangs, 2 expanding concentric bark wave arcs + burst ticks); **ear strokes** (independent perk/flap + comic ear-flap ticks); **neck strokes** (forward lunge thrust + hidden neck bridge behind unobstructed red collar + subtle shoulder brace curve); **leg strokes** (braced lunge + knee contour ticks + ground skid ticks); **tail strokes** (rapid alert wag locked tight to rump + wag motion arcs); **brow/chest strokes** (furrowed guard brow + chest heave) |
| **Ostrich** ✅ | Producer — eats grass, drops **Feathers** | **4-dir views** (`left`/`right`, `down` front, `up` back with plume), `idle`, `walk` / `run` (bouncy long-stride bipedal run + dust ticks), `eat` (**natural 2-segment curved S-neck pecking dip reaching grass!** + peck ticks), `producePop` (plume & wing ruffle + cyan feather sparkles), `stun` | Side **8 layers:** `TAIL_PLUME`, `FAR_LEG`, `NEAR_LEG`, `WING_FLUFF`, `BODY`, `NECK_LOWER`, `NECK_UPPER`, `HEAD`. Vertical: `OstrichFrontBack.jsx` (`ostrich-front.svg`, `ostrich-back.svg`) | Exact `#262122` pixel-derived contours on all layers; hidden hip/neck/elbow joint caps; 2-segment S-neck curve reaching ground; front/back leg stride & plume sway; sprint dust & cyan feather-pop ticks |

---

## 3. Predators (Bears) — Role, Functionalities & Stroke Spec

| Asset | Role / Work | Required Functionalities & States | Layers & Strokes |
| --- | --- | --- | --- |
| **Panda, Grizzly, Black Bear, White Bear** ⬜ | Threat — enters the meadow, scatters/knocks out animals unless caged by player clicks & **Dog barks** | `roaming` (heavy stomping walk), `hit` / `barked` (recoil shake + cage bar progress), `caged` (reuses bear sprite inside **dark iron cage overlay** until sold via Truck/Warehouse), `escaped` / `sold` | Bold dark ink contour matching fur tone (cool charcoal for Polar/Panda, deep espresso for Grizzly/Black); heavy stomping leg motion; angry brow/open-mouth roar ticks when landing; hit-flash ring; **Caged Bears** reuse each bear sprite + crisp steel-gray iron cage bars (`stroke` outline + lock emblem + bounce squash) |

---

## 4. Factories / Mills — Role, Functionalities & Stroke Spec

Each mill converts one input (raw product or processed item + optional Plane import) into a higher-value sellable good.

- **Egg Chain (✅ 3/3):**
  - **Powder Plant** (`#8e44ad` purple roof) — `Egg → Egg Powder`
  - **Bakery** (`#e67e22` warm orange) — `Egg Powder + Flour → Cupcake`
  - **Confectionery** (`#ec407a` bright pink) — `Cupcake + Spices → Cake`
- **Meat Chain (✅ 3/3):**
  - **Meat Cutter** (`#ef5350` butcher red) — `Meat → Bacon`
  - **Smokehouse** (`#8d6e63` smoky wood brown) — `Bacon → Smoked Bacon`
  - **Packing Plant** (`#ab47bc` violet purple) — `Smoked Bacon + Package → Packed Meat`
- **Milk Chain (✅ 2/2):**
  - **Separator** (`#42a5f5` sky blue) — `Milk → Butter`
  - **Cheese Mill** (`#fbc02d` cheddar gold) — `Butter → Cheese`
- **Feather Chain (⬜ 0/3):**
  - **Fan Factory** (`#26a69a` teal) — `Feather → Fan`
  - **Hat Studio** (`#5c6bc0` indigo) — `Fan + Plain Hat → Feathered Hat`
  - **Atelier** (`#ec407a` magenta boutique) — `Feathered Hat + Cloth → Costume`

**Standard Factory Functionalities & Strokes (all 11):**
- Open-front stall layout with **color-coded roof** & **gable product sign** showing its output icon clearly.
- **Behind-wheel / mechanism animation ONLY while `processing`** (idle = completely still!).
- Active state: `factoryChug` subtle squash-and-stretch, glowing oven/press highlight, staggered rising `smokePuff` chimney particles, vertical side thermometer progress bar.
- Completion: `factoryPop` bounce + product item pops onto the meadow.

---

## 5. Products, Imports & Infrastructure — Role & Visual Spec

| Category | Role / Work | Functionalities & Visual Standards |
| --- | --- | --- |
| **Raw Products (4)** ⬜ (`Egg`, `Meat`, `Milk`, `Feather`) | Dropped on meadow by animals; picked up by player taps or **Cat kicks**; fed into mills or sold | **Priority #2 — Highest clarity!** Crisp high-contrast silhouette, bold dark outline, bright glossy highlight, unmistakable at `34px` mobile tap size (`52×52` hitbox + `46px` tap forgiveness) |
| **Processed Goods (11)** ⬜ (`Egg Powder` → `Costume`) | Produced by factories; used in goals, chains, or sold via Truck for big cash | Clear color-coding matching their factory chain; distinct shape from raw items even at `20px` in `Ship products` and `Chains` icon equations |
| **Imported Goods (5)** ⬜ (`Flour`, `Spices`, `Package`, `Plain Hat`, `Cloth`) | Ordered from **Cargo Plane**; required to craft Tier-2/Tier-3 goods | Warm shipping/craft silhouettes, unmistakable box/sack/jar/hat/bolt icons with crisp outlines |
| **Well** ✅ | Refills meadow water so player can plant lush grass patches | `0.72s` smooth up/down pump animation while refilling; still blue segmented meter; empty coin badge + bouncing red downward arrow |
| **Warehouse / Store** ✅ | Stores collected products & caged bears; shows capacity | Open-front shed stacking real collected item crates inside + segmented slot bar underneath |
| **Market Truck** ✅ | Ships products & animals for Cash (`Ship products` parchment modal with `Load Best`) | Facing flip on depart/return + driving bounce + cargo crates visible |
| **Cargo Plane** ✅ | Delivers imported crafting supplies | Facing flip west/east + propeller shimmer while flying |
| **UI Badges & Shop Icons (9)** ⬜ | Upgrades, level goals, Gold/Silver/Bronze medals, star badges | Clean, compact, high-contrast vector badges readable at small HUD sizes |

---

## 6. Per-Asset Execution Checklist (Copy for Every New Asset)

1. **Confirm role & target spec** from Sections 2–5 above (layers, states, strokes).
2. **Generate clean artwork** (`image-generator`) — single subject, clean studio background, facing **right** (`scaleX(1)`), matching farm illustration style.
3. **Cutout & background removal** (`python3` stdlib script — via Codex CLI `workspace-write` when helpful) → inspect over green/dirt backdrop.
4. **Trace pure-vector SVG** (for animals: `128×128` premultiplied alpha + weighted k-means 42–48 colors, zero raster) → save to `public/assets/<category>/<id>.svg`.
5. **Split into mutually exclusive hoisted layers + exact pixel-derived contours** in `src/components/<Name>Rig.jsx`:
   - Verify **zero cross-layer duplicates** and **100% pixel conservation**.
   - Add hidden joint caps & state-gated action strokes (mouth/ears/neck/legs/tail/wings as appropriate).
6. **Wire into game:** `Icons.jsx` (`ANIMAL_RIGS` / `FACTORY_RIGS`), `GameBoard.jsx` (forward any phase prop like `barkPhase`/`kickPhase`), `engine.js` (timer/state if new), `index.css` (idle CSS animations).
7. **Visual multi-pose contact sheet check** (`rsvg-convert` + `read_file` on real React SSR output across `IDLE`, `WALK`, `RUN`, and every **active action state** + zoomed head/seam check!). Fix any collar, ear, mouth, tail, or leg seam before reporting done.
8. **Verify & report:** `npm run build`, Node integrity check, Codex CLI (`gpt-6-luna`) read-only audit, update [ASSETS_LIST.md](./ASSETS_LIST.md), [ASSET_CHECKLIST.md](./ASSET_CHECKLIST.md), [ASSET_PIPELINE.md](./ASSET_PIPELINE.md), delete temp files, and **wait for user OK** before starting the next asset.
