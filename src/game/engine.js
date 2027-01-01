import {
  PLAY_AREA,
  ITEMS,
  ANIMALS,
  BEAR_TYPES,
  FACTORIES,
  FACTORY_ORDER,
  SHOP_UPGRADES,
} from './data.js';
import { sfx } from './sound.js';

let nextUid = 1;
const uid = (prefix) => `${prefix}_${nextUid++}`;

export function getShopStats(upgrades, key) {
  const lvl = Math.max(1, Math.min(SHOP_UPGRADES[key].maxLevel, upgrades[key] || 1));
  return SHOP_UPGRADES[key].stats[lvl - 1];
}

export function getWarehouseUsed(warehouse) {
  let used = 0;
  for (const [itemId, count] of Object.entries(warehouse)) {
    if (count > 0 && ITEMS[itemId]) {
      used += count * ITEMS[itemId].size;
    }
  }
  return used;
}

export function createInitialGameState(level, upgrades) {
  const wellStats = getShopStats(upgrades, 'well');
  const totalCells = PLAY_AREA.grassCols * PLAY_AREA.grassRows;
  const grass = Array.from({ length: totalCells }, (_, i) => {
    const col = i % PLAY_AREA.grassCols;
    const row = Math.floor(i / PLAY_AREA.grassCols);
    // Start with a cozy tuft of grass in the middle so animals can eat right away!
    const inCenter = col >= 3 && col <= 6 && row >= 2 && row <= 3;
    return inCenter ? 90 : 0;
  });

  const meadow = PLAY_AREA.meadow;
  const animals = [];
  for (const [type, count] of Object.entries(level.startAnimals || {})) {
    for (let i = 0; i < count; i++) {
      animals.push(spawnAnimalObj(type, meadow));
    }
  }

  const factories = {};
  for (const fid of FACTORY_ORDER) {
    factories[fid] = {
      id: fid,
      level: level.startFactories.includes(fid) ? 1 : 0,
      processing: false,
      timer: 0,
      duration: FACTORIES[fid].processTime,
      batchCount: 0,
      queue: 0,
      popTimer: 0,
    };
  }

  const bearTimers = (level.bears || []).map((b) => ({
    type: b.type,
    interval: b.interval,
    nextAt: b.firstAt,
  }));

  return {
    level,
    upgrades: { ...upgrades }, // Copy: in-level cash upgrades must never reach the save
    elapsed: 0,
    paused: false, // Simulation frozen (Pause screen, open window or mobile drawer)
    pauseScreen: false, // Only the real Pause screen; open windows leave this false
    status: 'playing', // 'playing' | 'won' | 'lost'
    money: level.startMoney,
    water: wellStats.maxWater,
    maxWater: wellStats.maxWater,
    refillCost: wellStats.refillCost,
    autoWater: wellStats.autoWater,
    autoWaterCooldown: 2.0,
    wellRefilling: false,
    wellRefillTimer: 0,
    wellRefillDuration: 2.4,
    wellStartWater: wellStats.maxWater,
    warehouse: {},
    warehouseCap: getShopStats(upgrades, 'warehouse').capacity,
    warehousePopTimer: 0,
    grass,
    animals,
    items: [],
    bears: [],
    bearTimers,
    factories,
    truck: {
      status: 'idle', // 'idle' | 'going' | 'returning'
      timer: 0,
      duration: getShopStats(upgrades, 'truck').tripTime,
      cargo: {},
      animalCargo: {},
      pendingCash: 0,
      popTimer: 0,
    },
    plane: {
      status: 'idle', // 'idle' | 'flying'
      timer: 0,
      duration: getShopStats(upgrades, 'plane').tripTime,
      order: {},
    },
    stats: {
      collected: {},
      bearsCaught: 0,
      earned: 0,
      itemsSold: 0,
      lostAnimals: 0,
    },
    effects: {
      floats: [],
      ripples: [],
      puffs: [],
      waterWaves: [],
      shake: 0,
    },
    medal: null,
  };
}

function spawnAnimalObj(type, meadow) {
  const def = ANIMALS[type];
  const pad = 42;
  const x = meadow.x + pad + Math.random() * (meadow.w - pad * 2);
  const y = meadow.y + pad + Math.random() * (meadow.h - pad * 2);
  return {
    uid: uid(type),
    type,
    x,
    y,
    tx: x,
    ty: y,
    facing: Math.random() > 0.5 ? 1 : -1,
    dir: Math.random() > 0.5 ? 'right' : 'left', // 'left' | 'right' | 'up' | 'down'
    turnTimer: 0,
    vx: 0,
    vy: 0,
    hunger: def.role === 'producer' ? 92 + Math.random() * 8 : 100,
    produceTimer: def.produceInterval ? def.produceInterval * (0.55 + Math.random() * 0.4) : 0,
    wanderTimer: 1 + Math.random() * 2,
    eatTimer: 0,
    stunTimer: 0,
    bumpCount: 0,
    barkCooldown: 0,
    animState: 'idle', // 'idle' | 'walk' | 'run' | 'eat' | 'stun'
    walkPhase: Math.random() * Math.PI * 2,
    producePopTimer: 0,
    stepDustTimer: 0,
  };
}

function addFloat(state, x, y, text, color = '#ffe35c') {
  state.effects.floats.push({
    id: uid('fl'),
    x,
    y,
    text,
    color,
    life: 1.05,
  });
}

function addRipple(state, x, y) {
  state.effects.ripples.push({
    id: uid('rp'),
    x,
    y,
    life: 0.55,
  });
}

function addPuff(state, x, y, color = 'rgba(218, 192, 148, 0.85)', size = 8) {
  if (state.effects.puffs.length > 36) return;
  state.effects.puffs.push({
    id: uid('pf'),
    x,
    y,
    color,
    size,
    life: 0.45,
  });
}

export function getGoalProgress(state, goal) {
  if (goal.type === 'collect') {
    return {
      current: state.stats.collected[goal.item] || 0,
      target: goal.target,
      done: (state.stats.collected[goal.item] || 0) >= goal.target,
    };
  }
  if (goal.type === 'money') {
    return {
      current: Math.floor(state.money),
      target: goal.target,
      done: state.money >= goal.target,
    };
  }
  if (goal.type === 'catchBear') {
    return {
      current: state.stats.bearsCaught,
      target: goal.target,
      done: state.stats.bearsCaught >= goal.target,
    };
  }
  return { current: 0, target: 1, done: false };
}

