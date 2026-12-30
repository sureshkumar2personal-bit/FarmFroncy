# FarmFroncy — Asset Completion Checklist

Tracks every visual asset in the project.
- `- [x]` = Finished custom asset saved in `public/assets/` and wired into the game.
- `- [ ]` = Not yet replaced with final custom art (currently uses temporary SVG placeholder or not built yet).

> **Progress:** **60 / 60** completed 🎉

---

## Animals (6 / 6)
- [x] Chicken — `public/assets/animals/chicken.png`, `chicken.svg`, `ChickenRig.jsx`
- [x] Pig — `public/assets/animals/pig.png`, `pig.svg`, `PigRig.jsx`
- [x] Cow — `public/assets/animals/cow.png`, `cow.svg`, `CowRig.jsx`
- [x] Ostrich — `public/assets/animals/ostrich.png`, `ostrich.svg`, `OstrichRig.jsx` (8-layer pure-vector ostrich, 0 duplicates, `#262122` contour strokes, bipedal stride, 2-segment S-neck grass pecking, plume/wing ruffle)
- [x] Cat — `public/assets/animals/cat.png`, `cat.svg`, `CatRig.jsx` (7-layer pure-vector helper cat, 0 duplicates, diagonal trot/sprint)
- [x] Dog (`public/assets/animals/dog.png`, `public/assets/animals/dog.svg`, `src/components/DogRig.jsx`)

## Predators / Bears (4 / 4)
- [x] Panda — `public/assets/bears/panda.png`
- [x] Grizzly — `public/assets/bears/grizzly.png`
- [x] Black Bear — `public/assets/bears/black-bear.png`
- [x] White Bear (Polar) — `public/assets/bears/white-bear.png`

## Factories / Mills (11 / 11)
### Egg Chain (3 / 3)
- [x] Powder Plant — `public/assets/factories/powder-plant.png`, `PowderPlantRig.jsx` (purple open-front stall, sequential queue, lime-green thermometer, smooth bounce)
- [x] Bakery — `public/assets/factories/bakery.png`, `BakeryRig.jsx` (warm orange `#e67e22` brick-oven stall, cupcake gable sign, glowing oven, chimney smoke)
- [x] Confectionery — `public/assets/factories/confectionery.png`, `ConfectioneryRig.jsx` (bright pink `#ec407a` cake boutique, striped awning, cake gable sign, glowing pastry oven & chimney smoke)

### Meat Chain (3 / 3)
- [x] Meat Cutter — `public/assets/factories/meat-cutter.png`, `MeatCutterRig.jsx` (butcher-red `#ef5350` workshop, Bacon gable sign, spinning grinder highlight & chimney smoke)
- [x] Smokehouse — `public/assets/factories/smokehouse.png`, `SmokehouseRig.jsx` (smoky wood-brown `#8d6e63` timber cabin, Smoked Bacon gable sign, glowing firebox & chimney smoke)
- [x] Packing Plant — `public/assets/factories/packing-plant.png`, `PackingPlantRig.jsx` (violet-purple `#ab47bc` packaging stall, conveyor press highlight, Packed Meat gable sign & chimney smoke)

### Milk Chain (2 / 2)
- [x] Separator — `public/assets/factories/separator.png`, `SeparatorRig.jsx` (sky-blue `#42a5f5` dairy creamery, Butter gable sign, spinning crank highlight & chimney smoke)
- [x] Cheese Mill — `public/assets/factories/cheese-mill.png`, `CheeseMillRig.jsx` (cheddar-gold `#fbc02d` artisan cheese house, Cheese gable sign, spinning screw press highlight & chimney smoke)

### Feather Chain (3 / 3)
- [x] Fan Factory — `public/assets/factories/fan-factory.png`, `FanFactoryRig.jsx` (teal `#26a69a` workshop, Fan gable sign, spinning crank wheel & chimney smoke)
- [x] Hat Studio — `public/assets/factories/hat-studio.png`, `HatStudioRig.jsx` (indigo `#5c6bc0` boutique, Feathered Hat gable sign, spinning flywheel & chimney smoke)
- [x] Atelier — `public/assets/factories/atelier.png`, `AtelierRig.jsx` (magenta-pink `#ec407a` tailor boutique, Costume gable sign, spinning drive wheel & chimney smoke)

