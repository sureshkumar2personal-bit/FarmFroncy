# FarmFroncy — Sound Design Guide (All Assets)

Authoritative audio specification for **FarmFroncy** (verified against commit `ffeac73`). Covers all **6 animals**, **4 bears**, **11 factories/mills**, **20 items + 4 caged bears**, **5 upgrades (incl. Iron Cage)**, **vehicles & core structures**, **weather/ambience**, **UI/meta flows**, **exact code hook points**, **mixing & mobile safety rules**, and **QA test checklist**.

---

## 1. Current Audio Status (`src/game/sound.js`)

Today, [src/game/sound.js](file:///home/suresh/suresh/FarmFroncy/src/game/sound.js) defines **19 synthesized `sfx.*` functions** (each 1–4 short oscillator tones; **zero external audio files**, **48 call sites**). Mute persists via `localStorage` key `farmfrency_muted` (note: `setMuted(true)` only blocks *new* sounds; tones already scheduled finish, and there is no master gain, compressor, voice cap, ambience, or music yet).

| Function (`sound.js`) | Actual Callers Today | Gap / Upgrade Needed |
| --- | --- | --- |
| `splash` (59) | `engine.js`: `waterGround` (295), well refill finished (633) | Needs wet soil/spray texture variation + separate `wellFull()` cue |
| `wellRefill` (63) | `engine.js`: `refillWell` (312) | Needs wooden winch crank + pouring water splash (2.4s) |
| `collect` (67) | `engine.js`: `collectItem` tap & cat delivery (351), plane cargo delivered (776) | Needs base pitch by item + combo climbing; split plane landing cue |
| `kick` (71) | `engine.js`: `kickItemToStore` (375) | Needs paw swish + playful boing/thump |
| `buy` (75) | `engine.js`: `buyAnimal` (329) — **animals only** | Pass species: `buy(type)` (coin clink + greeting) |
| `pop` (79) | `engine.js`: `stepGame` produce (1081) | Needs realistic short vocalizations + global/per-species cooldowns |
| `factoryStart` (93) | `engine.js`: `buildOrTriggerFactory` (455) — **idle mill only** | Needs per-mill character; queue-add currently plays `click` (459); auto-start queued batch is silent (722–727) |
| `factoryDone` (97) | `engine.js`: `stepGame` (720) | Same triad for all 11 mills; add per-mill chime/tail + strict rate limit |
| `upgrade` (102) | `engine.js`: build mill (417), upgrade mill (477), cash upgrade truck/store (497); `App.jsx`: Star Shop (301) | Split into `build(fid)`, `upgrade(level)`, `levelUpgrade(key, level)`, `starBuy(id)` (and move `starBuy` out of React state updater!) |
| `bearDrop` (108) | `engine.js`: `stepGame` landing (824) | Needs heavy thud + species grunt (separate `bearFall()` whoosh on spawn) |
| `cageHit` (112) | `engine.js`: `clickBear` (398) — **also fires on dog barks** (992→398) | Pitch should scale with `cageProgress / clicksToCage`; add separate `bark()` |
| `bearCaged` (116) | `engine.js`: `clickBear` (392) | Heavy iron latch slam + triumph ding |
| `truck` (120) | `engine.js`: `sendTruck` (580) | Horn + engine rev + gravel departure |
| `plane` (124) | `engine.js`: `sendPlane` (611) — **order moment only** | Flight is silent today; add takeoff, panned flyover & landing/drop |
| `cash` (128) | `engine.js`: `stepGame` truck arrival (754) | Scale richness by payout (`<$100`, `$100–$499`, `$500–$1,999`, `$2,000+`) |
| `error` (132) | `engine.js`: 286, 303, 322, 344, 411, 440, 471 (490/603 guarded by buttons); `TitleScreen.jsx`: locked node (338) | Uses harsh `sawtooth`; switch to soft muted wood/triangle & split `error('full' \| 'cash' \| 'missing' \| 'locked' \| 'queue')` |
| `win` (136) | `engine.js`: `stepGame` (1186) | Pass `state.medal` for distinct Gold / Silver / Bronze fanfares |
| `lose` (139) | `engine.js`: `stepGame` (1210) | Uses harsh `sawtooth`; switch to gentle kid-friendly descending pluck |
| `click` (142) | `engine.js` (459), `App.jsx` (176, 343–344, 383, 448, 466, 531, 544, 572–574, 659), `TitleScreen.jsx` (346, 454, 593) | Many UI controls are still silent (Pause/Resume, Mute, close modals, map zoom, crate load/unload, plane ±/Clear) |
| *(silent today)* | Bear bump, animal flees, animal starves, dog bark, mill queue full, truck crate load/unload, plane ±/Clear, modal close, Pause/Resume, Auto-Well tick, bear step, goal done, kicked item bounce off full store | See **Section 8 (Event → Hook Table)** |

> **Known code bugs to fix during audio implementation:**
> - `tone()` in `sound.js` (38–55) schedules sounds even when `ctx.state !== 'running'`, so missed sounds can pile up and burst out on resume. Drop sounds if still not `running` after requesting resume.
> - `sfx.upgrade()` runs inside a React state updater in `App.jsx` (296–307), which can double-fire under `StrictMode` in dev. Move sound triggers outside state updaters (also avoid updaters at `App.jsx` 244 and 280).
> - Holding `M` repeats mute flips (`App.jsx` 279–284); ignore `e.repeat`.
> - Tapping a ground item when the store is full plays `sfx.error()` with **no visual feedback** (`engine.js` 342–346, after removing the floating text). Add a brief store shake or red bar pulse so muted players see it.

---

## 2. Animals (6 Species)

Keep animal calls **short, cheerful, and non-fatiguing** (kids 3–5 love them; adults 25–35 hate spam). Producer buy prices from `data.js`: Chicken `$100`, Pig `$500`, Cow `$1,500`, Ostrich `$3,000`, Cat `$400`, Dog `$900`.

| Animal | Action / Event | Sound Type & Character | Duration | Cooldown / Cap | Priority |
| --- | --- | --- | --- | --- | --- |
| **Chicken (Hen)** (`chicken`, `$100`) | Produce Egg | Short bright *"buk-cluck!"* + gentle plop | 0.25–0.35s | 2.5s species; 0.35s all | Medium |
| | Eat / Peck Grass | Soft rhythmic *"tick-tick"* beak tap | 0.12–0.18s | 3.0s species; 0.5s all | Low |
| | Bought / Spawn | One combined `buy('chicken')`: coin + cheerful chirp-cluck | 0.35s | 0.15s | High |
| | Hungry (`<38%`) | Soft upward *"bawk?"* (on crossing `<38%`; re-arm above `50%`) | 0.30s | 8s animal; 2.5s all | Medium |
| **Pig** (`pig`, `$500`) | Produce Meat | Playful bouncy *"oink-snort!"* + soft drop pop | 0.30–0.40s | 2.5s species; 0.35s all | Medium |
| | Eat Grass | Short wet munch / snout snuffle | 0.22s | 3.5s species; 0.5s all | Low |
| | Bought / Spawn | One combined `buy('pig')`: coin + double *"oink-oink!"* | 0.40s | 0.15s | High |
| | Hungry (`<38%`) | Low grunt-squeal (re-arm above `50%`) | 0.35s | 8s animal; 2.5s all | Medium |
| **Cow** (`cow`, `$1,500`) | Produce Milk | Warm *"moo~"* + soft milk-bottle clink | 0.55–0.75s | 3.5s species; 0.35s all | Medium |
| | Eat Grass | Slow deep chew / grass crunch | 0.30s | 4.0s species; 0.5s all | Low |
| | Bought / Spawn | One combined `buy('cow')`: coin + *"mooo!"* + tiny cowbell | 0.65s | 0.15s | High |
| | Hungry (`<38%`) | Longer plaintive low *"moo…"* (re-arm above `50%`) | 0.60s | 10s animal; 2.5s all | Medium |
| **Ostrich** (`ostrich`, `$3,000`) | Produce Feather | Quick *"boop-trill!"* + airy feather whoosh | 0.35–0.45s | 3.0s species; 0.35s all | Medium |
| | Eat / Peck Grass | Fast ground tap + light gulp | 0.18s | 3.0s species; 0.5s all | Low |
| | Run *(optional)* | Light rhythmic sandy thuds (`thup-thup-thup`) | 0.20s | 2.0s global | Low |
| | Bought / Spawn | One combined `buy('ostrich')`: coin + quirky *"humm-bawk!"* | 0.45s | 0.15s | High |
| | Hungry (`<38%`) | Soft warbling chirp (re-arm above `50%`) | 0.35s | 8s animal; 2.5s all | Medium |
| **All Producers** | Bear Bump (1st & 2nd) | **One combined event:** cartoon *"BOOF!"* + quiet species squeak (3.2s per-bear cooldown) | 0.40s | 1.5s global | High |
| | Flees (3rd Bump) | Falling yelp + quick scamper (*replaces* bump sound) | 0.50s | 1.5s global | High |
| | Leaves Hungry (Starves) | Gentle sad two-note descending call (distinct from fleeing) | 0.45–0.50s | 2.0s global | High |
| **Cat** (`cat`, `$400`, Helper) | Kick Product to Store | Quick *"swish-thump!"* kick whoosh + tiny playful *"mrrp!"* (game limits `0.44s`/cat) | 0.25–0.32s | 0.25–0.4s **all cats** | Medium |
| | Bought / Spawn | One combined `buy('cat')`: coin + friendly *"meow!"* | 0.40s | 0.15s | High |
| **Dog** (`dog`, `$900`, Guard) | Bark at Bear | Punchy cheerful *"woof-ruff!"* (game limits `1.15s`/dog); lowers simultaneous `cageHit` by `-6 dB` | 0.22–0.30s | 0.8s **all dogs** | High |
| | Bought / Spawn | One combined `buy('dog')`: coin + double bark | 0.45s | 0.15s | High |
| | Bear Caged Assist | Happy celebratory *"arf!"* | 0.25s | 1.5s global | Medium |

> **Intentionally silent (avoid noise spam):** Cat/Dog/Producer **turns & flips** (~155–680/min), **idle breathing**, **normal walking footsteps** (~1,100–2,900/min), **stun** (covered by bump), **`landSquash`** (covered by landing thud), and **grass drying**. *(Note: Bears **never** target Cats or Dogs — only `role === 'producer'` animals, `engine.js` 838 & 892–898.)*

---

## 3. Bears (4 Species)

Max **2 bears** simultaneously (`engine.js` 786); bears never leave/despawn on a timer — they stay until caged. Taps required depend on **Iron Cage Lv 1 / 2 / 3 / 4**:

| Bear | Speed | Levels | Taps (Cage Lv 1/2/3/4) | Spawn / Grunt Character |
| --- | --- | --- | --- | --- |
| **Panda** (`panda`, `$120`) | 28 (slowest) | 29 levels | 5 / 4 / 3 / 2 | Round playful low *"hmph-gruff"* (0.35s) |
| **Grizzly** (`grizzly`, `$220`) | 34 | 47 levels | 7 / 5 / 4 / 3 | Deeper warm lumbering *"grrr-uh!"* (0.45s) |
| **Black Bear** (`blackBear`, `$350`) | 40 | 36 levels | 9 / 6 / 5 / 3 | Snappy cheeky snort-growl (0.40s) |
| **White Bear** (`whiteBear`, `$550`) | 45 (**fastest**) | 17 levels (rarest) | 11 / 8 / 6 / 4 | Big booming polar rumble + frost tail (0.55s) |

| Shared Action | Sound Type & Character | Duration | Cooldown / Notes |
| --- | --- | --- | --- |
| Parachute Entering (`bearFall`) | Soft descending canopy whoosh; **stops on landing** | ~1.33s (`240/180`) | Tapping while falling does nothing |
| Landing Impact (`bearDrop`) | Heavy cartoon dirt *"THUD!"* + species grunt (matches `landSquashTimer` + shake) | 0.30s | — |
| Walking Step (`bearStep`) | Deep muffled paw stomp on dirt | 0.16s | `stepPuffTimer` fires every `0.34s`/bear — **play every 2nd step** (`0.68s`/bear, `0.35s` global, 1 voice, `-20 dB`) |
| Tap to Cage (`cageHit`) | Bar *"CLANK!"* pitched by `cageProgress / clicksToCage` up to **+7 semitones** (final hit plays `bearCaged` only) | 0.12s | `70ms` gap, 2 voices (`-6 dB` if triggered by dog) |
| Fully Caged (`bearCaged`) | Heavy iron gate *"CLANG-LATCH!"* + short brassy triumph ding | 0.45s | Ducks ambience `-8 dB` briefly |

---

## 4. Factories / Mills (All 11)

Every mill has **6 events** (max mill level = `3`):
1. **Build (`build(fid)`):** Wooden frame hammer-tap (`tok-tok-clunk!`, 0.45s, `-5 dB`) — *currently shares `upgrade`*.
2. **Start / Load (`factoryStart(fid)`):** Signature cue below — fires **only when an idle mill starts** (`0.35s` max, `0.15s` gap, 2 voices).
3. **Queue Add (`factoryQueue(fid)`):** Softer quiet start cue (`0.1s` gap) — *currently plays `click`*; auto-starting the next queued batch stays **silent**.
4. **Working Loop *(optional, Tier 3)*:** Only the **2 most recently started active mills**, at **`-24 dB` each**.
5. **Finish (`factoryDone(fid)`):** Bright bell/pop + signature tail (`0.45s` max, `0.30s` global gap, 2 voices — up to ~3.24/s busy peak if unthrottled!).
6. **Blocked:** Missing ingredient plays `error('missing')`; **full queue (`error('queue')`) is silent today** — add soft wooden *"clack"* (`0.12s`, `0.5s` gap, `-12 dB`).
7. **Upgrade (`upgrade(level)`):** Rising hammer + harmonic arpeggio (`Lv 2 → Lv 3` higher pitch).

| Factory / Mill | Recipe | Start / Load Sound | Working Loop (`-24 dB`) | Finish Sound |
| --- | --- | --- | --- | --- |
| **Powder Plant** (`powderPlant`) | Egg → Egg Powder | Dry hopper shake + egg crack | Light millstone grind | Shaker puff + crisp chime |
| **Bakery** (`bakery`) | Egg Powder → Cupcake | Oven door clink + soft fire whoosh | Gentle oven crackle | Warm bakery *"ding!"* |
| **Confectionery** (`confectionery`) | Cupcake + Flour → Cake | Whisk spin-up + batter plop | Light mixer hum | Sparkling cake-bell chime |
| **Meat Cutter** (`meatCutter`) | Meat → Bacon | Wooden chopping-board *"thock!"* | Steady chop-slice rhythm | Tray slide + chime |
| **Smokehouse** (`smokehouse`) | Bacon + Spices → Smoked Bacon | Heavy shutter + ember flare | Soft sizzle + hearth crackle | Warm smoky whistle-ding |
| **Packing Plant** (`packingPlant`) | Smoked Bacon + Package → Packed Meat | Cardboard fold + tape zip | Soft conveyor roll | Tape-tear *"zzip!"* + stamp + chime |
| **Separator** (`separator`) | Milk → Butter | Glass milk glug + crank click | Smooth centrifuge hum | Creamy churn *"pop!"* + ding |
| **Cheese Mill** (`cheeseFactory`) | Butter → Cheese | Wooden press thump + soft bubble | Light wooden press creak | Round *"plonk-ding!"* |
| **Fan Factory** (`fanFactory`) | Feather → Fan | Feather ruffle + wooden snap | Gentle fan-flutter whoosh | Breezy chord chime |
| **Hat Studio** (`hatStudio`) | Fan + Plain Hat → Feathered Hat | Fabric brush + sewing snip | Delicate quick stitch-tick | Stylish bell twinkle |
| **Atelier** (`atelier`) | Feathered Hat + Cloth → Costume | Scissors *"snip-snip!"* + cloth whip | Smooth sewing-machine purr | Grand boutique chord |

---

## 5. Products, Collectibles & Imports (All 20 Items + 4 Caged Bears)

> **Pitch Rule (no conflict!):** **Item tier sets the base note** using a **C major pentatonic** sequence (`Egg` **C5**, `Meat` **E5**, `Milk` **G5**, `Feather` **A5** — no B so rapid combos never clash!). **Combo adds scale steps** within `0.9s`, capped at **+12 semitones**. **Zero pitch jitter** on `collect` or `cageHit` (gain jitter `±10%` only); reserve `±5–8%` pitch jitter for unpitched sounds (`splash`, `eat`, `kick`, thuds). Cat deliveries play at **`-6 dB` relative** and **outside the combo**.

| Category | Items (Sell / Import Buy) | Spawn / Drop | Collect Sound |
| --- | --- | --- | --- |
| **Raw Goods** | Egg (`$10`), Meat (`$50`), Milk (`$100`), Feather (`$300`) | Soft organic plop (glass clink for Milk, flutter for Feather) | Crisp marimba/bell pop (`C5 / E5 / G5 / A5`) |
| **Egg Chain** | Egg Powder (`$25`), Cupcake (`$65`), Cake (`$200`) | Soft puff / cushion thud | Warm glockenspiel chime (richer chord for Cake) |
| **Meat Chain** | Bacon (`$120`), Smoked Bacon (`$280`), Packed Meat (`$520`) | Light sizzling/box thump | Warm xylophone + coin hint (box tap for Packed Meat) |
| **Milk Chain** | Butter (`$200`), Cheese (`$380`) | Soft dairy squish/plonk | Smooth mellow bell chime |
| **Feather Chain** | Fan (`$550`), Feathered Hat (`$980`), Costume (`$1,650`) | Airy silky whoosh | Shimmering 2–3 note harp sparkle (mini flourish for Costume) |
| **Plane Imports** | Flour (`$20/$10`), Spices (`$40/$20`), Package (`$60/$30`), Plain Hat (`$100/$50`), Cloth (`$150/$75`) | Shared landing whistle + one soft crate cluster thump *(see Plane)* | Light crisp crate pickup pop |
| **Caged Bears** | Panda (`$120`), Grizzly (`$220`), Black (`$350`), White (`$550`) | Already covered by `bearCaged` (lasts 40s on ground) | Heavy wooden crate hoist + chunky bass-bell ding |
| **Store Full / Expiry** | Kicked item bouncing off full store (`engine.js` 679–688); expiring blink (`<6s`, ~3 Hz) | Soft wood *"bonk"* (`0.18s`, `-10 dB`, `1.0s` gap) on bounce | Leave expiring blink & item expiry **silent** (no panic ticking) |

---

## 6. Vehicles, Core Structures & All 5 Upgrades

**Star Shop (`save.upgrades` on Map — permanent):** All 5 upgrades cost **`1 / 2 / 4` Stars** for `Lv 2 / 3 / 4` and play a single unified **Star purchase bell (`starBuy(id)`)**.
**In-level cash upgrades (`this level only`):** Available for **Truck** and **Warehouse** on the farm board and inside their modals (`levelUpgrade(key, level)` — wrench/hammer sound). *(No cancel/refund exists for sent trips; unaffordable upgrade/order buttons block clicks.)*

| Upgrade (`SHOP_UPGRADES`) | Tiers (`Lv 1 / 2 / 3 / 4`) | In-Level Cash Cost | Star Cost |
| --- | --- | --- | --- |
| **Well Pump** (`well`) | `5 / 8 / 12 / 16` water; refill `$20 / $15 / $10 / free`; **Lv 4 Auto-Well** | Stars only | `0 / 1 / 2 / 4` |
| **Warehouse** (`warehouse`) | `12 / 20 / 30 / 44` capacity | `$0 / $300 / $750 / $1,500` | `0 / 1 / 2 / 4` |
| **Market Truck** (`truck`) | `8 / 14 / 20 / 28` capacity; `10 / 7.5 / 5.5 / 4s` round trip | `$0 / $350 / $800 / $1,600` | `0 / 1 / 2 / 4` |
| **Cargo Plane** (`plane`) | `6 / 10 / 15 / 22` capacity; `10 / 7.5 / 5.5 / 4s` flight | Stars only | `0 / 1 / 2 / 4` |
| **Iron Cage** (`cage`) | `1 / 1.5 / 2 / 3` click power *(reduces bear taps; see Sec. 3)* | Stars only | `0 / 1 / 2 / 4` |

| Asset | Event | Sound Type & Character | Duration / Timing |
| --- | --- | --- | --- |
| **Market Truck** (`truck`) | Open Modal *(parked or on road)* | Cab door open + clipboard tap (`open('truck')`) | 0.18s |
| | Load / Unload / `Load Best` | Wooden crate *"thunk"* (up = load, down = unload; 1 thunk for `all` / `Load Best`; soft knock if saving goal items) | 0.10–0.15s (`60ms` gap) |
| | **Departing** | Double horn (*"beep-beep!"*) → engine rev → gravel tires | 1.2–1.6s |
| | **Driving Loop** *(Tier 3)* | Faint engine rumble faded by **distance** (truck has no opacity fade) | Offstage low loop |
| | **Return & Cash** | Horn + soft brakes start **`0.6s` before arrival** (note Lv 4 return leg is `1.52s`); **cash register *"ka-ching!"*** plays on arrival (`<$100` light, `$100–$499` med, `$500–$1,999` rich, `$2,000+` jackpot!) | 0.6s + 0.7–1.2s |
| | **Cash Upgrade (`Lv 2–4`)** | Wrench ratchet + metallic clank + ascending chord (Lv 4 turbo chime) | 0.55s |
| **Cargo Plane** (`plane`) | Open Modal *(parked only)* | Hangar hatch / radio click (`open('plane')`) | 0.18s |
| | `+ / - / Clear` Order | Soft tick up / down; one sweep for Clear | 0.06s (`60ms` gap) |
| | Order Confirmed | Pilot radio *"roger!"* double chirp + coin payment | 0.35s |
| | **Takeoff & Flyover** | **Takeoff `1.0s`** (prop spin-up + whoosh) → **flyover = `trip - 1.6s`** panned **right → left → right** (matches `planePose`; total trip `4–10s`) | Dynamic (`4–10s`) |
| | **Landing + Crate Drop** | **Same tick at timer = 0:** landing starts `0.6s` before end; play **1 shared parachute whistle (`1.2s`)** + **1 soft crate cluster thump at ~`1.2s`**, never 1 per crate (up to 22) | 0.6s + 1.2s |
| **Well** (`well`) | Draw / Water Grass | Wet wooden splash + droplet sprinkle (2–3 variations) | 0.22–0.30s (`0.12s` gap) |
| | Empty & Unaffordable | `error('cash')` soft hollow wooden bucket clunk *(auto-refills if affordable)* | 0.25s |
| | Refill (`refilling`) | Winch rope crank (`creak-creak`) + pouring water gush + rising pitch | **Always `2.4s`** (any time not full) |
| | Refill Finished (`wellFull`) | Clean water chime + soft brim ripple *(separate from `splash`)* | 0.25s |
| | Auto-Well (`Lv 4`) | Ultra-faint crystalline droplet blip (fires every `2.6s` if dry grass exists) | 0.12s (`5s` cap, `-24 dB`) |
| | Tap while Refilling | Leave **silent** (or optional tiny knock `0.1s`, `-16 dB`) | — |
| **Warehouse** (`warehouse`) | Open / Close Modal | Soft sliding wooden barn door | 0.20s |
| | Store Full (direct tap) | Soft double wood *"bop-bop"* (`error('full')`) + **store shake/red pulse** | 0.22s (`0.6s` cap) |
| | **Cash Upgrade (`Lv 2–4`)** | Hammer on timber (`tok-tok-BANG!`) + ascending chord (Lv 4 lantern bell) | 0.55s |
| **Iron Cage** (`cage`) | Star Shop Purchase | Unified Star bell (`starBuy('cage')`) with subtle iron-bar glint | 0.50s |

---

## 7. Environment, Weather, UI & Meta Flows

| Category | Event | Sound Type & Character | Notes |
| --- | --- | --- | --- |
| **Meadow Ambience** | Playing | Faint countryside breeze + occasional distant songbird (`-26 dB`) | Freezes on pause/modal/drawer/hidden tab/win/lose |
| **Sunshower Drizzle** | `isSunshower(state.elapsed)` (`GameBoard.jsx` 196–197) | Soft feathery rain hiss + light leaf drips (`-26 dB`). Exact cycle: **10s every 80s of play (`56–66s`, `136–146s`, `216–226s…`)**, driven from `elapsed` (never a timer). | **1.0s fade-in**, **1.5s fade-out** starting `1.5s` before end; hidden under reduced motion |
| **Level / Endless Start** | `startLevel` / Replay / Next | Short acoustic farm-bell flourish (replaces `click`; stops running fanfare) | No win/medal sound in Endless; `lose` still possible |
| **Goal Completed** | Goal flips done (track `announced` Set per run!) | Bright 2-note chime *(skip if last goal triggers `win`; fire once per goal even if money goals dip & recover)* | `15` of `90` levels have money goals |
| **Win (Bronze / Silver / Gold)** | Level won | Bronze: warm chord; Silver: rising melody; Gold: sparkling fanfare + pop | Ducks ambience `-8 dB` |
| **Defeat** | No producers, no pending truck cash, total value `< cheapest producer` (`engine.js` 1191–1211) | Gentle descending pluck (no harsh sawtooth; also fires in Endless) | Kid-friendly |
| **Pause / Resume** | Button, Space (ignore `e.repeat`), Resume overlay | Down tick / up tick; **must also unlock/resume AudioContext** | Stops loops only (UI stays live) |
| **Mute / Unmute** | `M` key (ignore `e.repeat`), HUD, drawer, **add Mute button on Map too!** | Soft `click` when turning **on**; `aria-label` + `aria-pressed` | Help tip: *"No sound? Check iPhone silent switch."* |
| **Modals / Drawer** | Open / Close (X, Cancel, backdrop, Esc) | Paper rustle for Shop/Chains; soft door/hatch for Truck/Plane/Store; single close tap (skip on successful Send/Order) | `Ship products` button in Store = 1 open sound, not close+open |
| **Village Map** | Node select / locked / Menu / Unlock All / Reset Save | Pin click / soft wood knock / menu tap / toggle tick / confirm tap | Node unlock sound needs before/after diff (skip on Unlock All!). Reset Save must **not** wipe sound prefs. |

---

## 8. Event → `sfx` → Code Hook Table

Exact hook lines verified at commit `ffeac73` (`engine` = `src/game/engine.js`, `App` = `src/App.jsx`, `Title` = `src/components/TitleScreen.jsx`, `Modals` = `src/components/Modals.jsx`, `Board` = `src/components/GameBoard.jsx`). **P1** = highest priority.

| Event | Proposed Call | Hook Point | Status | Pri | Cooldown / Cap |
| --- | --- | --- | --- | --- | --- |
| Win | `win(state.medal)` | `engine` 1186 | Change | P1 | — |
| Loss | `lose()` | `engine` 1210 | Keep | P1 | — |
| Bear caged | `bearCaged(bear.type)` | `engine` 392 | Change | P1 | — |
| Truck paid | `cash(cash)` | `engine` 754 | Change | P1 | — |
| Goal done (not last) | `goalDone()` | `engine` before 1176 (`announced` Set) | New | P2 | Once/goal/run |
| Animal fled | `animalFled(type)` | `engine` 903 | New | P2 | `1.5s` all |
| Animal starved | `animalStarved(type)` | `engine` 1007 | New | P2 | `2.0s` all |
| Bear bump | `bump(type)` | `engine` 899 (`bumpCount < 3`) | New | P2 | `1.5s` all |
| Bear spawn (falling) | `bearFall(type)` | `engine` 789 | New | P2 | — |
| Bear landing | `bearDrop(type)` | `engine` 824 | Change | P2 | — |
| Dog bark | `bark()` | `engine` 992 (before `clickBear`) | New | P2 | `0.8s` all dogs |
| Truck sent | `truck()` | `engine` 580 | Keep | P2 | — |
| Plane sent | `plane()` | `engine` 611 | Keep | P2 | — |
| Plane landed + crates | `planeLand()` | `engine` 776 (replaces `collect`) | Change | P2 | — |
| Cash upgrade (truck/store) | `levelUpgrade(key, level)` | `engine` 497 | Change | P2 | — |
| Mill built | `build(fid)` | `engine` 417 | Change | P2 | — |
| Mill upgraded | `upgrade(f.level)` | `engine` 477 | Change | P2 | — |
| Star Shop purchase | `starBuy(id)` | `App` 301 (*outside updater!*) | Change | P2 | — |
| Animal bought | `buy(type)` | `engine` 329 | Change | P2 | `0.15s` all |
| Level / Endless start | `levelStart()` | `App` 176 (replaces `click`) | Change | P2 | — |
| Tap bear | `cageHit(progress, byDog)` | `engine` 398 | Change | P3 | `70ms`, 2 voices |
| Collect item | `collect(itemId, combo, fromCat)` | `engine` 351 | Change | P3 | `60ms`, 3 voices |
| Water grass | `splash()` | `engine` 295 | Keep | P3 | `0.12s`, 2 voices |
| Refill start | `wellRefill()` | `engine` 312 | Keep | P3 | — |
| Refill done | `wellFull()` | `engine` 633 (replaces `splash`) | Change | P3 | — |
| Mill start | `factoryStart(fid)` | `engine` 455 | Change | P3 | `0.15s`, 2 voices |
| Mill finish | `factoryDone(fid)` | `engine` 720 | Change | P3 | `0.30s` all, 2 voices |
| Animal produce | `pop(type)` | `engine` 1081 | Keep | P3 | `0.35s` all, 2 voices |
| Refusals | `error(reason)` | `engine` 286, 303, 322, 344, 411, 440, 471; `Title` 338 | Change | P3 | `0.4–0.6s`, 1 voice |
| Mill queue add | `factoryQueue(fid)` | `engine` 459 (replaces `click`) | Change | P4 | `0.10s` |
| Queue full | `error('queue')` | `engine` 427 | New | P4 | `0.5s` |
| Cat kick | `kick()` | `engine` 375 | Keep | P4 | `0.25–0.4s` all cats |
| Store bounce (full) | `bounce()` | `engine` 680–688 | New | P4 | `1.0s` all |
| Hungry crossing | `hungry(type)` | `engine` 1005 (`<38%`, re-arm `>50%`) | New | P3 | `8s`/animal, `2.5s` all |
| Eat grass | `eat(type)` | `engine` 1052 | New | P5 | `0.5–3.0s` all, 1 voice |
| Bear step | `bearStep()` | `engine` 873 (every 2nd puff) | New | P5 | `0.35s` all, 1 voice |
| Auto-Well tick | `autoWater()` | `engine` 654 | New | P5 | `5.0s` |
| Open window | `open(kind)` | `App` 343–344, 448, 531, 572–574, 659 | Change | P4 | `0.10s` |
| Close window | `close()` | `App` 276, 352, 356, 649*, 660, 672*, 677 | New | P4 | `0.10s` (*skip after Send/Order) |
| Crate load / unload | `crate(up)` | `Modals` 194, 202, 215, 223, 276 | New | P4 | `60ms` |
| Plane `+ / - / Clear` | `tick(up)` | `Modals` 519, 535 | New | P4 | `60ms` |
| Pause / Resume | `pause(on)` | `App` 287, 391, 439, 561 | New | P4 | `0.10s` |
| Unmute | `click()` after unmute | `App` 280, 312 | New | P4 | — |
| Rain on / off | ambience bus | change in `isSunshower` (`Board` 197) | New | Bed | `1s` in / `1.5s` out |

---

## 9. Mixing, Mobile Audio, Accessibility & Format Rules

1. **One Audio Graph (Mixer + Limiter):**
   - Route every sound through **`sfx` / `ui` / `ambience` (and optional `music`) bus gains → `master` gain → `DynamicsCompressorNode` (ceiling `-3 to -6 dBFS`) → `ctx.destination`**. Never connect oscillators straight to `destination`.
   - Mute ramps `master` gain to `0` in `~30ms` and stops loops immediately.
2. **Voice Cap & Same-Tick Coalescing:**
   - Count **sounds** (not oscillators): max **8–10 on desktop**, **5–8 on phones** (reserve 2 for P1/P2).
   - Sub-limits: Animals `2`, Mills `2`, Collect `3`, Bears `2`, UI `1`, Loops `4` (2 mills + 1 vehicle + 1 ambience).
   - Merge identical sounds within `50ms`. When full, discard new P3–P5 sounds (never queue) or fade out oldest lowest-priority sound over `20ms`; never steal P1.
3. **Ducking & Child-Safe Loudness:**
   - Default master volume **`70%`**, start peak around **`0.3–0.4`** (not `0.85`!) so headphones are gentle for ages 3–5.
   - Duck `ambience` by **`-8 dB`** and P3–P5 by **`-4 dB`** for `0.4s` under P1 sounds (`win`, `lose`, `bearCaged`).
   - Minimum `5ms` attack; avoid harsh sawtooth waves (`error`, `lose`) and harsh `2–5 kHz` spikes.
4. **Loop Fades & Clean State Transitions:**
   - Fade loops **in over `200–500ms`** and **out over `50–200ms`** before `stop()`. Never cut at full volume.
   - Stop loops on: `manualPaused || modal || mobileMenuOpen`, `status === 'won' || 'lost'`, leaving/restarting to map, mute, and tab hidden (`visibilitychange` / `pagehide` on **any** screen, including Map). Keep `AudioContext` alive during in-level Pause/modals so UI sounds keep playing; only call `suspend()` when hidden!
5. **iOS / Mobile Unlock & Silent Switch:**
   - Call `unlockAudio()` on **`pointerup`, `touchend`, `click`, and `keydown`** (capture phase) so silent taps like **Resume** also restore audio after a phone call (`suspended` **and** iOS `interrupted`). Do **not** rely on `pointerdown` alone (not a user activation on touch).
   - Keep iOS default `ambient` audio session so the **hardware silent switch** mutes the game and lets background music keep playing. Add a small note in settings/help: *"No sound? Check the silent switch on your iPhone."*
6. **Saved Settings & Toggles:**
   - Keep `farmfrency_muted`. When adding ambience/music, ship separate saved switches: **Sounds** (`farmfrency_sfx_vol`), **Nature** (`farmfrency_amb_vol`), and **Music** (`farmfrency_music_vol`), with Nature/Music defaulting low.
   - **Reset Save** must **not** erase sound settings.
   - Add a **Mute button on the Village Map** (touch players currently have no map mute control).
7. **Visual Parity & Optional Haptics:**
   - Every key sound needs a visual partner (hungry badge, item blink, bear bar, smoke, goal tick, **plus store shake/flash on full-store item tap**).
   - Optional haptics (Android Chrome only — guard with `navigator.vibrate?.(...)`, own toggle): `15ms` on bear tap, `[30, 40, 30]` on bear caged. iOS Safari does not support `vibrate()`.
   - Optional stereo panning via `StereoPannerNode` (Safari 14.1+), clamped to `±0.5` (must still sound balanced in mono).
8. **File Format & Licensing:**
   - **Tier 1 recommended:** Pure upgraded **procedural Web Audio** (filtered noise bursts + shaped envelopes + subtle reverb) — zero downloads, instant load, zero licence issues.
   - **If adding audio files:** Mono, 44.1 kHz, **`.mp3` or `.m4a` (AAC)** as the single safe cross-browser format (or `.ogg` Opus/Vorbis with `.mp3` fallback for Safari older than 18.4; note Web Audio `decodeAudioData()` is the playback API, not a format). Keep SFX `<30 KB`, loops `<150 KB`, total `<600 KB`, **CC0 / owned / licensed only** with a `CREDITS` file, and fall back to procedural tones if a file fails to load.

---

## 10. Suggested Implementation Order

1. **Foundation & Tier 1 (Biggest Feel Jump):** Audio graph (`master` + compressor + voice cap + `unlockAudio()`), drop queued tones while suspended, fix `starBuy` updater & `M` repeat, add Map Mute button, soften `error`/`lose` waveforms, pentatonic combo `collect`, `truck` (horn + engine + cash-scaled register), `plane` (takeoff + panned flyover + shared landing whistle), `splash`/`wellRefill`/`wellFull`, rising `cageHit`, and Gold/Silver/Bronze `win` fanfares.
2. **Tier 2 (Personality & Missing Events):** Short vocalizations for all **6 animals**, **4 bear** species grunts, `bark`, `bump`/`fled`/`starved`, **11 mill** start/finish signatures, `build`, `queue`, `goalDone`, `crate`, `tick`, `pause`, `open`/`close`, and `autoWater`.
3. **Tier 3 (Ambience Polish):** Soft meadow breeze/birds bed, `isSunshower`-driven drizzle loop (`1s` in / `1.5s` out), top-2 mill working loops (`-24 dB`), and subtle `bearStep`.

---

## 11. QA Test Checklist

- [ ] Every row in Section 8 fires **exactly once** per action (both dev `StrictMode` and production build).
- [ ] Mute cuts sound immediately (including active loops & fanfares), persists across reload, and unmuting works without reload.
- [ ] Pause, Space (held & tapped), every modal, and mobile drawer stop loops while UI sounds remain crisp.
- [ ] Hide tab during rain, plane flight, and victory fanfare: silence immediately, **no sound burst** on return.
- [ ] Real **iPhone Safari** & **Android Chrome**: first tap, phone call interruption + Resume, lock screen, headphones unplugged, silent switch.
- [ ] Leave to Map, Replay, and Next Level mid-loop: zero lingering loops.
- [ ] Level 90 (11 mills, extra animals, 2 bears) for 5 min: zero clipping, voice cap held, FPS unchanged.
- [ ] Store full + 10 fast item taps: ≤1 knock per `0.6s`, **plus** visible store feedback.
- [ ] Drop below a money goal and earn it back: goal chime plays **once**.
- [ ] Endless mode: no win fanfare; defeat cue works.
- [ ] Play a full level muted: no critical cue missed.
- [ ] Full-volume headphone check with parent & child: nothing harsh or startling.
