import React, { useState, useMemo } from 'react';
import {
  ITEMS,
  ANIMALS,
  BEAR_TYPES,
  FACTORIES,
  SHOP_UPGRADES,
  CHAIN_BLUEPRINTS,
  formatMoney,
  formatTime,
} from '../game/data.js';
import {
  getShopStats,
  getWarehouseUsed,
  getAnimalSellPrice,
  getAnimalCargoSize,
} from '../game/engine.js';
import { AnimalSprite, ItemIcon, BearSprite, StarIcon, MedalBadge, TruckSprite, PlaneSprite, WarehouseSprite, ShopUpgradeIcon, UpgradeBar, BuyButton } from './Icons.jsx';

function Backdrop({ onClose, children, wide = false }) {
  const openedAtRef = React.useRef(Date.now());
  return (
    <div
      className="modal-backdrop"
      onClick={() => {
        // Guard against double-tap on Plane/Truck immediately dismissing the modal
        if (Date.now() - openedAtRef.current < 350) return;
        onClose();
      }}
    >
      <div
        className={`parchment-panel modal-card ${wide ? 'wide' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function formatUpgradeStat(id, stat) {
  if (id === 'well') {
    return `${stat.maxWater} drops · ${stat.autoWater ? 'Auto-water!' : `$${stat.refillCost} refill`}`;
  }
  if (id === 'warehouse') return `${stat.capacity} storage slots`;
  if (id === 'truck') return `${stat.capacity} cargo · ${stat.tripTime}s trip`;
  if (id === 'plane') return `${stat.capacity} crates · ${stat.tripTime}s flight`;
  if (id === 'cage') return `${stat.clickPower}× trap power/tap`;
  return '';
}

function CoinDot({ size = 14 }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 32%, #fff9c4 0%, #ffd54f 45%, #d48800 100%)',
        border: '1.3px solid #6b4100',
        boxShadow: 'inset 0 -1px 1px rgba(0,0,0,0.2)',
        display: 'inline-block',
        flexShrink: 0,
      }}
    />
  );
}

function ShipTablePanel({ title, rows, emptyRows = 10, onShipOne, onShipAll, disabled }) {
  const fillers = Math.max(0, emptyRows - rows.length);
  return (
    <div className="ship-table">
      <div className="ship-table-head">
        <span>{title}</span>
        <span style={{ textAlign: 'right' }}>Price</span>
        <span style={{ textAlign: 'center' }}>Ship</span>
      </div>
      <div className="ship-table-body">
        {rows.map((row) => (
          <div key={row.key} className="ship-row">
            <div className="ship-row-item" title={row.name}>
              {row.icon}
              <span className="ship-row-qty">×{row.remaining}</span>
            </div>
            <div className="ship-row-price">
              <span>{row.price}</span>
              <CoinDot size={13} />
            </div>
            <div className="ship-row-actions">
              <button
                className="ship-mini-btn"
                disabled={disabled || !row.canShipOne}
                onClick={() => onShipOne(row.id)}
                title={`Load 1 ${row.name} (${row.size} slot${row.size > 1 ? 's' : ''})`}
              >
                1
              </button>
              <button
                className="ship-mini-btn"
                disabled={disabled || !row.canShipOne}
                onClick={() => onShipAll(row.id)}
                title={`Load all fitting ${row.name}`}
              >
                all
              </button>
            </div>
          </div>
        ))}
        {Array.from({ length: fillers }, (_, i) => (
          <div key={`empty_${i}`} className="ship-row ship-row-empty" aria-hidden="true" />
        ))}
      </div>
    </div>
  );
}

// Level, now/next stats and the cash upgrade for the truck or warehouse, sized to share a window header
function CashUpgradeStrip({ id, level, money, onUpgrade }) {
  const def = SHOP_UPGRADES[id];
  const isMax = level >= def.maxLevel;
  const cost = isMax ? null : def.upgradeCosts?.[level];
  const canBuy = cost != null && Boolean(onUpgrade) && money >= cost;
  return (
    <div className="upg-strip">
      <div className="upg-strip-level">
        <span>Lv {level}/{def.maxLevel}</span>
        <UpgradeBar level={level} maxLevel={def.maxLevel} />
        <span className="upg-strip-cash">Cash {formatMoney(money)}</span>
      </div>
      <div className="upg-strip-stats">
        <div>Now: {formatUpgradeStat(id, def.stats[level - 1])}</div>
        {!isMax && <div className="upg-strip-next">Next: {formatUpgradeStat(id, def.stats[level])}</div>}
      </div>
      {isMax ? (
        <span className="upg-max">MAX</span>
      ) : (
        cost != null && onUpgrade && (
          <BuyButton
            className="upg-buy"
            canBuy={canBuy}
            onBuy={onUpgrade}
            title={canBuy ? `Upgrade to Lv ${level + 1} for this level` : `Needs ${formatMoney(cost)}`}
          >
            🔨 Upgrade {formatMoney(cost)}
          </BuyButton>
        )
      )}
    </div>
  );
}

export function TruckModal({ state, onSend, onClose, truckLevel, money = state.money, onUpgradeTruck }) {
  const level = truckLevel ?? state.upgrades.truck ?? 1;
  const truckStats = getShopStats(state.upgrades, 'truck');
  const truckBusy = state.truck.status !== 'idle';
  const [cargo, setCargo] = useState({});
  const [animalCargo, setAnimalCargo] = useState({});
  const [loadHint, setLoadHint] = useState('');

  // Group live farm animals by type
  const animalCounts = useMemo(() => {
    const map = {};
    for (const a of state.animals) {
      map[a.type] = (map[a.type] || 0) + 1;
    }
    return map;
  }, [state.animals]);

  const usedCap = useMemo(() => {
    let u = 0;
    for (const [id, c] of Object.entries(cargo)) u += c * (ITEMS[id]?.size || 1);
    for (const [t, c] of Object.entries(animalCargo)) u += c * getAnimalCargoSize(t);
    return u;
  }, [cargo, animalCargo]);

  const totalCash = useMemo(() => {
    let total = 0;
    for (const [id, c] of Object.entries(cargo)) total += c * (ITEMS[id]?.sell || 0);
    for (const [t, c] of Object.entries(animalCargo)) total += c * getAnimalSellPrice(t);
    return total;
  }, [cargo, animalCargo]);

  const loadProduct = (id, qty) => {
    if (truckBusy || !ITEMS[id]) return;
    const have = state.warehouse[id] || 0;
    const cur = cargo[id] || 0;
    const remaining = have - cur;
    if (remaining <= 0) return;
    const sz = ITEMS[id].size || 1;
    const fit = Math.floor((truckStats.capacity - usedCap) / sz);
    const delta = Math.min(qty === 'all' ? remaining : qty, remaining, fit);
    if (delta <= 0) return;
    setCargo({ ...cargo, [id]: cur + delta });
  };

  const unloadProduct = (id) => {
    const cur = cargo[id] || 0;
    if (cur <= 0) return;
    const next = { ...cargo, [id]: cur - 1 };
    if (next[id] <= 0) delete next[id];
    setCargo(next);
  };

  const loadAnimal = (type, qty) => {
    if (truckBusy || !ANIMALS[type]) return;
    const have = animalCounts[type] || 0;
    const cur = animalCargo[type] || 0;
    const remaining = have - cur;
    if (remaining <= 0) return;
    const sz = getAnimalCargoSize(type);
    const fit = Math.floor((truckStats.capacity - usedCap) / sz);
    const delta = Math.min(qty === 'all' ? remaining : qty, remaining, fit);
    if (delta <= 0) return;
    setAnimalCargo({ ...animalCargo, [type]: cur + delta });
  };

  const unloadAnimal = (type) => {
    const cur = animalCargo[type] || 0;
    if (cur <= 0) return;
    const next = { ...animalCargo, [type]: cur - 1 };
    if (next[type] <= 0) delete next[type];
    setAnimalCargo(next);
  };

  // Auto-load highest value-per-slot surplus warehouse products
  // (never auto-sells live farm animals, imports, or items needed for unfinished collect goals!)
  const loadBest = () => {
    if (truckBusy) return;
    const nextCargo = {};
    let used = 0;
    for (const [t, c] of Object.entries(animalCargo)) {
      used += c * getAnimalCargoSize(t);
    }
    // Reserve ingredients needed for unfinished collect goals (including direct inputs of goal factories)
    const reserved = {};
    const reserve = (itemId, qty) => {
      if (!itemId || qty <= 0) return;
      reserved[itemId] = (reserved[itemId] || 0) + qty;
    };
    const findFactory = (outputId) => Object.values(FACTORIES).find((f) => f.output === outputId);
    const reserveTree = (itemId, qty, depth = 0) => {
      if (!itemId || qty <= 0 || depth > 4) return;
      reserve(itemId, qty);
      const f = findFactory(itemId);
      if (f) {
        for (const inp of f.inputs) reserveTree(inp, qty, depth + 1);
      }
    };
    for (const g of state.level.goals || []) {
      if (g.type === 'collect') {
        const have = state.stats?.collected?.[g.item] || 0;
        const need = Math.max(0, g.target - have);
        if (need > 0) reserveTree(g.item, need);
      }
    }

    const candidates = Object.entries(state.warehouse)
      .filter(([id, have]) => ITEMS[id] && have > 0 && ITEMS[id].sell > 0 && ITEMS[id].category !== 'import')
      .map(([id, have]) => [id, Math.max(0, have - (reserved[id] || 0))])
      .filter(([, sellable]) => sellable > 0)
      .sort((a, b) => {
        const ra = ITEMS[a[0]].sell / (ITEMS[a[0]].size || 1);
        const rb = ITEMS[b[0]].sell / (ITEMS[b[0]].size || 1);
        if (rb !== ra) return rb - ra;
        return ITEMS[b[0]].sell - ITEMS[a[0]].sell;
      });
    for (const [id, sellable] of candidates) {
      const sz = ITEMS[id].size || 1;
      const canFit = Math.min(sellable, Math.floor((truckStats.capacity - used) / sz));
      if (canFit > 0) {
        nextCargo[id] = canFit;
        used += canFit * sz;
      }
    }
    setCargo(nextCargo);
    if (Object.keys(nextCargo).length === 0 && hasLoadableProducts) {
      setLoadHint('Saving items for your goal!');
    } else {
      setLoadHint('');
    }
  };

  const hasLoadableProducts = Object.entries(state.warehouse).some(
    ([id, have]) => ITEMS[id] && have > 0 && ITEMS[id].sell > 0
  );

  const productRows = Object.entries(state.warehouse)
    .filter(([id, c]) => ITEMS[id] && c - (cargo[id] || 0) > 0)
    .map(([id, c]) => {
      const def = ITEMS[id];
      const remaining = c - (cargo[id] || 0);
      return {
        key: `p_${id}`,
        id,
        name: def.name,
        remaining,
        price: def.sell,
        size: def.size,
        canShipOne: usedCap + def.size <= truckStats.capacity,
        icon: <ItemIcon id={id} size={22} />,
      };
    });

  const leftRows = productRows.slice(0, 10);
  const midRows = productRows.slice(10, 20);

  const animalRows = Object.entries(animalCounts)
    .filter(([type, c]) => ANIMALS[type] && getAnimalSellPrice(type) > 0 && c - (animalCargo[type] || 0) > 0)
    .map(([type, c]) => {
      const def = ANIMALS[type];
      const remaining = c - (animalCargo[type] || 0);
      const sz = getAnimalCargoSize(type);
      return {
        key: `a_${type}`,
        id: type,
        name: def.name,
        remaining,
        price: getAnimalSellPrice(type),
        size: sz,
        canShipOne: usedCap + sz <= truckStats.capacity,
        icon: <AnimalSprite type={type} size={26} animState="idle" />,
      };
    });

  // Flatten loaded crates for visual truck bed preview (click any crate to unload 1!)
  const loadedCrates = [];
  for (const [id, c] of Object.entries(cargo)) {
    for (let i = 0; i < c; i++) {
      loadedCrates.push({ kind: 'product', id, name: ITEMS[id]?.name || id });
    }
  }
  for (const [type, c] of Object.entries(animalCargo)) {
    for (let i = 0; i < c; i++) {
      loadedCrates.push({ kind: 'animal', id: type, name: ANIMALS[type]?.name || type });
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="ship-scroll" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header upg-header" style={{ marginBottom: 8, paddingBottom: 6 }}>
          <h2 className="ship-title" style={{ margin: 0 }}>Ship products</h2>
          <CashUpgradeStrip id="truck" level={level} money={money} onUpgrade={onUpgradeTruck} />
          <button className="icon-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {truckBusy && (
          <div className="ship-busy-banner">
            Truck is {state.truck.status === 'returning' ? 'returning' : 'on the way to town'} (+{formatMoney(state.truck.pendingCash)} pending, ~{Math.ceil(state.truck.timer)}s left).
          </div>
        )}

        <div className={`ship-grid${midRows.length === 0 ? ' ship-grid--two' : ''}`}>
          <ShipTablePanel
            title="Products"
            rows={leftRows}
            emptyRows={3}
            disabled={truckBusy}
            onShipOne={(id) => loadProduct(id, 1)}
            onShipAll={(id) => loadProduct(id, 'all')}
          />

          {midRows.length > 0 && (
            <ShipTablePanel
              title="Products"
              rows={midRows}
              emptyRows={3}
              disabled={truckBusy}
              onShipOne={(id) => loadProduct(id, 1)}
              onShipAll={(id) => loadProduct(id, 'all')}
            />
          )}

          <div className="ship-right-col">
            <ShipTablePanel
              title="Animals"
              rows={animalRows}
              emptyRows={4}
              disabled={truckBusy}
              onShipOne={(type) => loadAnimal(type, 1)}
              onShipAll={(type) => loadAnimal(type, 'all')}
            />

            {/* Truck cargo bay preview with clickable crates to unload */}
            <div className="ship-truck-bay">
              <div className="ship-crate-tray" aria-label="Loaded cargo">
                {loadedCrates.length === 0 ? (
                  <span className="ship-tray-hint">Tap 1 or all to load</span>
                ) : (
                  loadedCrates.map((cr, idx) => (
                    <button
                      key={`${cr.kind}_${cr.id}_${idx}`}
                      className="ship-crate-chip"
                      title={`Remove 1 ${cr.name}`}
                      onClick={() => (cr.kind === 'product' ? unloadProduct(cr.id) : unloadAnimal(cr.id))}
                    >
                      {cr.kind === 'product' ? (
                        <ItemIcon id={cr.id} size={18} />
                      ) : (
                        <AnimalSprite type={cr.id} size={20} animState="idle" />
                      )}
                    </button>
                  ))
                )}
              </div>

              <TruckSprite size={108} facing={1} level={level} />

              <div className="ship-total-bar">
                <CoinDot size={18} />
                <span className="ship-total-val">{totalCash}</span>
              </div>
              <div className="ship-cap-note">
                {loadHint ? <span style={{ color: '#8a4b08', fontWeight: 800 }}>{loadHint}</span> : `Cargo: ${usedCap}/${truckStats.capacity} · Trip: ${truckStats.tripTime}s`}
              </div>
            </div>
          </div>
        </div>

        <div className="ship-footer">
          <button
            className="ship-pill-gold"
            disabled={truckBusy || !hasLoadableProducts}
            title="Auto-load highest value products from the store (keeps your farm animals)"
            onClick={loadBest}
          >
            Load Best
          </button>
          <button className="btn-red" style={{ minWidth: 96, padding: '8px 18px', fontSize: 13.5, borderRadius: 99 }} onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-green"
            style={{ minWidth: 112, padding: '8px 20px', fontSize: 14, borderRadius: 99 }}
            disabled={truckBusy || loadedCrates.length === 0}
            onClick={() => {
              if (onSend(cargo, animalCargo)) onClose();
            }}
          >
            Send 🚚
          </button>
        </div>
      </div>
    </div>
  );
}

export { TruckModal as ShipModal };

export function WarehouseModal({ state, warehouseLevel, money = state.money, onUpgradeWarehouse, onClose, onOpenTruck }) {
  const level = warehouseLevel ?? state.upgrades.warehouse ?? 1;
  const used = getWarehouseUsed(state.warehouse);
  const cap = state.warehouseCap;
  const stock = Object.entries(state.warehouse).filter(([id, c]) => ITEMS[id] && c > 0);
  const openedAt = React.useRef(performance.now());
  // The second tap of a double tap on the store must not close or leave the window it just opened
  const settled = (fn) => () => {
    if (performance.now() - openedAt.current > 350) fn();
  };
  return (
    <div className="modal-backdrop" onClick={settled(onClose)}>
      <div className="ship-scroll" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header upg-header" style={{ marginBottom: 8, paddingBottom: 6 }}>
          <h2 className="ship-title" style={{ margin: 0 }}>Warehouse</h2>
          <CashUpgradeStrip id="warehouse" level={level} money={money} onUpgrade={onUpgradeWarehouse} />
          <button className="icon-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="store-body">
          <div className="store-side">
            <WarehouseSprite size={150} level={level} />
            <div className={`store-meter${used >= cap ? ' is-full' : ''}`}>
              <i style={{ transform: `scaleX(${cap > 0 ? Math.min(1, used / cap) : 0})` }} />
              <span>{used}/{cap} slots used</span>
            </div>
          </div>
          <div className="store-stock" aria-label="Stored goods">
            {stock.length === 0 ? (
              <span className="ship-tray-hint">Nothing stored yet. Tap goods on the farm to collect them.</span>
            ) : (
              stock.map(([id, c]) => (
                <div key={id} className="store-chip" title={ITEMS[id].name}>
                  <ItemIcon id={id} size={28} />
                  <span>×{c}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="ship-footer">
          <button className="btn-red" style={{ minWidth: 96, minHeight: 40, padding: '8px 18px', fontSize: 13.5, borderRadius: 99 }} onClick={onClose}>
            Close
          </button>
          {onOpenTruck && (
            <button className="btn-green" style={{ minWidth: 150, minHeight: 40, padding: '8px 20px', fontSize: 14, borderRadius: 99 }} onClick={settled(onOpenTruck)}>
              Ship products 🚚
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function PlaneModal({ state, onSend, onClose }) {
  const planeStats = getShopStats(state.upgrades, 'plane');
  const [order, setOrder] = useState({});

  const allowed = state.level.allowedImports || [];
  const totalCount = Object.values(order).reduce((a, b) => a + b, 0);
  const totalCost = Object.entries(order).reduce((sum, [id, c]) => sum + c * (ITEMS[id]?.buy || 0), 0);

  const add = (id, delta) => {
    const cur = order[id] || 0;
    const next = Math.max(0, cur + delta);
    if (totalCount + (next - cur) > planeStats.capacity) return;
    setOrder({ ...order, [id]: next });
  };

  return (
    <Backdrop onClose={onClose}>
      <div className="modal-header">
        <h2 className="modal-title">
          <PlaneSprite size={46} /> Cargo Plane Imports
        </h2>
        <button className="icon-close" onClick={onClose}>×</button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, fontSize: 13.5, fontWeight: 800, flexWrap: 'wrap', gap: 6 }}>
        <span>Crates: {totalCount}/{planeStats.capacity}</span>
        <span>Cash: {formatMoney(state.money)}</span>
        <span>Flight: {planeStats.tripTime}s</span>
        <button className="btn-red" style={{ padding: '4px 9px', fontSize: 12 }} onClick={() => setOrder({})}>
          Clear
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {allowed.map((id) => {
          const def = ITEMS[id];
          const sel = order[id] || 0;
          return (
            <div
              key={id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#fffdf7',
                border: '2px solid #90caf9',
                borderRadius: 12,
                padding: '6px 10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ItemIcon id={id} size={32} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{def.name}</div>
                  <div style={{ fontSize: 11.5, color: '#475569' }}>
                    Import Cost: <b>{formatMoney(def.buy)}</b> · Used in {def.chain} chain
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button className="btn-red" style={{ width: 44, height: 44, fontSize: 20 }} onClick={() => add(id, -1)} aria-label={`Remove 1 ${def.name}`}>−</button>
                <span style={{ minWidth: 26, textAlign: 'center', fontWeight: 900, fontSize: 16 }}>{sel}</span>
                <button className="btn-blue" style={{ width: 44, height: 44, fontSize: 20 }} onClick={() => add(id, 1)} aria-label={`Add 1 ${def.name}`}>+</button>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
        <div style={{ fontSize: 18, fontWeight: 900, color: totalCost > state.money ? '#c62828' : '#1565c0' }}>
          Total Cost: {formatMoney(totalCost)}
        </div>
        <button
          className="btn-blue"
          style={{ padding: '10px 20px', fontSize: 15 }}
          disabled={totalCount === 0 || totalCost > state.money}
          onClick={() => {
            if (onSend(order)) onClose();
          }}
        >
          Order Plane!
        </button>
      </div>
    </Backdrop>
  );
}

export function ShopModal({ stars, upgrades, onBuyUpgrade, onClose }) {
  return (
    <Backdrop onClose={onClose} wide>
      <div className="modal-header">
        <h2 className="modal-title">
          <StarIcon size={26} /> Farm Upgrades Shop
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="wood-panel star-pill" style={{ padding: '4px 12px' }}>
            <StarIcon size={18} /> {stars} Stars
          </div>
          <button className="icon-close" onClick={onClose}>×</button>
        </div>
      </div>

      <p className="shop-note">
        ★ Star upgrades are <b>permanent</b>: every new level starts with them.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {Object.values(SHOP_UPGRADES).map((u) => {
          const cur = upgrades[u.id] || 1;
          const isMax = cur >= u.maxLevel;
          const cost = isMax ? 0 : u.starCosts[cur];
          const curStat = formatUpgradeStat(u.id, u.stats[cur - 1]);
          const nextStat = !isMax ? formatUpgradeStat(u.id, u.stats[cur]) : null;
          return (
            <div
              key={u.id}
              style={{
                background: '#fffdf7',
                border: '2.5px solid #c9a366',
                borderRadius: 14,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ShopUpgradeIcon id={u.id} size={34} />
                    <span style={{ fontWeight: 900, fontSize: 15 }}>{u.name}</span>
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: '#8a5a00', background: '#ffe8a3', padding: '2px 7px', borderRadius: 99 }}>
                    Lv {cur}/{u.maxLevel}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: '#6b4c2e', margin: '6px 0 6px', lineHeight: 1.35 }}>
                  {u.description}
                </p>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#2f6b24', background: '#eefae4', borderRadius: 8, padding: '4px 7px' }}>
                  Now: {curStat}
                  {nextStat && (
                    <div style={{ color: '#1565c0', marginTop: 2 }}>Next: {nextStat}</div>
                  )}
                </div>
                <UpgradeBar level={cur} maxLevel={u.maxLevel} />
                {u.upgradeCosts && (
                  <div className="shop-steps">
                    <b>3 upgrades, Lv 1 to Lv 4.</b> Permanent here; cash upgrades on the farm last one level only.
                  </div>
                )}
              </div>

              <BuyButton
                className={isMax ? 'btn-green' : 'btn-gold'}
                style={{ width: '100%', minHeight: 40, padding: '7px 10px', fontSize: 13 }}
                canBuy={!isMax && stars >= cost}
                onBuy={() => onBuyUpgrade(u.id)}
              >
                {isMax ? 'MAXED!' : `Upgrade · ${cost} ★`}
              </BuyButton>
            </div>
          );
        })}
      </div>
    </Backdrop>
  );
}

export function BlueprintModal({ onClose }) {
  const Tile = ({ children, title, price, isImport = false }) => (
    <div
      className={`chain-tile ${isImport ? 'is-import' : ''}`}
      title={title}
    >
      {children}
      {price != null && <span className="chain-price">{formatMoney(price)}</span>}
    </div>
  );

  return (
    <Backdrop onClose={onClose} wide>
      <div className="modal-header chain-header">
        <h2 className="modal-title">📐 Chains</h2>
        <button className="icon-close" onClick={onClose}>×</button>
      </div>

      <div className="chain-list">
        {CHAIN_BLUEPRINTS.map((chain) => (
          <div
            key={chain.id}
            className="chain-row"
            style={{ borderColor: chain.color }}
          >
            {/* Leading animal sprite -> raw product */}
            <Tile title={ANIMALS[chain.animal]?.name}>
              <AnimalSprite type={chain.animal} size={32} animState="idle" />
            </Tile>

            {chain.steps.map((st) => {
              const it = ITEMS[st.item];
              const extraIt = st.extra ? ITEMS[st.extra] : null;
              return (
                <React.Fragment key={st.item}>
                  {extraIt && (
                    <>
                      <span className="chain-op chain-plus">+</span>
                      <Tile title={extraIt.name} price={extraIt.buy} isImport>
                        <ItemIcon id={st.extra} size={26} />
                      </Tile>
                    </>
                  )}
                  <span className="chain-op chain-arrow">→</span>
                  <Tile title={it.name} price={it.sell}>
                    <ItemIcon id={st.item} size={28} />
                  </Tile>
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>

      <div className="chain-bears">
        {Object.values(BEAR_TYPES).map((b) => (
          <div key={b.id} className="chain-bear-chip" title={b.name}>
            <BearSprite type={b.id} size={28} />
            <span className="chain-bear-meta">{b.clicksToCage}×</span>
            <span className="chain-op chain-arrow" style={{ fontSize: 13 }}>→</span>
            <span className="chain-price" style={{ position: 'static', transform: 'none' }}>{formatMoney(b.sell)}</span>
          </div>
        ))}
      </div>
    </Backdrop>
  );
}

export function LevelEndModal({ state, newStars, hasNext, onNext, onRetry, onMap }) {
  const won = state.status === 'won';
  const medalStars = state.medal === 'gold' ? 3 : state.medal === 'silver' ? 2 : 1;
  return (
    <Backdrop onClose={() => {}}>
      <div style={{ textAlign: 'center', padding: '6px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
          {won ? <MedalBadge medal={state.medal} size={74} /> : <span style={{ fontSize: 58 }}>😢</span>}
        </div>
        <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900, color: won ? '#2e7d32' : '#c62828' }}>
          {won ? `${state.medal.toUpperCase()} MEDAL!` : 'Farm Overrun!'}
        </h2>
        <p style={{ margin: '6px 0 14px', color: '#6b4c2e', fontWeight: 700 }}>
          {won
            ? `Completed "${state.level.name}" in ${formatTime(state.elapsed)}`
            : 'No producing animals or cash left. Try keeping grass watered & caging bears early!'}
        </p>

        {won && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 12 }}>
            {[0, 1, 2].map((i) => (
              <StarIcon key={i} size={32} filled={i < medalStars} />
            ))}
          </div>
        )}

        {won && newStars > 0 && (
          <div
            style={{
              display: 'inline-block',
              background: '#fff3cd',
              border: '2px solid #f0a214',
              borderRadius: 99,
              padding: '4px 14px',
              fontWeight: 900,
              color: '#8a5600',
              marginBottom: 14,
            }}
          >
            +{newStars} New Star{newStars > 1 ? 's' : ''} Earned!
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
          <button className="btn-blue" style={{ padding: '10px 18px', fontSize: 15 }} onClick={onMap}>
            Level Map
          </button>
          <button className="btn-gold" style={{ padding: '10px 18px', fontSize: 15 }} onClick={onRetry}>
            Replay
          </button>
          {won && hasNext && (
            <button className="btn-green" style={{ padding: '10px 22px', fontSize: 15 }} onClick={onNext}>
              Next Level →
            </button>
          )}
        </div>
      </div>
    </Backdrop>
  );
}
