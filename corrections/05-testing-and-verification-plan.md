# 05 — Testing & Verification Plan

No automated tests or linters exist in the repository yet. This document defines the recommended setup and a manual QA checklist to verify gameplay and fixes.

---

## 1. Recommended Tooling Setup

1. **ESLint** (`devDependencies`):
   - `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
   - Script: `"lint": "eslint src"`
2. **Vitest** (`devDependencies`):
   - `vitest` (integrates seamlessly with Vite 5)
   - Script: `"test": "vitest run"`
3. **Optional E2E**: Playwright for full browser smoke tests (title screen → play Level 1 → modal interactions → build verification).

---

## 2. Priority Unit Tests (`src/game/`)

### `data.js` Integrity Tests
- Every factory ID in `FACTORIES` exists in `FACTORY_ORDER` and vice versa.
- Every factory's `inputs` and `output` exist in `ITEMS`.
- Every level's `startAnimals`, `allowedAnimals`, `startFactories`, `allowedFactories`, `allowedImports`, `bears`, and `goals` reference valid definitions.
- Every level's factory inputs and `collect` goal items are obtainable via that level's starting animals, allowed animals, allowed imports, or allowed factories.
- Every factory has a strictly positive profit margin (`output.sell > sum(input.buy ?? input.sell)`).
- Total campaign stars (36) + starting stars covers total shop upgrade cost (35).

### `engine.js` Simulation Tests
- **`waterGround`**: Clicking wet grass when `water === 0` does **not** deduct `refillCost` (regression test for C2.1).
- **`waterGround`**: Clicking dry grass decrements water by 1 and hydrates the 3×3 neighborhood.
- **`refillWell`**: Deducts `refillCost` and restores `water = maxWater`; errors cleanly with insufficient cash.
- **`collectItem`**: Respects `warehouseCap` based on item `size`, increments `stats.collected`, and rejects when full.
- **`buildOrTriggerFactory` & `upgradeFactory`**: Consumes batch inputs up to factory level (`1/2/3`), scales duration (`1x / 1.35x / 1.75x`), spawns outputs after processing completes.
- **`sendTruck` & `sendPlane`**: Deducts warehouse stock / cash correctly, respects capacity limits, pays cash on truck return, delivers imported items on plane completion.
- **`clickBear`**: Applies `cage.clickPower` × `powerMultiplier`, cages bear at threshold, spawns caged bear item, increments `stats.bearsCaught` (including floating-point edge case C2.7).
- **`autoWater` (Lv 4 well)**: Waters driest cell and refills `water` even when meadow moisture is high (regression test for C2.3).
- **Dog AI**: Targets the nearest roaming bear rather than `activeBears[0]` (regression test for C2.4).
- **Lose condition**: Does **not** trigger `lost` while a factory is processing or a plane order is flying with sufficient pending output value (regression test for C2.2).
- **Win condition**: Awards `gold`, `silver`, or `bronze` based on `goldTime` and `silverTime`; skips victory for Endless mode.

---

## 3. Manual QA Checklist

- [ ] `npm run build` succeeds with zero errors/warnings.
- [ ] **Title Screen**: All 12 levels + Endless Meadow load; Star counter, Upgrades Shop, Blueprint, and Reset Save work.
- [ ] **Save Persistence**: Winning a level updates medal/stars and survives page refresh (`localStorage`).
- [ ] **Well & Grass**: Clicking meadow waters grass, spawns ripples, reduces water counter; empty well refills cleanly when watering dry grass (and does not charge on wet grass after C2.1 fix).
- [ ] **Animals**: Buying allowed animals deducts cash; hungry animals seek grass; producers spawn items; Cat picks up items; Dog chases and barks at bears.
- [ ] **Factories**: Build, trigger batch processing, smoke puffs & progress bar render, output drops on meadow, upgrade to Lv 2 and Lv 3 works.
- [ ] **Truck & Plane**: Open Truck modal, use `Load Best` / `Clear` / `+` / `-`, send truck, verify timer and cash payout on return. Open Plane modal (Level 4+), order imports, verify parachute drop.
- [ ] **Bears**: Rapidly tapping a bear triggers shake animation without dropped clicks (after C3.2 fix), cages bear, spawns caged item, and sells via truck.
- [ ] **Pause & Shortcuts**: `Space` pauses/resumes; opening any modal pauses the simulation; `Escape` closes modals; `M` mutes/unmutes audio.
- [ ] **Win / Loss Flow**: Complete Level 1 for Gold/Silver/Bronze modal; verify stars awarded once (no StrictMode double-counting after C3.1 fix); test replay and next level buttons.
- [ ] **Responsive & Accessibility**: Verify layout at `1280×720`, `820×600`, and `390×844`; tab through buttons and confirm visible focus outlines (after C4.2 fix).
