# 04 — UI Layout, Visual Alignment & Accessibility

Findings in `src/index.css`, `src/components/GameBoard.jsx`, `src/components/Modals.jsx`, and `src/game/data.js`.

---

## [MEDIUM] C4.1 — Warehouse position mismatch with `data.js` comment & truck float offset

- **Locations**:
  - `src/game/data.js:287`: comment says `// Bottom flank: Feather chain (balanced around Warehouse at x=500 & clear of road)`
  - `src/components/GameBoard.jsx:279`: Warehouse is rendered at `left: 525`, not `500`
  - `src/components/GameBoard.jsx:68`: Truck idle position is `truckX = 88`
  - `src/game/engine.js:441` & `572`: Truck floating texts spawn at `x = 108`
- **Impact**: Bottom row spacing is visibly asymmetric (`hatStudio` at `378` → gap `147px` to Warehouse `525` → gap `227px` to `atelier` at `752`), and truck popups spawn 20px right of center.
- **Correction**: Center the Warehouse at `left: 500` (or rebalance `fanFactory` / `hatStudio` / `atelier` around `525` and update the comment), and align truck floating texts to `x = 88` (clamping carefully so they don't clip).

---

## [MEDIUM] C4.2 — Global `button { outline: none; }` removes keyboard focus indicator

- **Location**: `src/index.css:36`
- **Current code**:
  ```css
  button {
    ...
    outline: none;
  }
  ```
- **Impact**: Keyboard users cannot see which button is focused on the Title Screen, HUD, Factories, or Modals.
- **Correction**: Keep default focus outlines for keyboard users by adding:
  ```css
  button:focus-visible {
    outline: 3px solid #ffe35c;
    outline-offset: 2px;
  }
  ```

---

## [MEDIUM] C4.3 — Interactive stage props use `<div onClick>` instead of semantic `<button>`

- **Locations**: `src/components/GameBoard.jsx`:
  - Grass meadow grid (`line 168`)
  - Well (`line 230`)
  - Warehouse (`line 272`)
  - Truck (`line 318`)
  - Cargo Plane (`line 367`)
- **Impact**: These controls cannot be activated via keyboard (`Tab` / `Enter` / `Space`) and expose no button role or label to screen readers.
- **Correction**: Convert well, warehouse, truck, and plane wrappers to `<button type="button">` with clear `aria-label` attributes (keep the meadow interactive grid with appropriate pointer/aria attributes).

---

## [MEDIUM] C4.4 — Modals missing dialog semantics and accessible labels on close buttons

- **Location**: `src/components/Modals.jsx:15-24`, `88`, `204`, `282`, `359`
- **Current behavior**:
  - `Backdrop` renders plain `<div>` elements with no `role="dialog"`, `aria-modal="true"`, or `aria-labelledby`.
  - Close buttons contain only `×` with no `aria-label="Close"`.
  - No focus trap keeps `Tab` focus inside the open modal.
- **Correction**: Add `role="dialog"` + `aria-modal="true"` to `.modal-card`, add `aria-label="Close modal"` to `.icon-close`, and consider adding a simple focus trap/restore on close.

---

## [LOW] C4.5 — Very small badge typography on narrow/mobile viewports

- **Location**: `src/components/GameBoard.jsx:265, 309, 347, 388, 509, 533, 562, 596, 753`
- **Current behavior**: Several HUD/factory/bear labels inside the `1000×600` stage use `fontSize: 8.5px`–`9.5px`. When the stage scales down on a `390px` phone screen (`scale ≈ 0.37`), those labels shrink to ~`3.2px–3.5px` physical size and become unreadable.
- **Correction**: Bump critical micro-labels inside `GameBoard.jsx` to `10.5px–12px` where space permits, and consider a subtle orientation tip or compact mobile layout when viewport width `< 640px`.

---

## [LOW] C4.6 — Global `user-select: none` on `*`

- **Location**: `src/index.css:15-19`
- **Current behavior**: Disables text selection across the entire app, including informational modals like `BlueprintModal`.
- **Correction**: Scope `user-select: none` to `.stage-frame` and interactive buttons rather than `*`, so players can copy/read text in modals if desired.

---

## [LOW] C4.7 — `TruckModal` / `PlaneModal` quantity buttons lack `aria-label`

- **Location**: `src/components/Modals.jsx` (`-` and `+` buttons)
- **Correction**: Add `aria-label={`Remove 1 ${def.name}`}` and `aria-label={`Add 1 ${def.name}`}` for screen-reader clarity.
