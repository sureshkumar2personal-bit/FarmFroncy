# Developer Handoff — FarmFroncy (Farm Frency 2)

**Date**: 2026-12-28  
**Repository State**: Initial commit (`9ab7700`), production build passing (`npm run build` exits `0`).  
**Scope of this handoff**: Full codebase read-through, data/economy validation, and documentation audit. No source code files were modified during this review.

---

## 1. Current Status & Verification Summary

| Check | Result | Details |
|-------|--------|---------|
| Production build (`npm run build`) | Passing | Vite 5.4.21 transformed 38 modules in 408 ms. Output: `dist/index.html` (0.72 kB), CSS (10.19 kB / 3.11 kB gzip), JS (230.91 kB / 70.16 kB gzip). |
| Data integrity check (`src/game/data.js`) | Passing | 0 broken IDs across 24 items, 11 factories, 12 campaign levels + Endless, 6 animals, 4 bears, 5 shop upgrades, and 4 chain blueprints. Every level's factory inputs and collect goals are obtainable. |
| Economy sanity check | Passing | All 11 factories yield strictly positive margins over input prices. Max campaign stars (36) + 2 starting bonus stars (38) exceeds total shop cost (35). |
| Git working tree | Dirty | `M node_modules/.vite/deps/_metadata.json` — caused by missing `.gitignore` and tracked `node_modules/` (2,253 files) + `dist/` (3 files). |
| Linting / Automated tests | Missing | No ESLint, Prettier, Vitest, or Playwright scripts configured in `package.json`. |

---

## 2. Architecture Overview

The app separates **game data**, **mutable simulation engine**, **sound synthesis**, and **React UI components**:

1. **Ref-Driven Game Loop (`src/App.jsx`)**:
   - The active simulation state lives inside `gameRef.current` (not React state) to avoid object-cloning overhead every frame.
   - `requestAnimationFrame` accumulates elapsed time and calls `stepGame(st, accum)` at ~20 Hz (`accum >= 0.05` s), triggering a lightweight UI sync via `setTick(t => t + 1)`.
   - `dt` is clamped to `[0, 0.08]` s inside `stepGame`, protecting against huge jumps when returning from a background tab.
   - Simulation automatically pauses when either `manualPaused` is true OR any modal (`truck`, `plane`, `blueprint`, etc.) is open.

2. **Simulation Engine (`src/game/engine.js`)**:
   - Exports state factory (`createInitialGameState`), helpers (`getShopStats`, `getWarehouseUsed`, `getGoalProgress`, `spawnItem`), player actions (`waterGround`, `refillWell`, `buyAnimal`, `collectItem`, `clickBear`, `buildOrTriggerFactory`, `upgradeFactory`, `sendTruck`, `sendPlane`), and `stepGame(state, rawDt)`.
   - Uses a `10×6` grass moisture grid inside `PLAY_AREA.meadow` (`x: 185, y: 128, w: 630, h: 355`).
   - Handles animal AI (producer hunger/grazing/production, cat item pickup, dog bear chasing/barking), bear drops/roaming/stamping/bumping, truck 2-phase round trips (`62%` outbound, `38%` return), plane cargo drops, factory batch timers, and win/loss evaluation.

3. **Data Definitions (`src/game/data.js`)**:
   - Single source of truth for `PLAY_AREA`, `ITEMS`, `PLANE_IMPORTS`, `ANIMALS`, `BEAR_TYPES`, `FACTORIES`, `FACTORY_ORDER`, `SHOP_UPGRADES`, `LEVELS` (12), `ENDLESS_LEVEL`, `CHAIN_BLUEPRINTS`, and formatting helpers (`formatMoney`, `formatTime`).

4. **Uniform Coordinate Stage (`src/components/GameBoard.jsx`)**:
   - Renders a fixed `1000×600` internal stage scaled uniformly via `ResizeObserver` + CSS `transform: scale(scale)`.
   - Click coordinates on the meadow are converted back to stage space using `(clientX - rect.left) / rect.width * 1000`.
   - Foreground buildings (`zIndex: 25–27`), collectible items (`35`), airborne plane (`42`, `pointerEvents: 'none'` while flying), bears (`55`), floating texts (`90`), pause overlay (`120`). Animals use y-sorted z-bands (`8–14`).

5. **Persistence (`src/App.jsx`)**:
   - Stored in `localStorage` under `farm_frency_2_save_v1`.
   - Structure: `{ stars: number, upgrades: { well, warehouse, truck, plane, cage }, levels: { [id]: { medal, bestTime } } }`.

---

## 3. Intentional Shortcuts & Current Design Decisions

Keep these in mind before changing behavior—they appear deliberate for prototyping/testing:

