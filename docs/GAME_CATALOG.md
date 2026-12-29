## 1. Animals (producers, helpers, guards)

| ID | Animal | Role | Cost | Product / behavior | Key stats |
|---|---|---:|---:|---|---|
| `chicken` | Chicken | Producer | $100 | Egg (`egg`) | Produce every 6.2s; hunger rate 4.5/s; speed 44; size 44 |
| `pig` | Pig | Producer | $500 | Meat (`meat`) | 7.5s; 5.0/s; speed 38; size 54 |
| `cow` | Cow | Producer | $1,500 | Milk (`milk`) | 8.5s; 5.5/s; speed 34; size 62 |
| `ostrich` | Ostrich | Producer | $3,000 | Feather (`feather`) | 9.2s; 5.2/s; speed 52; size 60 |
| `cat` | Cat | Helper | $400 | Collects items | Speed 96; size 40 |
| `dog` | Dog | Guard | $900 | Chases bears | Speed 106; size 44 |

Producer stat order: produce interval, hunger rate, speed, size. `size` and `speed` are the values defined in `data.js`.

## 2. Predators (bears)

| ID | Bear | Clicks to cage | Speed | Caged item sell price |
|---|---|---:|---:|---:|
| `panda` | Panda | 5 | 28 | $120 |
| `grizzly` | Grizzly | 7 | 34 | $220 |
| `blackBear` | Black Bear | 9 | 40 | $350 |
| `whiteBear` | White Bear | 11 | 45 | $550 |

## 3. Shop Upgrades

Star costs are listed by level (Lv 1–4); Lv 1 costs 0 stars.

| ID / upgrade | Star costs | Lv 1 → Lv 4 stats |
|---|---|---|
| `well` — Well Pump | 0 / 1 / 2 / 4 | Water capacity 5 / 8 / 12 / 16; refill cost $20 / $15 / $10 / $0; auto-water: no / no / no / yes |
| `warehouse` — Warehouse | 0 / 1 / 2 / 4 | Capacity 12 / 20 / 30 / 44 |
| `truck` — Market Truck | 0 / 1 / 2 / 4 | Trip time 10 / 7.5 / 5.5 / 4s; capacity 8 / 14 / 20 / 28 |
| `plane` — Cargo Plane | 0 / 1 / 2 / 4 | Trip time 10 / 7.5 / 5.5 / 4s; capacity 6 / 10 / 15 / 22 |
| `cage` — Iron Cage | 0 / 1 / 2 / 4 | Click power 1 / 1.5 / 2 / 3 |

## 4. Farm Infrastructure & Environment

- **Well** (`well` upgrade): Water capacity, refill price, and auto-water are governed by Well Pump level (see upgrades).
- **Grass Meadow**: `PLAY_AREA.meadow` is x=185, y=128, w=630, h=355; 10 columns × 6 rows. The center 4×2 cells start at grass 90; other cells start at 0. Watering hydrates a patch around a clicked cell.
- **Warehouse** (`warehouse`): stores goods and caged bears; capacity is measured using each item’s `size`.
- **Market Truck** (`truck`): sells goods from the warehouse; trip time and cargo capacity are upgrade stats above.
- **Cargo Plane** (`plane`): imports goods from town; trip time and import capacity are upgrade stats above. Plane import IDs: `flour`, `spices`, `packageBox`, `hat`, `cloth`.

## 5. Factories

Upgrade costs are the listed array for upgrades beyond the initial build; the first entry is `0`.