function cellIndexAt(x, y) {
  const m = PLAY_AREA.meadow;
  if (x < m.x || x > m.x + m.w || y < m.y || y > m.y + m.h) return -1;
  const col = Math.min(PLAY_AREA.grassCols - 1, Math.max(0, Math.floor(((x - m.x) / m.w) * PLAY_AREA.grassCols)));
  const row = Math.min(PLAY_AREA.grassRows - 1, Math.max(0, Math.floor(((y - m.y) / m.h) * PLAY_AREA.grassRows)));
  return row * PLAY_AREA.grassCols + col;
}

function cellCenter(idx) {
  const m = PLAY_AREA.meadow;
  const col = idx % PLAY_AREA.grassCols;
  const row = Math.floor(idx / PLAY_AREA.grassCols);
  const cw = m.w / PLAY_AREA.grassCols;
  const ch = m.h / PLAY_AREA.grassRows;
  return { x: m.x + (col + 0.5) * cw, y: m.y + (row + 0.5) * ch };
}

const GRASS_WATER_RADIUS = 88;
const GRASS_WAVE_DURATION = 0.42;

function getCircularBoost(dist) {
  if (dist > GRASS_WATER_RADIUS) return 0;
  const f = dist / GRASS_WATER_RADIUS;
  if (f <= 0.38) return 100;
  if (f <= 0.72) return 86;
  return 62;
}

// Schedules an outward-expanding circular water wave from (cx, cy) so grass blooms ring-by-ring.
function hydratePatch(state, cx, cy) {
  const idx = cellIndexAt(cx, cy);
  if (idx < 0) return false;
  let anyNeed = false;
  for (let i = 0; i < state.grass.length; i++) {
    const c = cellCenter(i);
    const boost = getCircularBoost(Math.hypot(c.x - cx, c.y - cy));
    if (boost > 0 && state.grass[i] < boost) {
      anyNeed = true;
      break;
    }
  }
  if (!anyNeed) return false;
  // Center cell starts sprouting immediately so feedback feels instant!
  if (state.grass[idx] < 100) state.grass[idx] = 100;
  if (!state.effects.waterWaves) state.effects.waterWaves = [];
  state.effects.waterWaves.push({
    cx,
    cy,
    r: 0,
    maxR: GRASS_WATER_RADIUS,
    duration: GRASS_WAVE_DURATION,
    age: 0,
  });
  return true;
}

export function spawnItem(state, itemId, x, y, life = 28, isImport = false) {
  const m = PLAY_AREA.meadow;
  const clampedX = Math.max(m.x + 24, Math.min(m.x + m.w - 24, x));
  const clampedY = Math.max(m.y + 24, Math.min(m.y + m.h - 24, y));
  state.items.push({
    uid: uid('it'),
    itemId,
    x: clampedX,
    y: clampedY,
    vy: -65,
    z: isImport ? 120 : 18,
    life,
    maxLife: life,
    isImport,
  });
}

// --- PLAYER ACTIONS ---

export function waterGround(state, x, y) {
  if (state.status !== 'playing' || state.paused) return;
  const idx = cellIndexAt(x, y);
  if (idx < 0) return;
  if (state.wellRefilling) {
    addFloat(state, 500, 108, 'Refilling...', '#80d8ff');
    return;
  }
  if (state.water <= 0) {
    sfx.error();
    addFloat(state, 500, 108, 'Well empty! Click Well', '#ff8a80');
    return;
  }
  const watered = hydratePatch(state, x, y);
  if (!watered) return;
  state.water = Math.max(0, state.water - 1);
  addRipple(state, x, y);
  sfx.splash();
}

export function refillWell(state) {
  if (state.status !== 'playing' || state.paused) return;
  if (state.wellRefilling) return;
  if (state.water >= state.maxWater) return;
  if (state.money < state.refillCost) {
    sfx.error();
    addFloat(state, 500, 108, `Need $${state.refillCost}`, '#ff8a80');
    return;
  }
  state.money -= state.refillCost;
  state.wellRefilling = true;
  state.wellRefillDuration = 2.4;
  state.wellRefillTimer = 2.4;
  state.wellStartWater = state.water;
  sfx.wellRefill();
  addFloat(state, 500, 108, state.refillCost > 0 ? `-$${state.refillCost} Refilling...` : 'Refilling...', '#80d8ff');
}

export function buyAnimal(state, type) {
  if (state.status !== 'playing' || state.paused) return;
  if (!state.level.allowedAnimals.includes(type)) return;
  const def = ANIMALS[type];
  if (!def) return;
  if (state.money < def.cost) {
    sfx.error();
    addFloat(state, 500, 140, `Need $${def.cost}!`, '#ff8a80');
    return;
  }
  state.money -= def.cost;
  const animal = spawnAnimalObj(type, PLAY_AREA.meadow);
  state.animals.push(animal);
  sfx.buy();
  addFloat(state, animal.x, animal.y - 26, `-$${def.cost} ${def.name}`, '#fff59d');
}

const WAREHOUSE_TARGET = { x: 500, y: 526 };

export function collectItem(state, itemUid, fromCat = false, atWarehouse = false) {
  if (state.status !== 'playing' || state.paused) return false;
  const idx = state.items.findIndex((it) => it.uid === itemUid);
  if (idx === -1) return false;
  const item = state.items[idx];
  const def = ITEMS[item.itemId];
  const used = getWarehouseUsed(state.warehouse);
  if (used + def.size > state.warehouseCap) {
    if (!fromCat) {
      sfx.error();
    }
    return false;
  }
  state.items.splice(idx, 1);
  state.warehouse[item.itemId] = (state.warehouse[item.itemId] || 0) + 1;
  state.stats.collected[item.itemId] = (state.stats.collected[item.itemId] || 0) + 1;
  sfx.collect();
  return true;
}

