# FarmFroncy (Farm Frency 2 — React + Vite Edition)

A browser-based farm management arcade game inspired by the classic *Farm Frenzy 2* loop, rebuilt from scratch with React 18, Vite 5, custom SVG artwork, and synthesized Web Audio sound effects (zero external image or audio assets).

## Features

- **12 Campaign Levels + Endless Meadow**: Progressive stages introducing animals, factories, airplane imports, and bear predators, with Gold / Silver / Bronze time medals.
- **4 Complete Production Chains (24 items, 11 factories)**:
  - **Egg & Bakery**: Chicken → Egg → Egg Powder → Cupcake → Cake *(+ imported Flour)*
  - **Pork & Smokehouse**: Pig → Meat → Bacon → Smoked Bacon *(+ Spices)* → Packed Meat *(+ Package)*
  - **Dairy**: Cow → Milk → Butter → Cheese
  - **Feather & Fashion**: Ostrich → Feather → Fan → Feathered Hat *(+ Plain Hat)* → Costume *(+ Cloth)*
- **Helper & Guard Animals**: **Cat** auto-collects ground items; **Dog** chases and barks at roaming bears to help cage them.
- **Predators (4 Bear Types)**: Panda, Grizzly, Black Bear, and White Bear drop into the meadow, stomp grass, and bump animals. Tap rapidly to cage and sell them.
- **Logistics Loop**: Well & grass watering, Warehouse capacity management, Market Truck deliveries, and Cargo Plane imports.
- **Upgrades Shop (5 permanent meta-upgrades, Lv 1–4)**: Well Pump (Lv 4 auto-waters), Warehouse, Market Truck, Cargo Plane, and Iron Cage—purchased with Stars earned from campaign medals.
- **Zero-Asset Audio & Graphics**: Custom inline SVG sprites/icons in `src/components/Icons.jsx` and procedural Web Audio synthesizer in `src/game/sound.js`.
- **Persistent Progress**: Saved automatically to `localStorage` under `farm_frency_2_save_v1`.

## Tech Stack

- **UI**: React `^18.3.1` / ReactDOM `^18.3.1`
- **Build Tool**: Vite `^5.4.11` with `@vitejs/plugin-react` `^4.3.4`
- **Language / Modules**: JavaScript (ES Modules, `"type": "module"`)
- **Fonts**: Google Fonts (`Fredoka`, `Nunito`) with system-font fallbacks
- **Styling**: Plain CSS (`src/index.css`)

## Project Structure

```text
FarmFroncy/
├── index.html                  # App entry HTML & Google Fonts links
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite configuration (port 5173)
├── README.md                   # This file
├── HANDOFF.md                  # Developer handoff & architecture notes
├── corrections/                # Audit findings & prioritized fix guides
│   ├── README.md               # Index of all correction documents
│   ├── 01-repo-hygiene-and-branding.md
│   ├── 02-gameplay-and-engine-bugs.md
│   ├── 03-react-state-and-rendering.md
│   ├── 04-ui-layout-and-accessibility.md
│   └── 05-testing-and-verification-plan.md
└── src/
    ├── main.jsx                # React root mount (StrictMode)
    ├── index.css               # Global theme, layout, HUD, modal & animation styles
    ├── App.jsx                 # Save state, rAF game loop, screen/modal routing, hotkeys
    ├── game/
    │   ├── data.js             # Playfield, items, animals, bears, factories, upgrades, levels
    │   ├── engine.js           # Pure-JS simulation step, AI, actions, win/lose logic
    │   └── sound.js            # Synthesized Web Audio API SFX manager
    └── components/
        ├── TitleScreen.jsx     # Campaign level map, Endless mode, Shop & Blueprint buttons
        ├── GameBoard.jsx       # Scaled 1000×600 farm stage & interactive entities
        ├── Modals.jsx          # Truck, Plane, Upgrades Shop, Blueprint, Level End modals
        └── Icons.jsx           # Inline SVG sprites, item icons, stars & medal badges
```

## Quick Start

### Prerequisites
- Node.js (v18+ recommended) and npm

### Commands

```bash
# Install dependencies (note: node_modules is currently tracked in git; see corrections/01)
npm install

# Start Vite dev server (http://localhost:5173)
npm run dev

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## How to Play

Core loop:
**Well → Water Grass → Feed Animals → Collect Raw Goods → Run Factories (+ Plane Imports) → Warehouse → Sell via Truck → Earn Cash → Beat Level Goals → Earn Stars → Buy Upgrades.**

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Pause / resume during gameplay (when no modal is open) |
| `Escape` | Close the currently open modal |
| `M` | Toggle sound mute on / off |

### Economy Snapshot
- **Campaign Max Stars**: 36 (12 levels × 3 stars) + 2 starting bonus stars = **38**
- **Total Shop Upgrade Cost**: **35 Stars** (all upgrades can be maxed out with 3 stars to spare)
- **Factory Scaling**: Every factory is upgradable to Lv 3:
  - Lv 1: `1×` batch, `1.00×` speed
  - Lv 2: `2×` batch, `1.35×` speed
  - Lv 3: `3×` batch, `1.75×` speed
- All 11 factories are strictly profitable over the sum of their input sell/import prices.

## Documentation & Audit

- See [HANDOFF.md](./HANDOFF.md) for architecture details, current build status, intentional design choices, and next steps.
- See [corrections/README.md](./corrections/README.md) for the full list of audited bugs, repository issues, accessibility gaps, and recommended fixes.

## Notes on Repository State

- A production build (`npm run build`) currently succeeds cleanly in ~400 ms (`dist/assets/index-CGRvqtOK.js` ~230.9 kB, gzip ~70.2 kB).
- No `.gitignore` is present yet, so `node_modules/` and `dist/` are tracked in git. See [corrections/01-repo-hygiene-and-branding.md](./corrections/01-repo-hygiene-and-branding.md).
- No automated test or lint scripts are configured yet. See [corrections/05-testing-and-verification-plan.md](./corrections/05-testing-and-verification-plan.md).
