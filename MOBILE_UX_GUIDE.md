# Mobile UX Guide — Farm Frency 2

A practical, prioritized guide covering every mobile aspect of **Farm Frency 2**: **Visuals**, **Clicking & Touch**, **Adoption & Onboarding**, **Layout & Orientation**, **Modals**, and **Performance**. Each aspect explains **what it is**, **why to solve it**, and **how to solve it**.

---

## 1. Visuals & Legibility

### 1.1 Tiny Scaled Stage Labels
- **What:** Stage-space text (`SELL TRUCK`, `ORDER PLANE`, mill upgrade pills, build prices, warehouse item icons) is authored for a `1000×600` desktop stage and shrinks linearly when scaled down to phone screens (`568×320`, `667×375`, `844×390`).
- **Why solve this:** At `667×375` (`scale ≈ 0.57`), a `9.5–10 px` label renders at **~5.4–5.7 CSS px** — unreadable for kids, casual players, and adults alike, especially outdoors.
- **How to solve it:** Counter-scale key pills and labels using `fontSize: Math.max(10, 11 / scale)` (clamped so pills stay tidy), or move critical status labels out of the scaled stage into native HUD overlays.

### 1.2 Small Icons & Pale Item Contrast
- **What:** Roof emblems, `12 px` warehouse slot items, and pale raw items (`egg`, `flour`, `butter`, `cheese`, `eggPowder`) shrink below `10–12 CSS px` on small phones.
- **Why solve this:** Players who rely on icons (especially kids aged 5–10 or fast players glancing mid-rush) cannot tell `egg` from `flour` or `butter` from `cheese` at tiny sizes.
- **How to solve it:**
  - Keep roof product emblems on bright white circular badges (`32×32`+ with `23px` icon — *already upgraded*).
  - In the warehouse shed strip, show high-contrast mini-count chips or open the Ship/Warehouse view on tap.
  - Give easily confused item pairs distinct color bands/silhouettes (e.g., bold band on flour sack, distinct icing/frosting contrast between cupcake and cake).

### 1.3 Button & Text Contrast Outdoors
- **What:** White text over bright light-green/sky-blue button top gradient stops drops below WCAG AA contrast (`~1.6:1–2.0:1`).
- **Why solve this:** Phone screens viewed in daylight or at low battery-saving brightness wash out pale gradients, making buttons look disabled or unreadable.
- **How to solve it:** Use darker top gradient stops (`.btn-green` `#3f9a22`, `.btn-blue` `#2b82d9` — *already updated*), dark text on bright gold (`.btn-gold`), and crisp dark outlines/shadows.

### 1.4 Unified Art Cohesion Across Directions
- **What:** All 6 animals turn across `left`, `right`, `down`, and `up`. Previously, Pig, Cat, and Dog snapped from realistic side views to cartoon front/back views (and Cat/Dog sat down!). Atelier and Confectionery also shared nearly identical pink roofs.
- **Why solve this:** Style snaps break immersion on small screens where sprites appear close together, and duplicate mill roof colors confuse quick thumb decisions.
- **How to solve it:** Use matched 4-view studio turnarounds per species (*done — 18/18 realistic views live*) and give every mill a unique roof color (Atelier repainted to slate-charcoal & cream — *done*).

---

## 2. Clicking, Touch & Gestures

### 2.1 Sub-44 px Tap Targets & Fat-Finger Collisions
- **What:** Several controls still render smaller than the `44×44 CSS px` mobile touch guideline (`ship-mini-btn` `1`/`all`, mill upgrade pills overlapping the mill body, small drawer icon buttons).
- **Why solve this:** A player's thumb covers ~`40–48 CSS px`. Missed taps trigger the wrong action — e.g., accidentally starting a mill when trying to upgrade it, or spending `$220–$3,200` with no confirmation.
- **How to solve it:**
  - Enlarge `.icon-close` and Plane `−`/`+` controls to `44×44` (*done*).
  - On mobile Ship modal, make full rows tappable to load `1` with a large `44px` `All` button.
  - Replace the tiny mill upgrade pill on phones with a clean corner arrow that opens a confirmation/upgrade popover with a large Upgrade button.
  - Keep `46 px` smart item-tap forgiveness in `GameBoard.jsx` so tapping near an egg collects it instead of wasting water (*already live*).

### 2.2 Lost Multi-Touch & Rapid Bear Taps
- **What:** Rapidly tapping bears while a Dog barks or with two thumbs used to drop clicks when React recreated the bear `<button>` on every hit.
- **Why solve this:** Mobile players naturally mash fast with two thumbs on incoming bears; dropped taps feel broken and cause unfair animal losses.
- **How to solve it:** Keep stable `key={b.uid}` and trigger bear hits on `onPointerDown` (with keyboard `onKeyDown` preserved — *done*). Add a body-only hit target so bear labels never block eggs underneath.

