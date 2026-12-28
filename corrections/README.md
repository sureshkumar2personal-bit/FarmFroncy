# Corrections Index

This folder contains all audited corrections, bugs, hygiene issues, accessibility gaps, and testing recommendations identified from reading the full `FarmFroncy` codebase (commit `9ab7700`).

> **Note**: All items are currently **Open** (documentation-only audit; no source files were modified).

## Overview Table

| File | Area | High | Medium | Low | Status |
|------|------|------|--------|-----|--------|
| [01-repo-hygiene-and-branding.md](./01-repo-hygiene-and-branding.md) | Git, tooling, naming, assets | 1 | 3 | 3 | Open |
| [02-gameplay-and-engine-bugs.md](./02-gameplay-and-engine-bugs.md) | `src/game/engine.js` & gameplay logic | 2 | 3 | 3 | Open |
| [03-react-state-and-rendering.md](./03-react-state-and-rendering.md) | `src/App.jsx`, `GameBoard.jsx`, `TitleScreen.jsx`, `Modals.jsx` | 2 | 2 | 1 | Open |
| [04-ui-layout-and-accessibility.md](./04-ui-layout-and-accessibility.md) | Layout, mobile readability, CSS, ARIA | 0 | 4 | 3 | Open |
| [05-testing-and-verification-plan.md](./05-testing-and-verification-plan.md) | Automated tests & QA checklist | — | — | — | Open |

## Recommended Execution Order

1. **Repository hygiene first** — add `.gitignore` and untrack `node_modules/` and `dist/` (`01`).
2. **State & gameplay correctness** — fix `waterGround` refill order, lose-condition asset check (`02`), `setLastEarnedStars` updater side effect, and bear DOM remount `key` (`03`).
3. **Product & release decisions** — finalize branding name, level lock (`|| true`), and starting bonus stars (`01`, `03`).
4. **Polish, layout & accessibility** — keyboard focus rings, semantic buttons, modal ARIA attributes, warehouse position alignment, mobile text legibility (`04`).
5. **Verification & regression safety** — add Vitest engine/data tests and run the manual QA checklist (`05`).
