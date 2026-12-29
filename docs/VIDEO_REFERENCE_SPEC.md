# Video Reference Specification — `Screencast From 2026-12-29 11-43-03.mp4`

**Source clip**: `/home/suresh/Videos/Screencasts/Screencast From 2026-12-29 11-43-03.mp4` (`1142×946`, 30 fps, `11m 39s`, 116 MB)  
**Playthrough**: *Farm Frenzy 2 — Full No Commentary Playthrough* (Duvale Plays)  
**Reference timestamps inspected**: 35-frame full contact scan (`0s–680s`) + full-res hero frames (`020s`, `320s`, `380s`, `420s`, `560s`).

---

## 1. Visual Environment & Layout Blueprint

### Stage Composition
- **Top horizon strip (~14% height)**: Sunny blue sky (`#4FB6F2` → `#A8E0FF`), fluffy white clouds, distant green hills/tree line, tiny farmhouses on the far right, pale city skyline at top-right.
- **Lush green grass frame**: Rich painted grass blades surrounding an organic **scalloped sandy-tan dirt meadow** (`#D4AA72` center, `#B4824E` rim).
- **Scalloped cove layout**:
  - **1 top-center oval cove**: Well (`(500, 62)` in our `1000×600` stage)
  - **3 left alcove bays**: Egg chain (`Powder Plant`, `Bakery`, `Confectionery`) or meat/custom levels
  - **3 right alcove bays**: Meat chain (`Meat Cutter`, `Smokehouse`, `Packing Plant`)
  - **Bottom grass apron**: Market Truck (left), open wooden slatted Warehouse shed (center), Cargo Biplane (right)

### Top HUD Style
- **Left**: Circular glossy **sky-blue bubble animal buy buttons** (`Chicken`, `Pig`, `Cow`, `Ostrich`, `Dog`, `Cat`), yellow price pill underneath (`100`, `1000`, etc.); desaturated/silhouetted when unaffordable or locked.
- **Right**: Big glossy **cyan-blue Cash box** with gold coin icon above crisp white/yellow number, plus a **mini highway strip** to the right showing the truck driving toward the city skyline with pending cash badge.

### Bottom Bar Style
- **Bottom-left**: Glossy blue **`Menu`** button (rounded pill, golden border).
- **Bottom-center**: Market Truck + wooden slatted Warehouse (visually stacking stored items) + Cargo Plane (yellow/green biplane) — each with a small **blue hammer upgrade button** (`🔨 $cost`).
- **Bottom-right**: Warm beveled **wooden Goal tray** with item icons, `have/target` counts, green checkmark when done, **clock icon + live timer**, and **gold medal target time**.

---

## 2. Factory / Mill Aesthetic & Slot Mechanics

- **Unbuilt slot (`level === 0`)**: **Wooden signpost** with a cream/gold-framed icon of the output product + rounded **blue price button** (`$150`, `$200`, `$400`, etc.) right underneath.
- **Built mill (`level >= 1`)**: **Compact open-front rustic 2.5D wooden/brick stall** (upgrades add brick walls & shiny metal machines), hanging product sign on roof, open workbenches showing ingredients/goods:
  - **Egg Chain (Left)**:
    - `Powder Plant`: **Purple** sloped roof stall, wooden hopper, powder canisters
    - `Bakery`: **Red** sloped roof stall, oven window, cupcakes
    - `Confectionery`: **Orange/cream** striped awning stall, cakes
  - **Meat Chain (Right)**:
    - `Meat Cutter`: Dark wooden/slate roof deli stall
    - `Smokehouse`: **Bright green** shingled roof stall, glowing firebox
    - `Packing Plant`: **Red-and-yellow** striped roof stall, open tray table
- **Processing feedback (verified frame-by-frame from `Screencast From 2026-12-29 12-06-16.mp4`)**:
  - Tall thin **always-visible segmented vertical thermometer bar** right beside each mill: **empty white/cream tube with a subtle rust-red left edge when idle** (`0%`), filling **bottom → top in glossy lime green** (`#5d9f1b` → `#a8e62e` → `#73b61d`) while processing, snapping back to empty after popping the product onto the dirt.
  - **Sequential queueing**: clicking a running mill loads `1` more input set at a time up to `f.level` total slots (shown as small slot dots above the stall when `level > 1` or queued). When item #1 drops, item #2 auto-starts immediately and the thermometer resets cleanly.
  - Active **chugging / shaking bounce** (`factoryChug`) + rising chimney smoke puffs + gear shimmer.
  - Celebratory **completion pop** (`factoryPop`).
  - **No bulky text pill under built mills.**
  - Compact rounded **hammer upgrade pill** (`🔨 <cost> 🪙`) tucked at bottom-left — muted gray when unaffordable, glossy blue when affordable.
