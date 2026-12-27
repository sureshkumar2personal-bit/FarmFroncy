import React, { useState, useMemo } from 'react';
import {
  ITEMS,
  BEAR_TYPES,
  FACTORIES,
  SHOP_UPGRADES,
  CHAIN_BLUEPRINTS,
  formatMoney,
  formatTime,
} from '../game/data.js';
import { getShopStats, getWarehouseUsed } from '../game/engine.js';
import { ItemIcon, BearSprite, StarIcon, MedalBadge, TruckSprite, PlaneSprite } from './Icons.jsx';

function Backdrop({ onClose, children, wide = false }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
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

export function TruckModal({ state, onSend, onClose }) {
  const truckStats = getShopStats(state.upgrades, 'truck');
  const truckBusy = state.truck.status !== 'idle';
  const [cargo, setCargo] = useState({});

  const entries = Object.entries(state.warehouse).filter(([, c]) => c > 0);
  const warehouseUsed = getWarehouseUsed(state.warehouse);

  const usedCap = useMemo(() => {
    let u = 0;
    for (const [id, c] of Object.entries(cargo)) u += c * (ITEMS[id]?.size || 1);
    return u;
  }, [cargo]);

  const totalCash = useMemo(() => {
    let t = 0;
    for (const [id, c] of Object.entries(cargo)) t += c * (ITEMS[id]?.sell || 0);
    return t;
  }, [cargo]);

  const add = (id, delta) => {
    const have = state.warehouse[id] || 0;
    const cur = cargo[id] || 0;
    const next = Math.max(0, Math.min(have, cur + delta));
    const sizeDelta = (next - cur) * ITEMS[id].size;
    if (usedCap + sizeDelta > truckStats.capacity) return;
    setCargo({ ...cargo, [id]: next });
  };

  const loadBest = () => {
    const next = {};
    let u = 0;
    const sorted = [...entries].sort((a, b) => ITEMS[b[0]].sell - ITEMS[a[0]].sell);
    for (const [id, have] of sorted) {
      const sz = ITEMS[id].size;
      const can = Math.min(have, Math.floor((truckStats.capacity - u) / sz));
      if (can > 0) {
        next[id] = can;
        u += can * sz;
      }
    }
    setCargo(next);
  };

  return (
    <Backdrop onClose={onClose}>
      <div className="modal-header">
        <h2 className="modal-title">
          <TruckSprite size={44} /> Warehouse & Market Truck
        </h2>
        <button className="icon-close" onClick={onClose}>×</button>
      </div>

      {truckBusy && (
        <div
          style={{
            background: '#fff3cd',
            border: '2px solid #f0a214',
            borderRadius: 10,
            padding: '7px 12px',
            marginBottom: 10,
            fontSize: 13,
            fontWeight: 800,
            color: '#7d4a07',
          }}
        >
          Truck is {state.truck.status === 'returning' ? 'returning' : 'on the way to town'} (+{formatMoney(state.truck.pendingCash)} pending, ~{Math.ceil(state.truck.timer)}s left).
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, fontSize: 13.5, fontWeight: 800, flexWrap: 'wrap', gap: 6 }}>
        <span>Warehouse: {warehouseUsed}/{state.warehouseCap}</span>
        <span>Truck Cargo: {usedCap}/{truckStats.capacity}</span>
        <span>Trip: {truckStats.tripTime}s</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn-red" style={{ padding: '4px 9px', fontSize: 12 }} onClick={() => setCargo({})}>
            Clear
          </button>
          <button className="btn-blue" style={{ padding: '4px 10px', fontSize: 12 }} disabled={truckBusy} onClick={loadBest}>
            Load Best
          </button>
        </div>
      </div>

      {entries.length === 0 ? (
        <div style={{ padding: 24, textAlign: 'center', color: '#7a5d3e', fontWeight: 700 }}>
          Your warehouse is empty. Collect items from the meadow first!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {entries.map(([id, have]) => {
            const def = ITEMS[id];
            const sel = cargo[id] || 0;
            return (
              <div
                key={id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#fffdf7',
                  border: '2px solid #d9b87a',
                  borderRadius: 12,
                  padding: '6px 10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ItemIcon id={id} size={32} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{def.name}</div>
                    <div style={{ fontSize: 11.5, color: '#6b4c2e' }}>
                      Sell: <b>{formatMoney(def.sell)}</b> · Size {def.size} · Stock: {have}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button className="btn-red" style={{ width: 28, height: 28 }} disabled={truckBusy} onClick={() => add(id, -1)}>-</button>
                  <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 900 }}>{sel}</span>
                  <button className="btn-green" style={{ width: 28, height: 28 }} disabled={truckBusy} onClick={() => add(id, 1)}>+</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
        <div style={{ fontSize: 18, fontWeight: 900, color: '#2f6b24' }}>
          Total Sale: {formatMoney(totalCash)}
        </div>
        <button
          className="btn-gold"
          style={{ padding: '10px 20px', fontSize: 15 }}
          disabled={truckBusy || totalCash === 0}
          onClick={() => {
            if (onSend(cargo)) onClose();
          }}
        >
          {truckBusy ? 'Truck Away...' : 'Send Truck!'}
        </button>
      </div>
    </Backdrop>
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
                <button className="btn-red" style={{ width: 28, height: 28 }} onClick={() => add(id, -1)}>-</button>
                <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 900 }}>{sel}</span>
                <button className="btn-blue" style={{ width: 28, height: 28 }} onClick={() => add(id, 1)}>+</button>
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 900, fontSize: 15 }}>{u.name}</span>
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
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {Array.from({ length: u.maxLevel }, (_, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 8,
                        borderRadius: 99,
                        background: i < cur ? '#4caf50' : '#e0d3bd',
                      }}
                    />
                  ))}
                </div>
              </div>

              <button
                className={isMax ? 'btn-green' : 'btn-gold'}
                style={{ width: '100%', padding: '7px 10px', fontSize: 13 }}
                disabled={isMax || stars < cost}
                onClick={() => onBuyUpgrade(u.id)}
              >
                {isMax ? 'MAXED!' : `Upgrade · ${cost} ★`}
              </button>
            </div>
          );
        })}
      </div>
    </Backdrop>
  );
}