### 2.3 Browser Touch Chrome (Tap Flash, Callout, Pull-to-Refresh)
- **What:** Missing `-webkit-tap-highlight-color: transparent`, `-webkit-touch-callout: none`, and `overscroll-behavior: none` on the root play container.
- **Why solve this:** On iOS Safari and Android Chrome, fast taps trigger distracting gray/blue flashes, long-presses pop up "Save Image / Copy" menus on sprite `<img>` assets, and downward drags trigger pull-to-refresh mid-level.
- **How to solve it:** Add to `html, body` and `.game-layout` / `.stage-frame`:
  ```css
  overscroll-behavior: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  ```
  *(while keeping `index.html` zoomable — `user-scalable=no` already removed for accessibility).*

### 2.4 Tactile & Visual Feedback on Every Tap
- **What:** Mobile players get no mouse hover tooltips (`title=` attributes do nothing on touch) and minimal physical feedback beyond visual pops.
- **Why solve this:** Without hover text or crisp feedback, players can't see *why* a mill didn't start ("Need Egg Powder?") or *that* a tap registered on a falling bear.
- **How to solve it:**
  - Float the **missing ingredient icon + red `?`** directly above unready mills instead of relying on `title=`.
  - Pair instant visual squash/spark feedback with optional `navigator.vibrate?.(12)` micro-haptics on supported Android devices (respecting reduced-motion/mute settings).

---

## 3. Adoption, Orientation & Onboarding

### 3.1 Portrait Auto-Rotation vs OS Orientation Lock
- **What:** Mobile browsers open in portrait by default. The app uses CSS `rotate(90deg)` (`.auto-landscape`) as a zero-popup fallback and tries `screen.orientation.lock('landscape')` on first touch.
- **Why solve this:** Rotated CSS layouts behave differently from true landscape (`vw`/`vh` are swapped!), which previously clipped modal headers, `×` buttons, and Plane's Order button off-screen.
- **How to solve it:**
  - Size `.auto-landscape .modal-card` using container `%` instead of `vw`/`vh` (*done*).
  - Remember to re-attempt fullscreen/orientation lock from an explicit button inside the `⋮` drawer if the user exited fullscreen via a system gesture.
  - Keep `transform-origin: center center !important` in *both* `.auto-landscape` and true-landscape buy-button rules (*done* — keeps Pig & Cow centered).

