# 02 — Gameplay & Simulation Engine Bugs

Findings in `src/game/engine.js` and related simulation behavior.

---

## [HIGH] C2.1 — `waterGround` charges well refill even when clicking already-wet grass

- **Location**: `src/game/engine.js:243-260`
- **Current code behavior**:
  ```js
  export function waterGround(state, x, y) {
    if (state.status !== 'playing' || state.paused) return;
    const idx = cellIndexAt(x, y);
    if (idx < 0) return;
    if (state.water <= 0) {
      if (state.refillCost === 0 || state.money >= state.refillCost) {
        refillWell(state);
      } else { ... return; }
    }
    const watered = hydratePatch(state, x, y);
    if (!watered) return;
    state.water = Math.max(0, state.water - 1);
    ...
  }
  ```
- **Bug**: `refillWell(state)` executes and deducts `$refillCost` *before* checking whether `hydratePatch(state, x, y)` can actually water anything. If `state.water === 0` and the player clicks an already-maxed grass patch, they lose money (e.g. `$20`) with zero grass watered.
- **Correction**: Check whether any cell in the 3×3 neighborhood needs water before calling `refillWell(state)` (or add a read-only `canHydratePatch(state, x, y)` helper and run it first).

---

## [HIGH] C2.2 — Lose condition (`Farm Overrun!`) ignores in-progress factory outputs and in-flight plane cargo

- **Location**: `src/game/engine.js:867-887`
- **Current behavior**: `assetValue` sums:
  - `state.money`
  - `state.warehouse` items at `ITEMS[id].sell`
  - ground `state.items` at `ITEMS[id].sell`
  - roaming/falling `state.bears` at `BEAR_TYPES[b.type].sell`
- **Bug**: It omits:
  1. **Active factories** (`f.processing === true`): inputs were already consumed from the warehouse, so their value temporarily drops to `$0` while processing. If a player has 0 producers and low cash while waiting for a Cake (`$200`) or Costume (`$1650`) to finish, the game can prematurely declare **Farm Overrun!**.
  2. **In-flight plane cargo** (`state.plane.status === 'flying'`): cash was already spent, and ordered items are not yet on the ground.
- **Correction**: Add pending factory outputs (`f.batchCount * (ITEMS[FACTORIES[f.id].output]?.sell || 0)`) and in-flight plane order sell values (`count * (ITEMS[id]?.sell || 0)`) to `assetValue` before declaring `status = 'lost'`.

---

## [MEDIUM] C2.3 — Well Lv 4 (`autoWater`) does not refill `state.water` when meadow is already moist

- **Location**: `src/game/engine.js:487-506`
- **Current behavior**: `state.water = state.maxWater;` only runs inside `if (driest >= 0)` (when at least one cell has moisture `< 40`).
- **Bug**: If the player manually drains water and all cells happen to be `>= 40`, the well stays below max capacity until a tile dries below `40`.
- **Correction**: Move `state.water = state.maxWater;` outside `if (driest >= 0)` (or always refill `state.water` when `state.autoWater` is true and cooldown triggers).

---

## [MEDIUM] C2.4 — Dog AI always chases `activeBears[0]` instead of the nearest roaming bear

- **Location**: `src/game/engine.js:742-744`
- **Current behavior**:
  ```js
  const activeBears = state.bears.filter((b) => b.state === 'roaming');
  if (activeBears.length > 0) {
    const target = activeBears[0];
  ```
- **Impact**: With 2 roaming bears, a Dog may run across the entire meadow chasing an older bear while a closer bear attacks animals right next to the Dog.
- **Correction**: Select the roaming bear with the minimum `Math.hypot(b.x - a.x, b.y - a.y)`.

---

## [MEDIUM] C2.5 — Truck trip countdown displays split phase durations instead of total ETA

- **Location**: `src/game/engine.js:435-436`, `src/game/engine.js:563`, `src/components/GameBoard.jsx:357-360`
- **Current behavior**: A 10s truck trip sets `timer = 6.2` for `'going'`, then resets `timer = 3.8` for `'returning'`. The badge shows `+$X (6s)` initially, then jumps to `RETURNING (4s)` when it turns around.
- **Impact**: Players may think the cash arrives in `6s` instead of `10s` (total ETA = `remainingGoing + 0.38 * duration`).
- **Correction**: Show total remaining seconds until cash arrives during `'going'` (i.e., `state.truck.timer + state.truck.duration * 0.38`), or clearly label the phase (`OUT 6s · ETA 10s`).

---

## [LOW] C2.6 — Mid-loop array replacement when bear makes an animal flee

- **Location**: `src/game/engine.js:695-699`
- **Current behavior**: Inside `for (const bear of state.bears)`, `state.animals = state.animals.filter((a) => a.uid !== targetAnimal.uid)` replaces the array in place during simulation.
- **Impact**: Doesn't break the current `bears` loop, because each bear re-filters `state.animals`, but mutating/replacing entity collections inside entity loops is harder to reason about and extend.
- **Correction**: Queue fled animal UIDs or remove them in a dedicated cleanup pass after the bear loop.

---

## [LOW] C2.7 — Floating-point accumulation in `bear.cageProgress`

- **Location**: `src/game/engine.js:318-334` and `748`
- **Current behavior**: With Iron Cage Lv 2 (`clickPower = 1.5`) and Dog bark (`powerMultiplier = 1.1`), `cageProgress` increments by `1.65`, `1.1`, etc., which can accumulate binary float noise (`3.3000000000000003`).
- **Impact**: UI already rounds with `.toFixed(1)` (`src/components/GameBoard.jsx:706-708`), so display is mostly clean, though near-threshold values like `4.999999999999999` could theoretically require an extra tap.
- **Correction**: Compare with a tiny epsilon (`bear.cageProgress + 1e-6 >= def.clicksToCage`) or round `cageProgress` to 2 decimals (`Math.round(val * 100) / 100`).

---

## [LOW] C2.8 — Module-level `nextUid` counter is never reset

- **Location**: `src/game/engine.js:12`
- **Current behavior**: `let nextUid = 1;` persists across games/sessions and test runs.
- **Impact**: Harmless in normal browser play, but makes automated tests order-dependent if asserting generated IDs.
- **Correction**: Optionally move `nextUid` onto the game state object (e.g. `state.nextUid`), or export a `resetUidCounter()` helper for tests.
