## Priority 1 — Core gameplay animals & egg/meat mills

- [ ] **Pig** — `public/assets/animals/pig.svg` → `src/components/PigRig.jsx` (cutout `pig.png` exists)
- [ ] **Cow** — `public/assets/animals/cow.png` → `public/assets/animals/cow.svg` → `src/components/CowRig.jsx`
- [ ] **Powder Plant** — `public/assets/factories/powder-plant.png` → `public/assets/factories/powder-plant.svg` → `src/components/PowderPlantRig.jsx`
- [ ] **Bakery** — `public/assets/factories/bakery.png` → `public/assets/factories/bakery.svg` → `src/components/BakeryRig.jsx`
- [ ] **Confectionery** — `public/assets/factories/confectionery.png` → `public/assets/factories/confectionery.svg` → `src/components/ConfectioneryRig.jsx`
- [ ] **Meat Cutter** — `public/assets/factories/meat-cutter.png` → `public/assets/factories/meat-cutter.svg` → `src/components/MeatCutterRig.jsx`
- [ ] **Smokehouse** — `public/assets/factories/smokehouse.png` → `public/assets/factories/smokehouse.svg` → `src/components/SmokehouseRig.jsx`
- [ ] **Packing Plant** — `public/assets/factories/packing-plant.png` → `public/assets/factories/packing-plant.svg` → `src/components/PackingPlantRig.jsx`

## Priority 2 — Remaining animals, bears, milk/feather mills

- [ ] **Ostrich** — `public/assets/animals/ostrich.png` → `public/assets/animals/ostrich.svg` → `src/components/OstrichRig.jsx`
- [ ] **Cat** — `public/assets/animals/cat.png` → `public/assets/animals/cat.svg` → `src/components/CatRig.jsx`
- [ ] **Dog** — `public/assets/animals/dog.png` → `public/assets/animals/dog.svg` → `src/components/DogRig.jsx`
- [ ] **Panda** — `public/assets/bears/panda.png` → `public/assets/bears/panda.svg` → `src/components/PandaRig.jsx`
- [ ] **Grizzly** — `public/assets/bears/grizzly.png` → `public/assets/bears/grizzly.svg` → `src/components/GrizzlyRig.jsx`
- [ ] **Black Bear** — `public/assets/bears/black-bear.png` → `public/assets/bears/black-bear.svg` → `src/components/BlackBearRig.jsx`
- [ ] **White Bear** — `public/assets/bears/white-bear.png` → `public/assets/bears/white-bear.svg` → `src/components/WhiteBearRig.jsx`
- [ ] **Separator** — `public/assets/factories/separator.png` → `public/assets/factories/separator.svg` → `src/components/SeparatorRig.jsx`
- [ ] **Cheese Mill** — `public/assets/factories/cheese-mill.png` → `public/assets/factories/cheese-mill.svg` → `src/components/CheeseMillRig.jsx`
- [ ] **Fan Factory** — `public/assets/factories/fan-factory.png` → `public/assets/factories/fan-factory.svg` → `src/components/FanFactoryRig.jsx`
- [ ] **Hat Studio** — `public/assets/factories/hat-studio.png` → `public/assets/factories/hat-studio.svg` → `src/components/HatStudioRig.jsx`
- [ ] **Atelier** — `public/assets/factories/atelier.png` → `public/assets/factories/atelier.svg` → `src/components/AtelierRig.jsx`

## Priority 3 — Goods, vehicles, UI badges

- [ ] **Raw products** — `public/assets/products/egg.png`, `meat.png`, `milk.png`, `feather.png` → matching `.svg` files → `src/components/EggRig.jsx`, `MeatRig.jsx`, `MilkRig.jsx`, `FeatherRig.jsx`
- [ ] **Processed goods** — `public/assets/products/egg-powder.png`, `cupcake.png`, `cake.png`, `bacon.png`, `smoked-bacon.png`, `packed-meat.png`, `butter.png`, `cheese.png`, `fan.png`, `feathered-hat.png`, `costume.png` → matching `.svg` files → corresponding `EggPowderRig.jsx`, `CupcakeRig.jsx`, `CakeRig.jsx`, `BaconRig.jsx`, `SmokedBaconRig.jsx`, `PackedMeatRig.jsx`, `ButterRig.jsx`, `CheeseRig.jsx`, `FanRig.jsx`, `FeatheredHatRig.jsx`, `CostumeRig.jsx`
- [ ] **Imported goods** — `public/assets/products/flour.png`, `spices.png`, `package.png`, `plain-hat.png`, `cloth.png` → matching `.svg` files → corresponding `FlourRig.jsx`, `SpicesRig.jsx`, `PackageRig.jsx`, `PlainHatRig.jsx`, `ClothRig.jsx`
- [ ] **Caged bears** — `public/assets/bears/panda-caged.png`, `grizzly-caged.png`, `black-bear-caged.png`, `white-bear-caged.png` → matching `.svg` files → corresponding `PandaCagedRig.jsx`, `GrizzlyCagedRig.jsx`, `BlackBearCagedRig.jsx`, `WhiteBearCagedRig.jsx`
- [ ] **Vehicles & infrastructure** — `public/assets/environment/well.png`, `grass-patch.png`, `warehouse.png`, `market-truck.png`, `cargo-plane.png` → matching `.svg` files → corresponding `WellRig.jsx`, `GrassPatchRig.jsx`, `WarehouseRig.jsx`, `MarketTruckRig.jsx`, `CargoPlaneRig.jsx`
- [ ] **UI badges** — `public/assets/ui/star.png`, `gold-medal.png`, `silver-medal.png`, `bronze-medal.png` → matching `.svg` files → corresponding `StarRig.jsx`, `GoldMedalRig.jsx`, `SilverMedalRig.jsx`, `BronzeMedalRig.jsx`

**Chicken is complete:** `chicken.png` → `chicken.svg` → `ChickenRig.jsx`. **Pig has only its cutout:** `pig.png`; its SVG and rig remain. Filenames and component names above follow the pipeline’s `<category>/<id>` and `<Name>Rig.jsx` convention; the docs don’t specify exact slugs for every entry.