export function BlueprintModal({ onClose }) {
  return (
    <Backdrop onClose={onClose} wide>
      <div className="modal-header">
        <h2 className="modal-title">📐 Game Blueprint & Production Chains</h2>
        <button className="icon-close" onClick={onClose}>×</button>
      </div>

      <p style={{ fontSize: 12.5, color: '#6b4c2e', marginTop: 0, lineHeight: 1.4 }}>
        Reverse-engineered core loop of <b>Farm Frenzy 2</b> rebuilt from first principles in React + Vite:
        <b> Well → Grass → Animals → Raw Goods → Factories (+ Plane Imports) → Warehouse → Truck → Cash → Medals & Stars.</b>
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {CHAIN_BLUEPRINTS.map((chain) => (
          <div
            key={chain.id}
            style={{
              background: '#fffdf7',
              border: `2.5px solid ${chain.color}`,
              borderRadius: 14,
              padding: '10px 12px',
            }}
          >
            <div style={{ fontWeight: 900, fontSize: 14, color: chain.color, marginBottom: 6 }}>
              {chain.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {chain.steps.map((st, idx) => {
                const it = ITEMS[st.item];
                const fac = Object.values(FACTORIES).find((f) => f.output === st.item);
                return (
                  <React.Fragment key={st.item}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        background: '#fff6e0',
                        border: '1.5px solid #d9b87a',
                        borderRadius: 10,
                        padding: '4px 8px',
                      }}
                    >
                      <ItemIcon id={st.item} size={26} />
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 900, display: 'flex', alignItems: 'center', gap: 4 }}>
                          {it.name}
                          {st.extra && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9.5, color: '#1565c0' }}>
                              (+<ItemIcon id={st.extra} size={15} />)
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: 10, color: '#6b4c2e' }}>
                          {formatMoney(it.sell)} · {st.source}
                          {fac ? ` (${formatMoney(fac.buildCost)})` : ''}
                        </div>
                      </div>
                    </div>
                    {idx < chain.steps.length - 1 && (
                      <span style={{ fontWeight: 900, color: '#7c4a21' }}>→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <h3 style={{ margin: '14px 0 8px', fontSize: 15, color: '#46250b' }}>Predators (Bears)</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
        {Object.values(BEAR_TYPES).map((b) => (
          <div
            key={b.id}
            style={{
              background: '#fffdf7',
              border: '2px solid #d9b87a',
              borderRadius: 12,
              padding: '6px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <BearSprite type={b.id} size={36} />
            <div>
              <div style={{ fontWeight: 900, fontSize: 12.5 }}>{b.name}</div>
              <div style={{ fontSize: 10.5, color: '#6b4c2e' }}>
                {b.clicksToCage} taps · Sells {formatMoney(b.sell)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, fontSize: 11.5, color: '#6b4c2e' }}>
        <b>Factory Scaling:</b> Upgrade any factory up to Lv 3 to multiply batch output (1× / 2× / 3×) and speed (1× / 1.35× / 1.75×).
        Total factories implemented: {Object.keys(FACTORIES).length}.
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