function kickItemToStore(state, item, kicker) {
  const dx = WAREHOUSE_TARGET.x - item.x;
  const dy = WAREHOUSE_TARGET.y - item.y;
  const dist = Math.hypot(dx, dy);
  item.kicked = true;
  item.kickStartX = item.x;
  item.kickStartY = item.y;
  item.kickStartZ = item.z || 0;
  item.kickTargetX = WAREHOUSE_TARGET.x + (Math.random() - 0.5) * 26;
  item.kickTargetY = WAREHOUSE_TARGET.y;
  item.kickElapsed = 0;
  item.kickDuration = Math.max(0.4, Math.min(0.72, dist / 460));
  item.kickArcHeight = Math.max(46, Math.min(96, dist * 0.28));
  item.kickSpinDir = dx >= 0 ? 1 : -1;
  item.kickAngle = 0;
  kicker.facing = dx >= 0 ? 1 : -1;
  kicker.dir = kicker.facing > 0 ? 'right' : 'left';
  kicker.kickTimer = 0.36;
  kicker.kickCooldown = 0.44;
  kicker.animState = 'kick';
  sfx.kick();
  addPuff(state, item.x - kicker.facing * 6, item.y + 6, 'rgba(255, 241, 180, 0.92)', 10);
}

export function clickBear(state, bearUid, powerMultiplier = 1) {
  if (state.status !== 'playing' || state.paused) return false;
  const bear = state.bears.find((b) => b.uid === bearUid);
  if (!bear || bear.state !== 'roaming') return false;
  const cagePower = getShopStats(state.upgrades, 'cage').clickPower * powerMultiplier;
  bear.cageProgress += cagePower;
  bear.shakeCount = (bear.shakeCount || 0) + 1;
  bear.shakeTimer = 0.22;
  const def = BEAR_TYPES[bear.type];
  if (bear.cageProgress >= def.clicksToCage) {
    bear.state = 'caged';
    bear.cageProgress = def.clicksToCage;
    state.stats.bearsCaught += 1;
    sfx.bearCaged();
    addFloat(state, bear.x, bear.y - 34, `${def.name} Caged!`, '#ffe35c');
    state.bears = state.bears.filter((b) => b.uid !== bearUid);
    spawnItem(state, bear.type, bear.x, bear.y, 40);
    return true;
  }
  sfx.cageHit();
  return true;
}

export function buildOrTriggerFactory(state, fid) {
  if (state.status !== 'playing' || state.paused) return;
  const fDef = FACTORIES[fid];
  const f = state.factories[fid];
  if (!f || !fDef) return;
  if (f.level === 0 && !state.level.allowedFactories.includes(fid)) return;

  if (f.level === 0) {
    if (state.money < fDef.buildCost) {
      sfx.error();
      addFloat(state, fDef.x, fDef.y - 24, `Need $${fDef.buildCost}`, '#ff8a80');
      return;
    }
    state.money -= fDef.buildCost;
    f.level = 1;
    sfx.upgrade();
    addFloat(state, fDef.x, fDef.y - 30, `Built ${fDef.name}!`, '#b9f6ca');
    return;
  }

  // Classic Farm Frenzy 2 sequential queueing: click to load 1 input set at a time up to f.level capacity!
  const speedMult = f.level === 1 ? 1 : f.level === 2 ? 1.35 : 1.75;
  const maxQueue = f.level;
  const currentLoad = (f.processing ? 1 : 0) + (f.queue || 0);
  if (currentLoad >= maxQueue) {
    addFloat(state, fDef.x, fDef.y - 24, `Full (${currentLoad}/${maxQueue})`, '#ffe082');
    return;
  }

  let available = Infinity;
  for (const inp of fDef.inputs) {
    available = Math.min(available, state.warehouse[inp] || 0);
  }
  if (available <= 0) {
    const missingNames = fDef.inputs
      .filter((inp) => (state.warehouse[inp] || 0) <= 0)
      .map((inp) => ITEMS[inp].name)
      .join(' + ');
    sfx.error();
    addFloat(state, fDef.x, fDef.y - 28, `Need ${missingNames}`, '#ff8a80');
    return;
  }

  for (const inp of fDef.inputs) {
    state.warehouse[inp] -= 1;
    if (state.warehouse[inp] <= 0) delete state.warehouse[inp];
  }

  if (!f.processing) {
    f.processing = true;
    f.duration = fDef.processTime / speedMult;
    f.timer = f.duration;
    f.batchCount = 1;
    sfx.factoryStart();
    addFloat(state, fDef.x, fDef.y - 24, `Making ${ITEMS[fDef.output].name}`, '#fff59d');
  } else {
    f.queue = (f.queue || 0) + 1;
    sfx.click();
    addFloat(state, fDef.x, fDef.y - 24, `Queued (${currentLoad + 1}/${maxQueue})`, '#c5e1a5');
  }
}

export function upgradeFactory(state, fid) {
  if (state.status !== 'playing' || state.paused) return;
  const fDef = FACTORIES[fid];
  const f = state.factories[fid];
  if (!f || !fDef || f.level === 0 || f.level >= 3) return;
  const cost = fDef.upgradeCosts[f.level];
  if (state.money < cost) {
    sfx.error();
    addFloat(state, fDef.x, fDef.y - 24, `Need $${cost}`, '#ff8a80');
    return;
  }
  state.money -= cost;
  f.level += 1;
  sfx.upgrade();
  addFloat(state, fDef.x, fDef.y - 30, `${fDef.name} Lv ${f.level}!`, '#80d8ff');
}

// Cash upgrades for this level only. Allowed while a window is open (state.paused),
// but not on the Pause screen or once the level is won/lost.
function buyLevelUpgrade(state, key, label, x, y) {
  if (state.status !== 'playing' || state.pauseScreen) return false;
  const def = SHOP_UPGRADES[key];
  const cur = state.upgrades[key] || 1;
  if (cur >= def.maxLevel) return false;
  const cost = def.upgradeCosts[cur];
  if (state.money < cost) {
    sfx.error();
    // Floats do not fade while the game is frozen, so don't stack them up behind a window
    if (!state.paused) addFloat(state, x, y, `Need $${cost}`, '#ff8a80');
    return false;
  }
  state.money -= cost;
  state.upgrades[key] = cur + 1;
  sfx.upgrade();
  addFloat(state, x, y, `${label} Lv ${cur + 1}!`, '#80d8ff');
  return true;
}