## Farm Infrastructure & Environment (6 / 6)
- [x] Grass Meadow / Scalloped Clearing Background — `public/assets/environment/meadow-bg.jpg`
- [x] Grass Blade Tufts & Daisies — `public/assets/environment/grass-tuft.png`
- [x] Well — `public/assets/environment/well.png` (wooden log well, animated `2.4s` pump, blue thermometer, empty coin badge & red arrow)
- [x] Warehouse / Store — `public/assets/environment/warehouse.png` (open-front log-roof shed, stacks stored goods, segmented capacity bar)
- [x] Market Truck — `public/assets/environment/truck.png` (bright red delivery truck, yellow banner, sky-blue windshield, facing flip & driving bounce)
- [x] Cargo Plane — `public/assets/environment/plane.png` (bright blue fuselage, red tail, yellow wings, facing flip & propeller spin shimmer)

## Raw Animal Products (4 / 4)
- [x] Egg — `public/assets/items/egg.png` (glossy cream egg, crisp warm-brown outline, wired via `ITEM_IMAGES`)
- [x] Meat — `public/assets/items/meat.png` (marbled red steak cut with bone center, wired via `ITEM_IMAGES`)
- [x] Milk — `public/assets/items/milk.png` (white glass milk bottle, sky-blue cap & label, wired via `ITEM_IMAGES`)
- [x] Feather — `public/assets/items/feather.png` (bright cyan/aqua plume feather with white shaft, wired via `ITEM_IMAGES`)

## Processed Foods & Goods (11 / 11)
### Egg Chain
- [x] Egg Powder — `public/assets/items/egg-powder.png`
- [x] Cupcake — `public/assets/items/cupcake.png`
- [x] Cake — `public/assets/items/cake.png`

### Meat Chain
- [x] Bacon — `public/assets/items/bacon.png`
- [x] Smoked Bacon — `public/assets/items/smoked-bacon.png`
- [x] Packed Meat — `public/assets/items/packed-meat.png`

### Milk Chain
- [x] Butter — `public/assets/items/butter.png`
- [x] Cheese — `public/assets/items/cheese.png`

### Feather Chain
- [x] Fan — `public/assets/items/fan.png`
- [x] Feathered Hat — `public/assets/items/feathered-hat.png`
- [x] Costume — `public/assets/items/costume.png`

## Imported Goods (5 / 5)
- [x] Flour — `public/assets/items/flour.png`
- [x] Spices — `public/assets/items/spices.png`
- [x] Package — `public/assets/items/package-box.png`
- [x] Plain Hat — `public/assets/items/hat.png`
- [x] Cloth — `public/assets/items/cloth.png`

## Caged Bears (4 / 4)
*(Warehouse cage item sprites — reuse `BEAR_IMAGES` behind crisp steel-gray iron cage bars + top lock ring)*
- [x] Panda Bear (Caged) — `BEAR_IMAGES.panda` + iron cage overlay in `Icons.jsx`
- [x] Grizzly Bear (Caged) — `BEAR_IMAGES.grizzly` + iron cage overlay in `Icons.jsx`
- [x] Black Bear (Caged) — `BEAR_IMAGES.blackBear` + iron cage overlay in `Icons.jsx`
- [x] White Bear (Caged) — `BEAR_IMAGES.whiteBear` + iron cage overlay in `Icons.jsx`

## Shop Upgrade Icons (5 / 5)
- [x] Well Pump — `public/assets/ui/well-pump.png`
- [x] Warehouse — `public/assets/ui/warehouse.png`
- [x] Market Truck — `public/assets/ui/truck.png`
- [x] Cargo Plane — `public/assets/ui/plane.png`
- [x] Iron Cage — `public/assets/ui/iron-cage.png`

## UI Badges & Icons (4 / 4)
- [x] Star — `public/assets/ui/star.png` (dimmed desaturated when unfilled)
- [x] Gold Medal — `public/assets/ui/gold-medal.png`
- [x] Silver Medal — `public/assets/ui/silver-medal.png`
- [x] Bronze Medal — `public/assets/ui/bronze-medal.png`

---

## Summary Table

| Category | Done | Remaining | Total |
|---|---:|---:|---:|
| Animals | 6 | 0 | 6 |
| Predators (Bears) | 4 | 0 | 4 |
| Factories / Mills | 11 | 0 | 11 |
| Infrastructure & Environment | 6 | 0 | 6 |
| Raw Animal Products | 4 | 0 | 4 |
| Processed Foods & Goods | 11 | 0 | 11 |
| Imported Goods | 5 | 0 | 5 |
| Caged Bears | 4 | 0 | 4 |
| Shop Upgrade Icons | 5 | 0 | 5 |
| UI Badges & Icons | 4 | 0 | 4 |
| **Total** | **60** | **0** | **60** |
