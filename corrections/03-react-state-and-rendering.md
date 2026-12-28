# 03 — React State, Rendering & UI Logic Issues

Findings in `src/App.jsx`, `src/components/GameBoard.jsx`, `src/components/TitleScreen.jsx`, and `src/components/Modals.jsx`.

---

## [HIGH] C3.1 — Calling `setLastEarnedStars` inside `persistSave` state updater (impure updater)

- **Location**: `src/App.jsx:145-161`
- **Current code**:
  ```jsx
  persistSave((prev) => {
    ...
    const deltaStars = Math.max(0, medalRank - prevRank);
    setLastEarnedStars(deltaStars);
    return { ... };
  });
  ```
- **Bug**: React state updater functions (`setSave(prev => ...)`) must be pure. Calling `setLastEarnedStars` and writing `localStorage` inside `setSave`'s updater is an anti-pattern—especially under `<React.StrictMode>` (enabled in `src/main.jsx:7`), which double-invokes updaters in development.
- **Correction**: Compute `deltaStars` and `nextSave` directly using `saveRef.current`, call `setLastEarnedStars(deltaStars)`, and pass the plain `nextSave` object to `persistSave(nextSave)` (also moving `localStorage.setItem` into a `useEffect` synced to `save`).

---

## [HIGH] C3.2 — Bear `<button>` unmounts and remounts on every single click/bark

- **Location**: `src/components/GameBoard.jsx:713`
- **Current code**:
  ```jsx
  key={`${b.uid}_${b.shakeCount || 0}`}
  ```
- **Bug**: Incrementing `shakeCount` changes the React `key`, forcing React to destroy and recreate the entire `<button>` and `<svg>` DOM subtree on every tap or Dog bark. This:
  - Resets keyboard focus and `:active` state mid-interaction.
  - Can drop rapid consecutive clicks/taps on touchscreens and slower devices.
  - Causes unnecessary DOM churn.
- **Correction**: Use a stable `key={b.uid}`. Retrigger the shake animation by toggling between two identical CSS keyframe names (e.g. `bearShakeA` / `bearShakeB` based on `b.shakeCount % 2`) or using a short animation ref trigger.

---

## [MEDIUM] C3.3 — `Math.random()` called directly during render for screen shake

- **Location**: `src/components/GameBoard.jsx:64-65`
- **Current code**:
  ```jsx
  const shakeX = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;
  const shakeY = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;
  ```
- **Impact**: Render function is impure (returns different output for identical props/state), which violates React render purity guidelines and causes jittery unexpected shifts on unrelated re-renders (e.g., opening a modal or clicking a HUD button while shake decays).
- **Correction**: Compute `shakeX` and `shakeY` inside `stepGame` and store them on `state.effects`, or drive screen shake via a CSS keyframe animation.

---

## [MEDIUM] C3.4 — All 12 campaign levels permanently unlocked (`|| true` bypass)

- **Location**: `src/components/TitleScreen.jsx:56`
- **Current code**:
  ```js
  const unlocked = lvl.id === 1 || Boolean(progress.levels[lvl.id - 1]?.medal) || true;
  ```
- **Impact**: Progression gating is bypassed (comment notes this was intentional for exploration & testing). Before releasing to players, decide whether to keep open access or restore sequential unlocking.
- **Correction**: Either remove `|| true` to enforce progression, or expose it behind an explicit flag (e.g., `import.meta.env.DEV` or an "Unlock All" toggle).

---

## [LOW] C3.5 — `TruckModal` leaves `Clear` button enabled while truck is away

- **Location**: `src/components/Modals.jsx:113-119`
- **Current behavior**: When `truckBusy` is `true`, `-`, `+`, `Load Best`, and `Send Truck!` are all disabled, while `Clear` remains enabled.
- **Impact**: Minor UI inconsistency (no functional crash).
- **Correction**: Add `disabled={truckBusy}` to the `Clear` button (or disable it when `usedCap === 0` as well).