// A trip already under way keeps its load and timing; sendTruck reads the new stats next time.
export function upgradeTruck(state) {
  if (!buyLevelUpgrade(state, 'truck', 'Truck', 376, 480)) return false;
  state.truck.popTimer = 0.46;
  return true;
}

export function upgradeWarehouse(state) {
  if (!buyLevelUpgrade(state, 'warehouse', 'Store', WAREHOUSE_TARGET.x, WAREHOUSE_TARGET.y - 28)) return false;
  state.warehouseCap = getShopStats(state.upgrades, 'warehouse').capacity;
  state.warehousePopTimer = 0.46;
  return true;
}

export function getAnimalSellPrice(type) {
  const def = ANIMALS[type];
  if (!def || !def.cost) return 0;
  return Math.round(def.cost * 0.5);
}

export function getAnimalCargoSize(type) {
  if (type === 'cow') return 4;
  if (type === 'ostrich') return 3;
  if (type === 'pig') return 2;
  return 1;
}

export function sendTruck(state, cargo = {}, animalCargo = {}) {
  if (state.status !== 'playing' || state.truck.status !== 'idle') return false;
  const truckStats = getShopStats(state.upgrades, 'truck');
  let totalCash = 0;
  let totalItems = 0;
  let totalSize = 0;
  const actualCargo = {};
  const actualAnimals = {};

  for (const [itemId, count] of Object.entries(cargo || {})) {
    const def = ITEMS[itemId];
    if (!def || count <= 0) continue;
    const have = state.warehouse[itemId] || 0;
    const maxByCap = Math.floor((truckStats.capacity - totalSize) / def.size);
    const send = Math.min(have, count, maxByCap);
    if (send <= 0) continue;
    state.warehouse[itemId] -= send;
    if (state.warehouse[itemId] <= 0) delete state.warehouse[itemId];
    actualCargo[itemId] = send;
    totalCash += send * def.sell;
    totalItems += send;
    totalSize += send * def.size;
  }

  for (const [type, count] of Object.entries(animalCargo || {})) {
    const sellPrice = getAnimalSellPrice(type);
    const sz = getAnimalCargoSize(type);
    if (!ANIMALS[type] || sellPrice <= 0 || count <= 0) continue;
    const matchingIndices = [];
    for (let i = state.animals.length - 1; i >= 0; i--) {
      if (state.animals[i].type === type) matchingIndices.push(i);
    }
    const maxByCap = Math.floor((truckStats.capacity - totalSize) / sz);
    const send = Math.min(matchingIndices.length, count, maxByCap);
    if (send <= 0) continue;
    const removeSet = new Set(matchingIndices.slice(0, send));
    state.animals = state.animals.filter((_, idx) => !removeSet.has(idx));
    actualAnimals[type] = send;
    totalCash += send * sellPrice;
    totalItems += send;
    totalSize += send * sz;
  }

  if (totalItems === 0) return false;
  state.truck.status = 'going';
  state.truck.duration = truckStats.tripTime;
  state.truck.timer = truckStats.tripTime * 0.5;
  state.truck.cargo = actualCargo;
  state.truck.animalCargo = actualAnimals;
  state.truck.pendingCash = totalCash;
  state.stats.itemsSold += totalItems;
  sfx.truck();
  addFloat(state, 376, 480, `Shipping $${totalCash}!`, '#ffe35c');
  return true;
}

export function sendPlane(state, order) {
  if (state.status !== 'playing' || state.plane.status !== 'idle') return false;
  const planeStats = getShopStats(state.upgrades, 'plane');
  const allowed = state.level.allowedImports || [];
  let totalCost = 0;
  let totalCount = 0;
  const validOrder = {};
  for (const [itemId, count] of Object.entries(order)) {
    const def = ITEMS[itemId];
    if (!def || !def.buy || !allowed.includes(itemId) || count <= 0) continue;
    const send = Math.min(count, planeStats.capacity - totalCount);
    if (send <= 0) continue;
    validOrder[itemId] = send;
    totalCost += send * def.buy;
    totalCount += send;
  }
  if (totalCount === 0) return false;
  if (state.money < totalCost) {
    sfx.error();
    return false;
  }
  state.money -= totalCost;
  state.plane.status = 'flying';
  state.plane.duration = planeStats.tripTime;
  state.plane.timer = planeStats.tripTime;
  state.plane.order = validOrder;
  sfx.plane();
  addFloat(state, 895, 84, `Ordered -$${totalCost}`, '#80d8ff');
  return true;
}

// --- MAIN SIMULATION TICK ---