| Chain | ID — name | Inputs → output | Build cost | Upgrade costs | Process time |
|---|---|---|---:|---:|---:|
| Egg | `powderPlant` — Powder Plant | `egg` → `eggPowder` | $150 | 0 / 220 / 400 | 4.5s |
| Egg | `bakery` — Bakery | `eggPowder` → `cupcake` | $300 | 0 / 350 / 650 | 5.5s |
| Egg | `confectionery` — Confectionery | `cupcake`, `flour` → `cake` | $500 | 0 / 550 / 900 | 6.5s |
| Meat | `meatCutter` — Meat Cutter | `meat` → `bacon` | $450 | 0 / 500 / 850 | 5.2s |
| Meat | `smokehouse` — Smokehouse | `bacon`, `spices` → `smokedBacon` | $900 | 0 / 800 / 1,300 | 6.0s |
| Meat | `packingPlant` — Packing Plant | `smokedBacon`, `packageBox` → `packedMeat` | $1,500 | 0 / 1,200 / 1,900 | 6.8s |
| Milk | `separator` — Separator | `milk` → `butter` | $650 | 0 / 600 / 1,000 | 5.5s |
| Milk | `cheeseFactory` — Cheese Mill | `butter` → `cheese` | $1,100 | 0 / 900 / 1,400 | 6.5s |
| Feather | `fanFactory` — Fan Factory | `feather` → `fan` | $1,200 | 0 / 1,000 / 1,600 | 5.8s |
| Feather | `hatStudio` — Hat Studio | `fan`, `hat` → `featheredHat` | $2,200 | 0 / 1,600 / 2,400 | 6.8s |
| Feather | `atelier` — Atelier | `featheredHat`, `cloth` → `costume` | $3,500 | 0 / 2,200 / 3,200 | 7.5s |

## 6. Items / Foods & Goods

Prices below are sell prices; imported goods also show their plane purchase price. Item sizes are warehouse-space units.

### Raw Animal Products

| ID | Item | Sell | Size |
|---|---|---:|---:|
| `egg` | Egg | $10 | 1 |
| `meat` | Meat | $50 | 1 |
| `milk` | Milk | $100 | 2 |
| `feather` | Feather | $300 | 2 |

### Processed Foods & Goods (by chain)

| Chain | ID — item | Sell | Size |
|---|---|---:|---:|
| Egg | `eggPowder` — Egg Powder | $25 | 1 |
| Egg | `cupcake` — Cupcake | $65 | 1 |
| Egg | `cake` — Cake | $200 | 2 |
| Meat | `bacon` — Bacon | $120 | 1 |
| Meat | `smokedBacon` — Smoked Bacon | $280 | 2 |
| Meat | `packedMeat` — Packed Meat | $520 | 2 |
| Milk | `butter` — Butter | $200 | 2 |
| Milk | `cheese` — Cheese | $380 | 2 |
| Feather | `fan` — Fan | $550 | 2 |
| Feather | `featheredHat` — Feathered Hat | $980 | 3 |
| Feather | `costume` — Costume | $1,650 | 3 |

### Imported Goods (via Plane)

| ID | Item | Buy | Sell | Size |
|---|---|---:|---:|---:|
| `flour` | Flour | $20 | $10 | 1 |
| `spices` | Spices | $40 | $20 | 1 |
| `packageBox` | Package | $60 | $30 | 1 |
| `hat` | Plain Hat | $100 | $50 | 1 |
| `cloth` | Cloth | $150 | $75 | 1 |

### Caged Bear Items

| ID | Item | Sell | Size |
|---|---|---:|---:|
| `panda` | Panda Bear | $120 | 2 |
| `grizzly` | Grizzly Bear | $220 | 3 |
| `blackBear` | Black Bear | $350 | 3 |
| `whiteBear` | White Bear | $550 | 4 |

## 7. Game Modes & Progression

- **Campaign Levels:** 12 (`LEVELS`, IDs 1–12).
- **Endless Meadow:** `ENDLESS_LEVEL`, ID `0`; all animals, factories, and plane imports unlocked; no goals (`goals: []`).
- **Medals / Stars:** Levels set `goldTime` and `silverTime`; the engine assigns a medal on a win. Shop upgrades are bought with stars, with costs 0 / 1 / 2 / 4 across levels 1–4.