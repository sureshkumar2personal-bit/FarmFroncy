# 01 — Repository Hygiene, Configuration & Branding

Findings related to git tracking, missing project scaffolding, external dependencies, and inconsistent naming.

---

## [HIGH] C1.1 — No `.gitignore`; `node_modules/` and `dist/` are tracked in git

- **Evidence**:
  - `git ls-files node_modules | wc -l` → **2,253 tracked files**
  - `git ls-files dist` → **3 tracked files** (`dist/index.html`, `dist/assets/index-CGRvqtOK.js`, `dist/assets/index-v-xjBq_w.css`)
  - `git status -s` → `M node_modules/.vite/deps/_metadata.json`
- **Impact**: Bloats repo size, creates noisy diffs every time Vite runs, risks platform-specific binary mismatches across machines, and causes merge conflicts on build artifacts.
- **Correction**:
  1. Create a `.gitignore` file at repo root:
     ```gitignore
     node_modules/
     dist/
     dist-ssr/
     *.local
     .DS_Store
     ```
  2. Untrack already-committed build and dependency folders without deleting local copies:
     ```bash
     git rm -r --cached node_modules dist
     ```
  3. Commit the new `.gitignore` and index removals.

---

## [MEDIUM] C1.2 — Inconsistent project name & branding

- **Evidence**:
  - Directory name: `FarmFroncy`
  - `package.json`: `"name": "farm-frency-2"`
  - `index.html:6`: `<title>Farm Frency 2 — React Edition</title>`
  - `src/components/TitleScreen.jsx:21`: `<h1>FARM FRENCY 2</h1>`
  - `src/game/data.js:2`: comment says `Farm Frency 2`
  - `src/App.jsx:36`: `SAVE_KEY = 'farm_frency_2_save_v1'`
  - `src/components/Modals.jsx:363`: `BlueprintModal` text says `Farm Frenzy 2`
- **Impact**: Confusing branding across UI, repo name, and package metadata. (Note: changing `SAVE_KEY` will reset existing players' saved progress unless migrated.)
- **Correction**:
  - Pick one canonical brand name (e.g. `FarmFroncy` or `Farm Frency 2` — avoid trademarked *Farm Frenzy 2* if publishing) and align `package.json`, `index.html`, `TitleScreen.jsx`, and comments.
  - Keep `SAVE_KEY` stable or add a one-time migration read if renaming it.

---

## [MEDIUM] C1.3 — No Error Boundary wrapping `<App />`

- **Evidence**: `src/main.jsx:1-10` mounts `<App />` directly inside `<React.StrictMode>` with no React Error Boundary.
- **Impact**: Any uncaught render error (e.g., corrupted state or unexpected runtime issue) results in a blank screen with no recovery option.
- **Correction**: Add a small `ErrorBoundary` component around `<App />` with a friendly fallback screen and a reload/reset button.

---

## [MEDIUM] C1.4 — No linting, formatting, or test tooling configured

- **Evidence**: `package.json` only defines `dev`, `build`, and `preview`. No ESLint, Prettier, Vitest, or Playwright configuration exists.
- **Impact**: Regressions in simulation logic (`src/game/engine.js`) and React anti-patterns go uncaught during edits.
- **Correction**: Add ESLint (with `eslint-plugin-react-hooks`) and Vitest scripts to `package.json`. See [05-testing-and-verification-plan.md](./05-testing-and-verification-plan.md).

---

## [LOW] C1.5 — External Google Fonts dependency without local fallback files

- **Evidence**: `index.html:7-12` loads `Fredoka` and `Nunito` from `https://fonts.googleapis.com`.
- **Impact**: Offline environments, slow connections, or strict CSP setups cannot load those fonts and fall back to system fonts (`Trebuchet MS`, `Segoe UI`, etc.), slightly altering layout metrics.
- **Correction**: Optionally self-host fonts via `@fontsource/fredoka` and `@fontsource/nunito`, or keep as-is if external CDN requests are acceptable.

---

## [LOW] C1.6 — Missing `favicon`

- **Evidence**: `index.html` defines no `<link rel="icon" ... />`.
- **Impact**: Browsers request `/favicon.ico` and log a 404 console error.
- **Correction**: Add a lightweight inline SVG data-URI favicon (e.g., egg or chicken icon) or a file in `public/`.

---

## [LOW] C1.7 — No `LICENSE` file or `engines` field in `package.json`

- **Evidence**: Repo root has no `LICENSE`; `package.json` has no `"engines"` field.
- **Correction**: Add a `LICENSE` file if sharing/distributing and specify `"engines": { "node": ">=18" }` in `package.json`.