export function stepGame(state, rawDt) {
  if (state.status !== 'playing' || state.paused) return state;
  const dt = Math.min(0.08, Math.max(0, rawDt));
  const m = PLAY_AREA.meadow;

  state.elapsed += dt;
  if (state.effects.shake > 0) state.effects.shake = Math.max(0, state.effects.shake - dt * 18);

  // Well refill pump animation timer (smooth bottom→top bar fill matching 12-23-17 reference)
  if (state.wellRefilling) {
    state.wellRefillTimer -= dt;
    if (state.wellRefillTimer <= 0) {
      state.wellRefilling = false;
      state.wellRefillTimer = 0;
      state.water = state.maxWater;
      sfx.splash();
      addFloat(state, 500, 108, 'Well Full!', '#80d8ff');
    }
  }

  // Auto-water well at Lv 4
  if (state.autoWater && !state.wellRefilling) {
    state.autoWaterCooldown -= dt;
    if (state.autoWaterCooldown <= 0) {
      state.autoWaterCooldown = 2.6;
      let driest = -1;
      let minVal = 40;
      for (let i = 0; i < state.grass.length; i++) {
        if (state.grass[i] < minVal) {
          minVal = state.grass[i];
          driest = i;
        }
      }
      if (driest >= 0) {
        const c = cellCenter(driest);
        hydratePatch(state, c.x, c.y);
        addRipple(state, c.x, c.y);
        state.water = state.maxWater;
      }
    }
  }

  // Slowly decay grass (slight natural drying)
  for (let i = 0; i < state.grass.length; i++) {
    if (state.grass[i] > 0) {
      state.grass[i] = Math.max(0, state.grass[i] - dt * 0.45);
    }
  }

  // Update ground items (kicked parabolic flight into store, bounce + expiry)
  for (let i = state.items.length - 1; i >= 0; i--) {
    const it = state.items[i];
    if (it.kicked) {
      it.kickElapsed += dt;
      const u = Math.min(1, it.kickElapsed / it.kickDuration);
      const ease = 1 - Math.pow(1 - u, 1.35);
      it.x = it.kickStartX + (it.kickTargetX - it.kickStartX) * ease;
      it.y = it.kickStartY + (it.kickTargetY - it.kickStartY) * ease;
      it.z = (it.kickStartZ || 0) * (1 - u) + 4 * it.kickArcHeight * u * (1 - u);
      it.kickAngle = (it.kickAngle || 0) + dt * 680 * (it.kickSpinDir || 1);
      if (u >= 1) {
        const stored = collectItem(state, it.uid, true, true);
        if (!stored) {
          // Warehouse filled mid-flight: bounce item safely back onto meadow near the store
          it.kicked = false;
          it.kickAngle = 0;
          it.x = Math.max(m.x + 36, Math.min(m.x + m.w - 36, WAREHOUSE_TARGET.x + (Math.random() - 0.5) * 110));
          it.y = m.y + m.h - 24;
          it.z = 16;
          it.vy = -85;
        }
      }
      continue;
    }
    if (it.z > 0 || it.vy < 0) {
      it.vy += 260 * dt;
      it.z -= it.vy * dt;
      if (it.z <= 0) {
        it.z = 0;
        it.vy = Math.abs(it.vy) > 40 ? -Math.abs(it.vy) * 0.35 : 0;
      }
    }
    it.life -= dt;
    if (it.life <= 0) {
      state.items.splice(i, 1);
    }
  }

  // Update factories (sequential Farm Frenzy 2 queue: drop 1 item, then auto-start next queued item!)
  for (const f of Object.values(state.factories)) {
    if (f.popTimer > 0) f.popTimer = Math.max(0, f.popTimer - dt);
    if (!f.processing) continue;
    f.timer -= dt;
    if (f.timer <= 0) {
      f.popTimer = 0.46;
      const fDef = FACTORIES[f.id];
      const outCount = Math.max(1, f.batchCount || 1);
      for (let b = 0; b < outCount; b++) {
        const jitterX = (Math.random() - 0.5) * 20;
        const jitterY = (Math.random() - 0.5) * 16;
        spawnItem(state, fDef.output, fDef.dropX + jitterX, fDef.dropY + jitterY, 30);
      }
      sfx.factoryDone();

      if ((f.queue || 0) > 0) {
        const speedMult = f.level === 1 ? 1 : f.level === 2 ? 1.35 : 1.75;
        f.queue -= 1;
        f.duration = fDef.processTime / speedMult;
        f.timer = f.duration;
        f.batchCount = 1;
      } else {
        f.processing = false;
        f.timer = 0;
        f.batchCount = 0;
      }
    }
  }

  if (state.truck.popTimer > 0) state.truck.popTimer = Math.max(0, state.truck.popTimer - dt);
  if (state.warehousePopTimer > 0) state.warehousePopTimer = Math.max(0, state.warehousePopTimer - dt);

  // Update truck (total round trip = truckStats.tripTime: 50% going up to town, 50% returning down)
  if (state.truck.status !== 'idle') {
    state.truck.timer -= dt;
    if (state.truck.timer <= 0) {
      if (state.truck.status === 'going') {
        state.truck.status = 'returning';
        state.truck.timer = state.truck.duration * 0.5;
      } else {
        const cash = state.truck.pendingCash;
        state.money += cash;
        state.stats.earned += cash;
        state.truck.status = 'idle';
        state.truck.pendingCash = 0;
        state.truck.cargo = {};
        state.truck.animalCargo = {};
        sfx.cash();
        addFloat(state, 376, 485, `+$${cash}!`, '#ffe35c');
      }
    }
  }

  // Update plane
  if (state.plane.status === 'flying') {
    state.plane.timer -= dt;
    if (state.plane.timer <= 0) {
      state.plane.status = 'idle';
      let k = 0;
      for (const [itemId, count] of Object.entries(state.plane.order)) {
        for (let c = 0; c < count; c++) {
          const px = 620 + (k % 4) * 32 - 36;
          const py = 230 + Math.floor(k / 4) * 28;
          spawnItem(state, itemId, px, py, 90, true);
          state.stats.collected[itemId] = state.stats.collected[itemId] || 0;
          k++;
        }
      }
      state.plane.order = {};
      sfx.collect();
      addFloat(state, 640, 175, 'Cargo Delivered!', '#80d8ff');
    }
  }

  // Spawn bears from schedule
  for (const bt of state.bearTimers) {
    if (state.elapsed >= bt.nextAt) {
      bt.nextAt = state.elapsed + bt.interval * (0.9 + Math.random() * 0.25);
      // Avoid overwhelming player with more than 2 simultaneous bears
      if (state.bears.length < 2) {
        const bx = m.x + 80 + Math.random() * (m.w - 160);
        const by = m.y + 80 + Math.random() * (m.h - 160);
        state.bears.push({
          uid: uid('bear'),
          type: bt.type,
          x: bx,
          y: by,
          tx: bx,
          ty: by,
          dropZ: 240,
          state: 'falling',
          walkPhase: 0,
          landSquashTimer: 0,
          stepPuffTimer: 0,
          flipHoldTimer: 0,
          cageProgress: 0,
          shakeTimer: 0,
          actionCooldown: 1.5,
          facing: Math.random() > 0.5 ? 1 : -1,
        });
      }
    }
  }

  // Update bears
  for (const bear of state.bears) {
    if (bear.shakeTimer > 0) bear.shakeTimer = Math.max(0, bear.shakeTimer - dt);
    if (bear.landSquashTimer > 0) bear.landSquashTimer = Math.max(0, bear.landSquashTimer - dt);
    if (bear.flipHoldTimer > 0) bear.flipHoldTimer = Math.max(0, bear.flipHoldTimer - dt);
    if (bear.state === 'falling') {
      bear.dropZ -= 180 * dt;
      bear.walkPhase = (bear.walkPhase || 0) + dt * 3.2;
      if (bear.dropZ <= 0) {
        bear.dropZ = 0;
        bear.state = 'roaming';
        bear.landSquashTimer = 0.28;
        state.effects.shake = 7;
        sfx.bearDrop();
        addPuff(state, bear.x - 14, bear.y + 12, 'rgba(220, 198, 152, 0.9)', 14);
        addPuff(state, bear.x + 14, bear.y + 12, 'rgba(220, 198, 152, 0.9)', 14);
        // Squash grass on landing
        const li = cellIndexAt(bear.x, bear.y);
        if (li >= 0) state.grass[li] = Math.max(0, state.grass[li] - 60);
      }
      continue;
    }

    const bDef = BEAR_TYPES[bear.type];
    bear.actionCooldown -= dt;

    // Move toward closest producer animal or wander
    const producers = state.animals.filter((a) => ANIMALS[a.type].role === 'producer');
    let targetAnimal = null;
    if (producers.length > 0) {
      let bestDist = Infinity;
      for (const a of producers) {
        const d = Math.hypot(a.x - bear.x, a.y - bear.y);
        if (d < bestDist) {
          bestDist = d;
          targetAnimal = a;
        }
      }
      if (targetAnimal && bestDist < 260) {
        bear.tx = targetAnimal.x;
        bear.ty = targetAnimal.y;
      }
    }

    const dx = bear.tx - bear.x;
    const dy = bear.ty - bear.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 10) {
      const moveDist = bDef.speed * dt;
      bear.x += (dx / dist) * moveDist;
      bear.y += (dy / dist) * moveDist;
      bear.walkPhase = (bear.walkPhase || 0) + moveDist * 0.22;
      if (Math.abs(dx) > 8 && bear.flipHoldTimer <= 0) {
        const nextFacing = dx >= 0 ? 1 : -1;
        if (nextFacing !== bear.facing) {
          bear.facing = nextFacing;
          bear.flipHoldTimer = 0.28;
        }
      }
      // Subtle heavy paw-stomp dust puff while lumbering
      bear.stepPuffTimer = (bear.stepPuffTimer || 0) - dt;
      if (bear.stepPuffTimer <= 0) {
        bear.stepPuffTimer = 0.34;
        addPuff(state, bear.x - bear.facing * 12, bear.y + 18, 'rgba(214, 190, 146, 0.72)', 8);
      }
    } else {
      bear.tx = m.x + 50 + Math.random() * (m.w - 100);
      bear.ty = m.y + 50 + Math.random() * (m.h - 100);
    }

    // Clamp to meadow
    bear.x = Math.max(m.x + 28, Math.min(m.x + m.w - 28, bear.x));
    bear.y = Math.max(m.y + 28, Math.min(m.y + m.h - 28, bear.y));

    // Stomp grass slowly
    const gi = cellIndexAt(bear.x, bear.y);
    if (gi >= 0 && state.grass[gi] > 0) {
      state.grass[gi] = Math.max(0, state.grass[gi] - dt * 16);
    }

    // Bump nearby animals
    if (bear.actionCooldown <= 0 && targetAnimal && Math.hypot(targetAnimal.x - bear.x, targetAnimal.y - bear.y) < 38) {
      bear.actionCooldown = 3.2;
      targetAnimal.stunTimer = 1.6;
      targetAnimal.bumpCount += 1;
      const pushAng = Math.atan2(targetAnimal.y - bear.y, targetAnimal.x - bear.x);
      targetAnimal.x = Math.max(m.x + 28, Math.min(m.x + m.w - 28, targetAnimal.x + Math.cos(pushAng) * 65));
      targetAnimal.y = Math.max(m.y + 28, Math.min(m.y + m.h - 28, targetAnimal.y + Math.sin(pushAng) * 65));
      state.effects.shake = 4;
      if (targetAnimal.bumpCount >= 3) {
        state.animals = state.animals.filter((a) => a.uid !== targetAnimal.uid);
        state.stats.lostAnimals += 1;
        addFloat(state, targetAnimal.x, targetAnimal.y - 44, `${ANIMALS[targetAnimal.type].name} fled!`, '#ff5252');
      }
    }
  }

  // Update animals
  for (let i = state.animals.length - 1; i >= 0; i--) {
    const a = state.animals[i];
    const def = ANIMALS[a.type];
    if (a.producePopTimer > 0) a.producePopTimer = Math.max(0, a.producePopTimer - dt);
    if (a.stepDustTimer > 0) a.stepDustTimer = Math.max(0, a.stepDustTimer - dt);
    if (a.turnTimer > 0) a.turnTimer = Math.max(0, a.turnTimer - dt);
    if (a.stunTimer > 0) {
      a.stunTimer = Math.max(0, a.stunTimer - dt);
      a.animState = 'stun';
      continue;
    }

    let isRunning = false;

    // Cat AI: dash to nearest un-kicked ground item and kick it into the store!
    if (def.role === 'helper') {
      if (a.kickCooldown > 0) a.kickCooldown = Math.max(0, a.kickCooldown - dt);
      if (a.kickTimer > 0) {
        a.kickTimer = Math.max(0, a.kickTimer - dt);
        a.vx = (a.vx || 0) * Math.max(0, 1 - dt * 14);
        a.vy = (a.vy || 0) * Math.max(0, 1 - dt * 14);
        a.animState = 'kick';
        continue;
      }
      const used = getWarehouseUsed(state.warehouse);
      const pendingSize = state.items.reduce(
        (sum, it) => sum + (it.kicked ? (ITEMS[it.itemId]?.size || 0) : 0),
        0
      );
      const valid = state.items.filter(
        (it) => !it.kicked && used + pendingSize + ITEMS[it.itemId].size <= state.warehouseCap
      );
      if (valid.length > 0) {
        let nearest = valid[0];
        let bestD = Math.hypot(nearest.x - a.x, nearest.y - a.y);
        for (const it of valid) {
          const d = Math.hypot(it.x - a.x, it.y - a.y);
          if (d < bestD) {
            bestD = d;
            nearest = it;
          }
        }
        // Stand slightly behind the product relative to the store so the kick visually punts it shed-ward
        const toStoreX = WAREHOUSE_TARGET.x - nearest.x;
        const toStoreY = WAREHOUSE_TARGET.y - nearest.y;
        const toStoreLen = Math.hypot(toStoreX, toStoreY) || 1;
        a.tx = nearest.x - (toStoreX / toStoreLen) * 14;
        a.ty = nearest.y - (toStoreY / toStoreLen) * 8;
        isRunning = true;
        if (bestD < 34 && !(a.kickCooldown > 0)) {
          kickItemToStore(state, nearest, a);
          continue;
        }
      } else {
        a.wanderTimer -= dt;
        if (a.wanderTimer <= 0) {
          a.wanderTimer = 2 + Math.random() * 2;
          a.tx = m.x + 42 + Math.random() * (m.w - 84);
          a.ty = m.y + 42 + Math.random() * (m.h - 84);
        }
      }
    } else if (def.role === 'guard') {
      // Dog AI: chase and bark at bears to help cage them!
      a.barkCooldown = Math.max(0, a.barkCooldown - dt);
      if (a.barkAnimTimer > 0) {
        a.barkAnimTimer = Math.max(0, a.barkAnimTimer - dt);
        a.vx = (a.vx || 0) * Math.max(0, 1 - dt * 12);
        a.vy = (a.vy || 0) * Math.max(0, 1 - dt * 12);
        a.animState = 'bark';
        continue;
      }
      const activeBears = state.bears.filter((b) => b.state === 'roaming');
      if (activeBears.length > 0) {
        const target = activeBears[0];
        a.tx = target.x;
        a.ty = target.y;
        isRunning = true;
        if (Math.hypot(target.x - a.x, target.y - a.y) < 42 && a.barkCooldown <= 0) {
          a.barkCooldown = 1.15;
          a.barkAnimTimer = 0.36;
          a.facing = target.x >= a.x ? 1 : -1;
          a.dir = a.facing > 0 ? 'right' : 'left';
          a.animState = 'bark';
          clickBear(state, target.uid, 1.1);
          continue;
        }
      } else {
        a.wanderTimer -= dt;
        if (a.wanderTimer <= 0) {
          a.wanderTimer = 2 + Math.random() * 2;
          a.tx = m.x + 42 + Math.random() * (m.w - 84);
          a.ty = m.y + 42 + Math.random() * (m.h - 84);
        }
      }
    } else {
      // Producer animal AI
      a.hunger = Math.max(0, a.hunger - def.hungerRate * dt);
      if (a.hunger <= 0) {
        addFloat(state, a.x, a.y - 22, `${def.name} left hungry`, '#ff8a80');
        state.stats.lostAnimals += 1;
        state.animals.splice(i, 1);
        continue;
      }

      if (a.eatTimer > 0) {
        a.eatTimer -= dt;
        a.vx = (a.vx || 0) * Math.max(0, 1 - dt * 10);
        a.vy = (a.vy || 0) * Math.max(0, 1 - dt * 10);
        a.animState = 'eat';
        if (a.stepDustTimer <= 0) {
          a.stepDustTimer = 0.22;
          addPuff(
            state,
            a.x + a.facing * 12 + (Math.random() - 0.5) * 10,
            a.y + 10,
            'rgba(124, 212, 62, 0.9)',
            6
          );
        }
        continue;
      }

      if (a.hunger < 68) {
        isRunning = a.hunger < 48;
        // Find nearest lush grass cell
        let bestIdx = -1;
        let bestScore = Infinity;
        for (let gi = 0; gi < state.grass.length; gi++) {
          if (state.grass[gi] < 16) continue;
          const c = cellCenter(gi);
          const d = Math.hypot(c.x - a.x, c.y - a.y);
          if (d < bestScore) {
            bestScore = d;
            bestIdx = gi;
          }
        }
        if (bestIdx >= 0) {
          const c = cellCenter(bestIdx);
          a.tx = c.x;
          a.ty = c.y;
          if (bestScore < 22) {
            state.grass[bestIdx] = Math.max(0, state.grass[bestIdx] - 32);
            a.hunger = Math.min(100, a.hunger + 46);
            a.eatTimer = 0.85;
            a.animState = 'eat';
            continue;
          }
        } else {
          // Wander restlessly when grass is dry instead of freezing
          a.wanderTimer -= dt;
          if (a.wanderTimer <= 0) {
            a.wanderTimer = 1.4 + Math.random() * 1.4;
            a.tx = m.x + 36 + Math.random() * (m.w - 72);
            a.ty = m.y + 36 + Math.random() * (m.h - 72);
          }
        }
      } else {
        a.wanderTimer -= dt;
        if (a.wanderTimer <= 0) {
          a.wanderTimer = 1.6 + Math.random() * 2.2;
          a.tx = m.x + 36 + Math.random() * (m.w - 72);
          a.ty = m.y + 36 + Math.random() * (m.h - 72);
        }
      }

      // Produce goods while well-fed
      if (a.hunger > 12) {
        a.produceTimer -= dt;
        if (a.produceTimer <= 0) {
          a.produceTimer = def.produceInterval * (0.88 + Math.random() * 0.24);
          a.producePopTimer = 0.42;
          spawnItem(state, def.product, a.x, a.y + 8, 26);
          sfx.pop(a.type);
        }
      }
    }

    // Smooth steering toward target: species-weighted acceleration, curved arcs,
    // gentle deceleration on arrival, and speed-matched stride phase (zero foot-sliding!).
    const dx = a.tx - a.x;
    const dy = a.ty - a.y;
    const dist = Math.hypot(dx, dy);
    const spdMult = isRunning ? (a.hunger < 30 ? 1.42 : 1.18) : 1;
    const maxSpd = def.speed * spdMult;
    // Heavy animals (cow/pig) steer gracefully along wider arcs; agile animals (cat/dog/chicken) pivot briskly
    const steerRate =
      a.type === 'cow' ? 4.2 : a.type === 'pig' ? 5.8 : a.type === 'chicken' ? 7.6 : 9.4;

    let desiredVx = 0;
    let desiredVy = 0;
    if (dist > 6) {
      const slowFactor = dist < 34 ? Math.max(0.32, dist / 34) : 1;
      desiredVx = (dx / dist) * maxSpd * slowFactor;
      desiredVy = (dy / dist) * maxSpd * slowFactor;
    }

    const blend = Math.min(1, steerRate * dt);
    a.vx = (a.vx || 0) + (desiredVx - (a.vx || 0)) * blend;
    a.vy = (a.vy || 0) + (desiredVy - (a.vy || 0)) * blend;

    const curSpd = Math.hypot(a.vx, a.vy);
    if (curSpd > 3.5 || dist > 6) {
      a.x += a.vx * dt;
      a.y += a.vy * dt;

      // Drive facing & 4-dir state from actual smoothed velocity (no instant snapping!)
      const absVx = Math.abs(a.vx);
      const absVy = Math.abs(a.vy);
      const prevDir = a.dir || (a.facing >= 0 ? 'right' : 'left');
      let nextDir = prevDir;
      const isCurrentlyVert = prevDir === 'up' || prevDir === 'down';
      const vertDominates = isCurrentlyVert ? absVy > absVx * 0.72 : absVy > absVx * 1.24;
      if (absVx + absVy > 6) {
        if (vertDominates) {
          nextDir = a.vy < 0 ? 'up' : 'down';
        } else if (absVx > 2.5) {
          nextDir = a.vx >= 0 ? 'right' : 'left';
        }
      }
      if (nextDir !== prevDir) {
        a.dir = nextDir;
        a.turnTimer = 0.22;
      }
      if (nextDir === 'left') a.facing = -1;
      else if (nextDir === 'right') a.facing = 1;
      else if (absVx > 8) a.facing = a.vx >= 0 ? 1 : -1;

      a.animState = isRunning && curSpd > def.speed * 0.85 ? 'run' : curSpd > 6 ? 'walk' : 'idle';
      // Stride cadence locked directly to real ground speed so hooves/paws match travel distance
      const strideFactor =
        a.type === 'chicken' ? 0.31 : a.type === 'cat' ? 0.21 : a.type === 'pig' ? 0.27 : 0.24;
      a.walkPhase += dt * Math.max(0, curSpd * strideFactor);

      if (isRunning && curSpd > def.speed * 0.88 && a.stepDustTimer <= 0) {
        a.stepDustTimer = 0.16;
        addPuff(
          state,
          a.x - a.facing * 12 + (Math.random() - 0.5) * 8,
          a.y + def.size * 0.32,
          'rgba(232, 208, 168, 0.85)',
          7
        );
      }
    } else {
      a.vx = 0;
      a.vy = 0;
      a.animState = 'idle';
    }
    a.x = Math.max(m.x + 24, Math.min(m.x + m.w - 24, a.x));
    a.y = Math.max(m.y + 24, Math.min(m.y + m.h - 24, a.y));
  }

  // Update visual effects
  for (let i = state.effects.floats.length - 1; i >= 0; i--) {
    state.effects.floats[i].life -= dt;
    if (state.effects.floats[i].life <= 0) state.effects.floats.splice(i, 1);
  }
  for (let i = state.effects.ripples.length - 1; i >= 0; i--) {
    state.effects.ripples[i].life -= dt;
    if (state.effects.ripples[i].life <= 0) state.effects.ripples.splice(i, 1);
  }
  for (let i = state.effects.puffs.length - 1; i >= 0; i--) {
    state.effects.puffs[i].life -= dt;
    if (state.effects.puffs[i].life <= 0) state.effects.puffs.splice(i, 1);
  }
  // Expand circular water waves so grass grows radially outward from the tap point
  const waves = state.effects.waterWaves || [];
  for (let i = waves.length - 1; i >= 0; i--) {
    const w = waves[i];
    w.age += dt;
    const p = Math.min(1, w.age / w.duration);
    // Ease-out expansion feels like a splashing drop spreading across dirt
    w.r = w.maxR * (1 - Math.pow(1 - p, 2));
    for (let gi = 0; gi < state.grass.length; gi++) {
      const c = cellCenter(gi);
      const d = Math.hypot(c.x - w.cx, c.y - w.cy);
      if (d <= w.r) {
        const boost = getCircularBoost(d);
        if (boost > 0 && state.grass[gi] < boost) {
          state.grass[gi] = boost;
        }
      }
    }
    if (p >= 1) waves.splice(i, 1);
  }

  // Check Win Condition (Campaign levels only)
  if (!state.level.isEndless && state.level.goals.length > 0) {
    const allDone = state.level.goals.every((g) => getGoalProgress(state, g).done);
    if (allDone) {
      state.status = 'won';
      state.medal =
        state.elapsed <= state.level.goldTime
          ? 'gold'
          : state.elapsed <= state.level.silverTime
          ? 'silver'
          : 'bronze';
      sfx.win();
      return state;
    }
  }

  // Check Soft-Lock / Lose Condition
  const hasProducers = state.animals.some((a) => ANIMALS[a.type].role === 'producer');
  const hasPendingCash = state.truck.status !== 'idle' && state.truck.pendingCash > 0;
  let assetValue = state.money;
  for (const [id, cnt] of Object.entries(state.warehouse)) {
    assetValue += (ITEMS[id]?.sell || 0) * cnt;
  }
  for (const it of state.items) {
    assetValue += ITEMS[it.itemId]?.sell || 0;
  }
  for (const b of state.bears) {
    assetValue += BEAR_TYPES[b.type]?.sell || 0;
  }
  const producerCosts = (state.level.allowedAnimals || ['chicken'])
    .filter((t) => ANIMALS[t]?.role === 'producer')
    .map((t) => ANIMALS[t].cost);
  const cheapest = producerCosts.length > 0 ? Math.min(...producerCosts) : Infinity;
  if (!hasProducers && !hasPendingCash && assetValue < cheapest) {
    state.status = 'lost';
    sfx.lose();
  }

  return state;
}