- **All 12 levels unlocked by default**: `src/components/TitleScreen.jsx:56` uses `|| true` with a comment stating all levels are unlocked for easy exploration & testing.
- **2 starting bonus stars**: `src/App.jsx:38-48` (`DEFAULT_SAVE.stars = 2`) lets players test the Upgrades Shop before earning medals.
- **Endless mode gives no stars**: Victory star payout is skipped when `st.level.isEndless` is true (`src/App.jsx:138`).
- **Zero external media assets**: All artwork is inline SVG (`src/components/Icons.jsx`) and all sound effects are generated via Web Audio (`src/game/sound.js`). Only Google Fonts (`Fredoka`, `Nunito`) are loaded externally.

---

## 4. Known Issues & Corrections Folder

All identified bugs, hygiene issues, React anti-patterns, UI/a11y gaps, and testing recommendations are cataloged in [`corrections/`](./corrections/README.md):

1. [`corrections/01-repo-hygiene-and-branding.md`](./corrections/01-repo-hygiene-and-branding.md) — Missing `.gitignore`, tracked `node_modules/` (2,253 files) & `dist/` (3 files), naming inconsistencies (`FarmFroncy` / `Farm Frency 2` / `Farm Frenzy 2`), missing favicon, Error Boundary, and Google Fonts fallback.
2. [`corrections/02-gameplay-and-engine-bugs.md`](./corrections/02-gameplay-and-engine-bugs.md) — Premature well refill charge on wet grass, lose condition missing in-progress factory/plane assets, Lv 4 auto-water refill gap, dog targeting `activeBears[0]` instead of nearest bear, split truck countdown UX, module-level `nextUid`, mid-loop animal removal.
3. [`corrections/03-react-state-and-rendering.md`](./corrections/03-react-state-and-rendering.md) — `setLastEarnedStars` called inside `setSave` updater (StrictMode hazard), bear button remount on every tap (`key` includes `shakeCount`), `Math.random()` during render, level unlock bypass, `TruckModal` `Clear` button state.
4. [`corrections/04-ui-layout-and-accessibility.md`](./corrections/04-ui-layout-and-accessibility.md) — Warehouse position mismatch (`525` vs comment `500`), tiny scaled badges on mobile, missing `:focus-visible` outlines, non-button interactive elements, missing modal ARIA attributes, global `user-select: none`.
5. [`corrections/05-testing-and-verification-plan.md`](./corrections/05-testing-and-verification-plan.md) — Recommended Vitest/Playwright setup and manual QA checklist covering all core flows.

---

## 5. Recommended Next Steps (Priority Order)

1. **Repo cleanup (Immediate)**: Add `.gitignore`, untrack `node_modules/` and `dist/` with `git rm -r --cached node_modules dist`, and commit cleanly.
2. **Fix high-impact gameplay/React bugs**:
   - Guard `waterGround` against refilling when `hydratePatch` returns `false`.
   - Move `setLastEarnedStars(deltaStars)` out of `persistSave`'s state updater.
   - Include processing factory outputs and in-flight plane cargo in `assetValue` before declaring loss.
   - Replace bear `key={`${b.uid}_${b.shakeCount || 0}`}` with stable `key={b.uid}` and retrigger shake without unmounting.
3. **Decide release policy**: Confirm whether to keep all 12 levels unlocked or remove `|| true`, confirm final product name (`FarmFroncy` vs `Farm Frency 2`), and keep/remove the 2 starting stars.
4. **Accessibility & responsive pass**: Add `:focus-visible` styles, modal ARIA attributes, convert clickable `<div onClick>` sprites to `<button>`, and improve readability of small stage badges on mobile.
5. **Add automated checks**: Configure ESLint + Vitest tests for `src/game/engine.js` and `src/game/data.js`.

---

## 6. Key Files Quick Reference

| File | Lines | Responsibility |
|------|-------|----------------|
| `src/App.jsx` | 435 | Root component, `localStorage` save, rAF loop, HUD, modals, hotkeys |
| `src/game/data.js` | 750 | Static game definitions, 12 levels + Endless, blueprint & economy data |
| `src/game/engine.js` | 890 | Simulation engine, player actions, AI, win/lose detection |
| `src/game/sound.js` | 129 | Web Audio procedural sound effects |
| `src/components/GameBoard.jsx` | 804 | Scaled 1000×600 playfield rendering & entity interactions |
| `src/components/Modals.jsx` | 518 | Truck, Plane, Shop, Blueprint, and Level End modals |
| `src/components/Icons.jsx` | 458 | Inline SVG sprites & icons |
| `src/components/TitleScreen.jsx` | 115 | Level map & top header actions |
| `src/index.css` | 649 | Visual theme, layouts, animations, modal styles |