### 3.2 Safe Areas, Notches & Home Indicator
- **What:** Modern phones have punch-hole cameras, rounded corners, and bottom swipe bars overlapping screen edges.
- **Why solve this:** HUD icons, `Map` / `Pause`, or bottom shops tucked right against the screen edge become clipped or trigger accidental OS "Back / Home" gestures.
- **How to solve it:** Apply `env(safe-area-inset-*)` consistently (swapped accurately under `.auto-landscape`'s `rotate(90deg)`!) and keep `.mobile-goals-hud` shifted left of the Order Plane (`right: 118px` — *done*).

### 3.3 First-Time Onboarding & Discovery
- **What:** Levels start with the clock immediately running, no goal card, no scroll indicator on the left vertical buy bar (hiding Dog below the fold on short phones), and no explanation of recipes/chains for touch users.
- **Why solve this:** New mobile players—especially first-time players and kids—bounce within 30 seconds if they don't know what to tap first or don't realize the sidebar scrolls.
- **How to solve it:**
  - Show a compact **paused level-goal card** before the clock starts (`Tap to Play!`).
  - Add a subtle **4-step Level 1 pointer** (`Water → Collect → Load Truck → Send`).
  - Add a bottom gradient **scroll fade or downward chevron** on `.animal-buy-group` whenever more animals sit below the fold.
  - Keep **Confirm on Map exit** so accidental taps never wipe an active run (*done*).

### 3.4 PWA Installability & Session Persistence
- **What:** `public/manifest.webmanifest` declares `display: "fullscreen"` and `orientation: "landscape"` but has no `icons` array; active levels and Endless runs are lost on reload/background tab kill.
- **Why solve this:** Mobile users switch apps constantly (calls, notifications). Adding home-screen icons enables clean fullscreen launch without browser URL bars, and auto-saving active runs prevents frustrating resets.
- **How to solve it:**
  - Add `192×192` and `512×512` PNG icons (and `apple-touch-icon`) to `public/manifest.webmanifest` and `index.html`.
  - Auto-pause when `document.visibilitychange` hides the tab (`visibilityState === 'hidden'`).
  - Persist active Endless Meadow state and best earnings to `localStorage`.

---

## 4. Modals & Flows on Small Screens

### 4.1 Ship, Plane, Shop & Chains Viewport Fit
- **What:** On short landscape screens (`568×320`, `667×375`) and rotated portrait phones (`375×667`), modals previously clipped footers/buttons with `overflow: hidden` or pushed headers out of reach.
- **Why solve this:** An unreachable `Send` or `Order Plane!` button completely soft-locks progression.
- **How to solve it:**
  - Make `.ship-scroll` a flex column with scrollable `.ship-grid` and pinned `.ship-footer` (*done*).
  - Exclude `.ship-crate-tray` from truck image scaling so loaded cargo crates stay visible and tappable (*done*).
  - Keep `.modal-header` sticky so `×` is always accessible (*done*).
  - Place base `.chain-*` styles *above* the mobile `@media` block so compact rows take effect (*done*).
  - Protect unfinished goal ingredients & imports inside **Load Best** (*done*).
  - Add a confirmation step before selling live farm animals in the Ship modal.

---

## 5. Performance, Battery & Accessibility

### 5.1 Frame Pacing, SVG Weight & Reduced Motion
- **What:** Moving 15–20 articulated inline SVG animals creates thousands of DOM nodes updated on every simulation step (~17 Hz), alongside constant idle/grass animations and screen shake.
- **Why solve this:** Budget phones heat up, stutter, and drain battery quickly when thousands of SVG paths repaint every frame; some players experience discomfort from constant screen shake and swaying.
- **How to solve it:**
  - Interpolate animal `x/y` positions smoothly using `transform: translate3d(...)` inside `requestAnimationFrame`.
  - Add `@media (prefers-reduced-motion: reduce)` (*done*) plus an optional in-game motion toggle to disable screen shake, squash pulses, and grass sway.
  - Anchor animals by feet (`translate(-50%, -100%)`) with unified per-species viewBoxes so direction swaps never pop or jitter.

---

## Summary Status

| Area | Status | Notes |
|---|---|---|
| Portrait modal sizing & Ship scroll/footer | **Fixed** | Verified in `src/index.css` & `src/components/Modals.jsx` |
| Loaded cargo tray visibility in Ship modal | **Fixed** | Excluded `.ship-crate-tray` from truck scale selector |
| Close `×`, Plane `−/+` (`44×44`), contrast, Chains cascade | **Fixed** | Verified via `npm run build` |
| Mobile goal chips clear of Plane, Map confirm, Load Best | **Fixed** | Live in `src/index.css`, `src/App.jsx`, `src/components/Modals.jsx` |
| All 6 animals realistic 4-view + Atelier roof distinct | **Fixed** | 18/18 pure-vector animal SVGs + slate-charcoal Atelier |
| Bear multi-touch tap loss & hungry badge jump | **Fixed** | Stable `key={b.uid}`, `onPointerDown`, absolute `!` badge |
| Touch-callout / tap-highlight / `overscroll-behavior` | **Fixed** | Added globally in `src/index.css` |
| `.auto-landscape .ship-grid` scrollable + pinned footer | **Fixed** | Matches true-landscape fix in `src/index.css` |
| Load Best `state.stats.collected` bug fix | **Fixed** | Fixed `TypeError` regression in `src/components/Modals.jsx` |
| Auto-pause on tab hide / call + mute persistence | **Fixed** | Added `visibilitychange`/`pagehide` in `App.jsx` & `localStorage` mute + iOS resume in `sound.js` |
| Fullscreen/lock once per session on `click` + `.title-screen` safe areas | **Fixed** | `App.jsx` requests once per session; `100dvh` + `env(safe-area-inset-*)` + `touch-action: none` on stage |
| Two-thumb item/meadow `onPointerDown` + 320 ms double-tap water guard | **Fixed** | `GameBoard.jsx` collects on `onPointerDown` and blocks accidental meadow watering after collection |
| Backdrop 350 ms guard, sticky-hover fix, `-webkit-user-select`, 3-col portrait map | **Fixed** | `Modals.jsx` & `index.css` (`@media (hover: hover)`, `.auto-landscape .level-grid`) |
| True `.stage-paused` prop, no mobile blur, outdoor contrast, portrait Chains compact | **Fixed** | `App.jsx` passes `isPaused`; removed mobile `backdrop-filter`; darkened `.money-box` & `.btn-red`; slate Atelier glow; `Load Best` reserved hint |
| Buy-list scroll cue (Dog indicator) & 2-col layout | **Pending** | Small UX polish |
| PWA `icons` array + Endless save + onboarding goal card | **Pending** | Next mobile adoption pass |
| Back-gesture `popstate` guard + iPhone "turn phone left" hint | **Pending** | Next mobile polish pass |
| Corner mill-upgrade popover + floating missing-item icon | **Pending** | Eliminates accidental upgrades & hover dependency |
| Real-device Safari/Chrome notch & thumb testing | **Pending** | Test on physical iOS & Android hardware |

*Pending bot review inputs from `leadbot` (`msg_e6fb0b0c1c33`), `worker1` (`msg_6160b92a7afe`), and `worker2` (`msg_bc5f58ec98cf`) will be merged into this guide as they arrive.*
