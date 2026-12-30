# Multi-Direction Views Guide (Front / Back / Side)

This guide defines the exact standard for adding **4-direction walking & action views** (`right`, `left`, `down` front face, `up` back view) to animals in **FarmFroncy** — matching the existing **Cow** (`CowRig.jsx` + `CowFrontBack.jsx`) and **Ostrich** (`OstrichRig.jsx` + `OstrichFrontBack.jsx`) setup.

> Companion docs:
> - [ASSET_ROLES_AND_STROKES.md](./ASSET_ROLES_AND_STROKES.md) — roles, AI behaviors, layers & stroke specs
> - [ASSET_PIPELINE.md](./ASSET_PIPELINE.md) — image → cutout → vector SVG → rig workflow
> - [ASSETS_LIST.md](./ASSETS_LIST.md) — 2-column checklist

---

## 1. How 4-Direction Facing Works in Engine & Board

1. **Movement drives `dir` automatically (`src/game/engine.js`):**
   - `dir = 'right'` — moving right (`vx >= 0`, dominant horizontal velocity) → uses side rig (`scaleX(1)`)
   - `dir = 'left'` — moving left (`vx < 0`, dominant horizontal velocity) → uses side rig mirrored (`scaleX(-1)`)
   - `dir = 'down'` — walking **toward** the player (`vy > 0`, dominant vertical velocity) → renders **FRONT view** (shows BOTH eyes, nose/beak/muzzle, forehead, chest, NO horizontal flip!)
   - `dir = 'up'` — walking **away** from the player (`vy < 0`, dominant vertical velocity) → renders **BACK view** (shows rear head/ears, back/rump, swinging tail/plume, ZERO face visible, NO horizontal flip!)
2. **Board mirroring rule (`src/components/GameBoard.jsx` + `src/components/Icons.jsx`):**
   - Register every multi-direction animal id in **`MULTI_DIR_ANIMALS`** (exported from `Icons.jsx`).
   - When `MULTI_DIR_ANIMALS.has(a.type) && (dir === 'up' || dir === 'down')`, `flipX` stays `1` (never mirrors vertical views!).

---

## 2. Asset Naming & Single-Sheet Generation Rule

To conserve image quota and keep style, colors, and proportions **100% consistent** between views:
- Generate **ONE turnaround sheet** containing **front (left half)** and **back (right half)** side-by-side on a solid pure white (`#FFFFFF`) background with wide empty margin and **zero text labels or dividing lines**.
- Slice cleanly into two separate assets:
  - `public/assets/animals/<id>-front.png` → pure-vector `public/assets/animals/<id>-front.svg`
  - `public/assets/animals/<id>-back.png` → pure-vector `public/assets/animals/<id>-back.svg`
- **Matched viewBox scaling:** Wrap both front and back SVGs inside **matched square or proportional viewBoxes** matching the side rig's rendered height & ground baseline so the animal never suddenly shrinks or jumps when turning between `right`, `down`, and `up`!

---

## 3. Required Animation & Stroke Rules per View

### Side View (`left` / `right`)
- Full articulated rig (`<Name>Rig.jsx`) with mutually exclusive hoisted layers, `0` cross-layer duplicates, exact pixel-derived outer contour strokes (`OUTLINE_COLOR`), and state-gated action strokes.
- **Long-neck grazers (e.g., Ostrich):** Split the neck into **2 articulated segments** (`NECK_LOWER` + `NECK_UPPER`) so `eat` forms a natural **curved S-neck pecking dip** reaching down near the grass line (`y ≈ ground`), **NOT** a stiff horizontal stick floating mid-air!

### Front View (`down` — Walking Toward Camera)
- **Must show:** BOTH eyes, forehead/crown, nose/snout/beak, chest/neck, and alternating **left/right front feet stride** (`translateY` / slight leg swing + counter body tilt so walking feels planted and three-dimensional).
- **Must do on `eat`:** Head/beak dips downward toward the grass with subtle chew/peck bounce + grass-peck ticks.
- **Must do on `producePop`:** Happy vertical pop bounce + chain-colored sparkle ticks.
- **Strokes:** Exact species-matched pixel-derived contour stroke behind every separated layer (`LEFT_LEG`, `RIGHT_LEG`, `BODY`, `HEAD`/`NECK`).