- **Well meter & refill animation (verified from `Screencast From 2026-12-29 12-23-17.mp4`)**:
  - **Sprite**: Square rustic wooden log box (stacked logs, 4 upright corner posts, open dark interior, front-right shelf with wooden stave bucket — NO red roof or stone base).
  - **Empty state (`water === 0`)**: Segmented vertical blue bar is completely white/empty, a **gold coin + refill cost badge** appears right above the bar, and a **bouncing red downward arrow** points at the well.
  - **Refill click**: Pays `refillCost` once, pumps **smoothly up and down** (`0.72s` bottom-anchored squash-and-stretch `wellPump`) for **`2.4s`** while the blue segmented bar **glides upward bottom → top (`0% → 100%`)**. The meter, coin badge, and arrow stay completely still while the well pumps.
  - **Guide**: Full beginner-friendly step-by-step process documented in [ASSET_AND_ANIMATION_GUIDE.md](file:///home/suresh/suresh/FarmFroncy/docs/ASSET_AND_ANIMATION_GUIDE.md).
- **Store / Warehouse & Lush Grass (`Screencast From 2026-12-29 12-31-24.mp4`)**:
  - **Store**: Wide rustic open-front shelter with thick tied-stick/log roof, open horizontal-rail side walls, weathered plank deck, **empty interior that visually stacks stored item crates** bottom→top, and a clean **segmented horizontal capacity slot bar** directly underneath (no bulky dark pill).
  - **Grass**: Lush spiky painted green blade tufts (no flat green oval discs) weaving seamlessly across watered cells, swaying gently from the roots, with tiny **white daisy wildflowers** blooming on lush patches (`val >= 65`).

---

## 3. Current vs Reference Comparison (Codex CLI Audit)

| Element | Current `FarmFroncy` (`1000×600` stage) | Reference Video Target |
|---|---|---|
| Meadow shape | Rounded rectangle `(185, 128) 630×355` | Organic scalloped clover clearing with sky horizon & hills |
| Animal buy buttons | Wood-panel rounded squares | Glossy sky-blue circular glass bubbles + yellow price pills |
| Cash display | Dark wood box | Glossy cyan-blue cash badge + coin + mini delivery highway |
| Unbuilt factory slots | Dashed cream rectangle cards | Wooden signpost with framed output icon + blue price pill |
| Built mills | Card style (except redesigned Powder Plant) | Compact open-front rustic 2.5D stalls with vertical side meters |
| Upgrade buttons | `↑$cost` pill top-right | Blue hammer pill (`🔨 $cost`) cleanly tucked below |
| Warehouse | Closed red barn SVG | Open wooden slatted shed visually stacking stored items |
| Cargo Plane | Blue-and-yellow SVG top-right | Yellow-and-green biplane parked bottom-right apron |
| Goal bar | Full-width wood strip below stage | Compact warm wooden corner tray bottom-right with clock & gold target |

---

## 4. Key Animation Details Observed
- **Animals**: Walk with lively stride & feet lifting, run fast with dust puffs when hungry/chasing, eat with whole-body dip + grass tufts, lay items with soft bounce arc.
- **Supply drops**: Blue/red/yellow striped **parachutes** floating rectangular white supply trays down into the meadow.
- **Bears**: Drop from sky, stomp grass, shake when tapped, transform into **iron-barred wooden cages** stacked inside the warehouse when caught.
- **Ship products modal (`320s`)**: Warm parchment panel with `Products | Price | Ship` and `Animals | Price | Ship` columns, `1 / All` blue buttons, illustrated cargo truck loading crates, gold coin total, `Cancel` / `OK`.
- **Campaign map (`540s` / `660s`)**: Lush village road connecting houses/nodes with gold coin markers, `Shop` bottom-left, `Menu` bottom-right.