### Back View (`up` — Walking Away From Camera)
- **Must show:** Rear head/ears/crown (zero face!), fluffy/smooth back & rump, **prominent wagging tail or plume** anchored tightly inside the rump (with widened hidden rump backing so swinging never opens a green slit!), and alternating **left/right rear legs walking away**.
- **Must do on `eat`:** Head drops low forward behind the shoulders while the tail/rump balances upward slightly.
- **Strokes:** Exact pixel-derived contour stroke behind every layer (`TAIL`/`PLUME`, `LEFT_LEG`, `RIGHT_LEG`, `BODY`, `HEAD`/`NECK`).

---

## 4. Current Multi-Direction Coverage Status (Animals List — 6 / 6 Complete 🎉)

| Animal | Side (`left` / `right`) | Front (`down`) | Back (`up`) | Registered in `MULTI_DIR_ANIMALS` |
| --- | :---: | :---: | :---: | :---: |
| **Cow** | ✅ `CowRig.jsx` | ✅ `cow-front.svg` | ✅ `cow-back.svg` | ✅ |
| **Ostrich** | ✅ `OstrichRig.jsx` *(8-layer 2-seg S-neck peck)* | ✅ `ostrich-front.svg` | ✅ `ostrich-back.svg` | ✅ |
| **Pig** | ✅ `PigRig.jsx` | ✅ `pig-front.svg` | ✅ `pig-back.svg` | ✅ |
| **Chicken** | ✅ `ChickenRig.jsx` | ✅ `chicken-front.svg` *(Claude pure-vector)* | ✅ `chicken-back.svg` *(Claude pure-vector)* | ✅ |
| **Cat** | ✅ `CatRig.jsx` | ✅ `cat-front.svg` *(Claude pure-vector)* | ✅ `cat-back.svg` *(Claude pure-vector)* | ✅ |
| **Dog** | ✅ `DogRig.jsx` | ✅ `dog-front.svg` *(Claude pure-vector)* | ✅ `dog-back.svg` *(Claude pure-vector)* | ✅ |

---

## 5. Step-by-Step Checklist When Adding Front & Back Views

1. Generate paired **front + back turnaround sheet** on pure `#FFFFFF` (same palette/proportions as side sprite).
2. Slice left/right halves cleanly → remove background (border BFS + enclosed leg-gap seed + edge decontamination) → export `*-front.png` & `*-back.png`.
3. Trace pure-vector SVGs (`ostrich-front.svg`, `ostrich-back.svg` — zero embedded raster, 40–48 colors).
4. Build `src/components/<Name>FrontBack.jsx`:
   - Split legs, body, tail/plume, and neck/head into mutually exclusive hoisted layers (`0` duplicates).
   - Compute exact 4-neighbor outer `#ink` contour strokes for every layer.
   - Add hidden joint/rump/neck backing ellipses behind swinging pieces.
   - Animate **leg walk cycle**, **body sway/bob**, **tail wag/bounce**, **head/neck graze dip**, and **idle breathe**.
   - Match the side rig's ground line (`cy`) and height scale.
5. Wire into `<Name>Rig.jsx` (`if (dir === 'down') return ...; if (dir === 'up') return ...;`) and add `'<id>'` to **`MULTI_DIR_ANIMALS`** in `src/components/Icons.jsx`.
6. Render a **4-direction contact sheet** (`RIGHT`, `LEFT`, `FRONT WALK A/B`, `BACK WALK A/B`, `SIDE PECK`, `FRONT PECK`) over `#5ea832` grass and visually inspect EVERY seam, outline, ground shadow, and size match!
7. Run `npm run build`, Node integrity check (`0` duplicates, `0` raster), and Codex CLI read-only audit.
