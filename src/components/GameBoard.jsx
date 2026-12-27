import React, { useRef, useState, useEffect } from 'react';
import {
  PLAY_AREA,
  ITEMS,
  ANIMALS,
  BEAR_TYPES,
  FACTORIES,
  FACTORY_ORDER,
} from '../game/data.js';
import { getWarehouseUsed } from '../game/engine.js';
import {
  ItemIcon,
  AnimalSprite,
  BearSprite,
  TruckSprite,
  PlaneSprite,
  WellSprite,
  WarehouseSprite,
} from './Icons.jsx';

export default function GameBoard({
  state,
  isManuallyPaused,
  onResume,
  onWater,
  onRefillWell,
  onCollectItem,
  onClickBear,
  onClickFactory,
  onUpgradeFactory,
  onOpenTruck,
  onOpenPlane,
  onOpenWarehouse,
}) {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Measure frame and scale the fixed 1000x600 inner coordinate world uniformly.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) setScale(rect.width / PLAY_AREA.width);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleMeadowClick = (e) => {
    const rect = frameRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * PLAY_AREA.width;
    const y = ((e.clientY - rect.top) / rect.height) * PLAY_AREA.height;
    onWater(x, y);
  };

  const m = PLAY_AREA.meadow;
  const warehouseUsed = getWarehouseUsed(state.warehouse);
  const warehousePct = Math.min(100, (warehouseUsed / state.warehouseCap) * 100);
  const waterPct = Math.min(100, (state.water / state.maxWater) * 100);
  const doShake = !state.paused && state.effects.shake > 0;
  const shakeX = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;
  const shakeY = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;

  // Truck position & label
  let truckX = 88;
  let truckOpacity = 1;
  if (state.truck.status === 'going') {
    const goDur = state.truck.duration * 0.62;
    const p = Math.min(1, 1 - state.truck.timer / goDur);
    truckX = 88 - p * 120;
    truckOpacity = Math.max(0.2, 1 - p * 0.8);
  } else if (state.truck.status === 'returning') {
    const retDur = state.truck.duration * 0.38;
    const p = Math.min(1, 1 - state.truck.timer / retDur);
    truckX = -32 + p * 120;
    truckOpacity = Math.min(1, 0.3 + p * 0.7);
  }

  // Plane position (flies cleanly above the meadow skyline; ignores clicks while airborne)
  let planeX = 910;
  let planeY = 58;
  let planeScale = 0.96;
  if (state.plane.status === 'flying') {
    const p = 1 - state.plane.timer / state.plane.duration;
    planeX = 920 - Math.sin(p * Math.PI) * 560;
    planeY = 38 + Math.sin(p * Math.PI * 2) * 8;
    planeScale = 1.04;
  }

  return (
    <div className="stage-outer">
      <div
        ref={frameRef}
        className="stage-frame"
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <div
          className="stage-inner"
          style={{
            transform: `scale(${scale})`,
          }}
        >
          {/* Sunlit yard background SVG */}
          <svg
            viewBox="0 0 1000 600"
            style={{ position: 'absolute', inset: 0, width: 1000, height: 600, pointerEvents: 'none' }}
          >
            <defs>
              <linearGradient id="yardGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8ed358" />
                <stop offset="100%" stopColor="#66ab33" />
              </linearGradient>
              <linearGradient id="dirtGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cfa066" />
                <stop offset="100%" stopColor="#b07c46" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="1000" height="600" fill="url(#yardGrad)" />
            <rect x="12" y="18" width="976" height="564" rx="44" fill="#a8d868" opacity="0.55" />
            {/* Left market road (clears Fan Factory at x=248) */}
            <path d="M0 510 L158 510 Q176 510 176 540 L176 600 L0 600 Z" fill="#c9a573" opacity="0.88" />
            <path d="M0 536 L146 536" stroke="#f0d9b5" strokeWidth="4" strokeDasharray="16 12" opacity="0.7" />
            {/* Right airstrip patch */}
            <rect x="836" y="22" width="150" height="84" rx="18" fill="#89c4f4" opacity="0.48" />
            <path d="M852 60 L970 60" stroke="#fff" strokeWidth="3" strokeDasharray="12 10" opacity="0.8" />

            {/* Playable dirt meadow */}
            <rect
              x={m.x}
              y={m.y}
              width={m.w}
              height={m.h}
              rx="22"
              fill="url(#dirtGrad)"
              stroke="#7d5324"
              strokeWidth="6"
            />
            <rect
              x={m.x - 4}
              y={m.y - 4}
              width={m.w + 8}
              height={m.h + 8}
              rx="24"
              fill="none"
              stroke="#f5dfb3"
              strokeWidth="3"
              strokeDasharray="24 14"
              opacity="0.6"
            />
            {/* Corner bushes & flowers */}
            <circle cx="156" cy="112" r="18" fill="#4f9928" />
            <circle cx="170" cy="104" r="14" fill="#68ba36" />
            <circle cx="844" cy="112" r="18" fill="#4f9928" />
            <circle cx="832" cy="104" r="14" fill="#68ba36" />
            <circle cx="156" cy="488" r="15" fill="#4f9928" />
            <circle cx="844" cy="488" r="15" fill="#4f9928" />
            <circle cx="164" cy="110" r="3" fill="#fff59d" />
            <circle cx="838" cy="108" r="3" fill="#ffab91" />
          </svg>

          {/* Interactive Grass Grid */}
          <div
            onClick={handleMeadowClick}
            style={{
              position: 'absolute',
              left: m.x,
              top: m.y,
              width: m.w,
              height: m.h,
              display: 'grid',
              gridTemplateColumns: `repeat(${PLAY_AREA.grassCols}, 1fr)`,
              gridTemplateRows: `repeat(${PLAY_AREA.grassRows}, 1fr)`,
              cursor: state.water > 0 ? 'pointer' : 'not-allowed',
              borderRadius: '18px',
              overflow: 'hidden',
              zIndex: 4,
            }}
          >
            {state.grass.map((val, idx) => {
              const op = Math.min(1, val / 75);
              const sc = 0.55 + (val / 100) * 0.45;
              return (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(110, 74, 32, 0.12)',
                  }}
                >
                  {val > 4 && (
                    <div
                      style={{
                        width: '94%',
                        height: '92%',
                        borderRadius: '44%',
                        background: 'radial-gradient(ellipse at center, #7be340 0%, #48a322 72%, rgba(72,163,34,0) 100%)',
                        opacity: op,
                        transform: `scale(${sc})`,
                        transition: 'opacity 0.25s ease, transform 0.25s ease',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Water Ripples */}
          {state.effects.ripples.map((rp) => (
            <div
              key={rp.id}
              className="water-ripple"
              style={{ left: rp.x, top: rp.y }}
            />
          ))}

          {/* Well (Top Center) */}
          <div
            onClick={onRefillWell}
            title={
              state.autoWater
                ? 'Auto-Well (Lv 4)'
                : `Click to refill well ($${state.refillCost})`
            }
            style={{
              position: 'absolute',
              left: 500,
              top: 62,
              transform: 'translate(-50%, -50%)',
              zIndex: 25,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <WellSprite size={68} />
            <div
              style={{
                width: 82,
                background: 'rgba(30,18,8,0.86)',
                borderRadius: 99,
                padding: '2px 5px',
                marginTop: -6,
                border: '1.5px solid #90caf9',
              }}
            >
              <div className="ring-bar" style={{ height: 6 }}>
                <div
                  className="ring-fill"
                  style={{
                    width: `${waterPct}%`,
                    background: waterPct > 25 ? 'linear-gradient(90deg,#29b6f6,#80d8ff)' : '#ff5252',
                  }}
                />
              </div>
              <div style={{ fontSize: 9.5, fontWeight: 800, color: '#e1f5fe', textAlign: 'center', lineHeight: 1.2 }}>
                {state.autoWater
                  ? 'AUTO'
                  : `${state.water}/${state.maxWater}${state.water < state.maxWater ? ` ($${state.refillCost})` : ''}`}
              </div>
            </div>
          </div>

          {/* Warehouse (Bottom Center) */}
          <div
            onClick={onOpenWarehouse}
            title="Warehouse — Click to view stock & send truck"
            style={{
              position: 'absolute',
              left: 525,
              top: 540,
              transform: 'translate(-50%, -50%)',
              zIndex: 25,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <WarehouseSprite size={78} />
            <div
              style={{
                width: 96,
                background: 'rgba(30,18,8,0.88)',
                borderRadius: 99,
                padding: '2px 6px',
                marginTop: -6,
                border: warehousePct >= 90 ? '1.5px solid #ff5252' : '1.5px solid #ffd54f',
              }}
            >
              <div className="ring-bar" style={{ height: 6 }}>
                <div
                  className="ring-fill"
                  style={{
                    width: `${warehousePct}%`,
                    background: warehousePct >= 90 ? '#ff5252' : 'linear-gradient(90deg,#ffd54f,#ffb300)',
                  }}
                />
              </div>
              <div style={{ fontSize: 9.5, fontWeight: 800, color: '#fff6dc', textAlign: 'center', lineHeight: 1.2 }}>
                STORE {warehouseUsed}/{state.warehouseCap}
              </div>
            </div>
          </div>

          {/* Truck (Bottom Left) */}
          <div
            onClick={state.truck.status === 'idle' ? onOpenTruck : onOpenWarehouse}
            title={
              state.truck.status === 'idle'
                ? 'Market Truck — Ship goods to earn cash'
                : 'Truck is on the road — Click to check cargo'
            }
            style={{
              position: 'absolute',
              left: truckX,
              top: 540,
              transform: 'translate(-50%, -50%)',
              opacity: truckOpacity,
              transition: 'left 0.12s linear',
              zIndex: 27,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <TruckSprite size={74} />
            <div
              style={{
                background:
                  state.truck.status === 'idle'
                    ? '#2e7d32'
                    : state.truck.status === 'returning'
                    ? '#0277bd'
                    : '#d84315',
                color: '#fff',
                fontSize: 9.5,
                fontWeight: 900,
                padding: '1px 7px',
                borderRadius: 99,
                border: '1.5px solid #fff',
                marginTop: -2,
                whiteSpace: 'nowrap',
              }}
            >
              {state.truck.status === 'idle'
                ? 'SELL TRUCK'
                : state.truck.status === 'returning'
                ? `RETURNING (${Math.ceil(state.truck.timer)}s)`
                : `+$${state.truck.pendingCash} (${Math.ceil(state.truck.timer)}s)`}
            </div>
          </div>

          {/* Airplane (Top Right — pointerEvents none while flying so it never blocks Well/Cheese Mill!) */}
          {state.level.allowedImports.length > 0 && (
            <div
              onClick={state.plane.status === 'idle' ? onOpenPlane : undefined}
              title="Cargo Plane — Import ingredients from town"
              style={{
                position: 'absolute',
                left: planeX,
                top: planeY,
                transform: `translate(-50%, -50%) scale(${planeScale})`,
                zIndex: 42,
                pointerEvents: state.plane.status === 'idle' ? 'auto' : 'none',
                cursor: state.plane.status === 'idle' ? 'pointer' : 'default',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'left 0.12s linear, top 0.12s linear',
              }}
            >
              <PlaneSprite size={70} />
              <div
                style={{
                  background: state.plane.status === 'idle' ? '#1565c0' : '#ef6c00',
                  color: '#fff',
                  fontSize: 9.5,
                  fontWeight: 900,
                  padding: '1px 7px',
                  borderRadius: 99,
                  border: '1.5px solid #fff',
                  marginTop: -2,
                  whiteSpace: 'nowrap',
                }}
              >
                {state.plane.status === 'idle'
                  ? 'ORDER PLANE'
                  : `FLYING (${Math.ceil(state.plane.timer)}s)`}
              </div>
            </div>
          )}

          {/* Factories around the meadow perimeter */}
          {FACTORY_ORDER.map((fid) => {
            const fDef = FACTORIES[fid];
            const f = state.factories[fid];
            const allowed = state.level.allowedFactories.includes(fid);
            if (!allowed && f.level === 0) return null;

            const missingInputs = fDef.inputs.filter((inp) => (state.warehouse[inp] || 0) <= 0);
            const canTrigger = f.level > 0 && !f.processing && missingInputs.length === 0;
            const maxReadyBatch = canTrigger
              ? Math.min(f.level, ...fDef.inputs.map((i) => state.warehouse[i] || 0))
              : 0;
            const progPct = f.processing ? ((f.duration - f.timer) / f.duration) * 100 : 0;
            const upgCost = f.level >= 1 && f.level < 3 ? fDef.upgradeCosts[f.level] : null;
            const nextMult = f.level === 1 ? '2× batch & 1.35× speed' : '3× batch & 1.75× speed';

            return (
              <div
                key={fid}
                style={{
                  position: 'absolute',
                  left: fDef.x,
                  top: fDef.y,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {f.level === 0 ? (
                  <button
                    onClick={() => onClickFactory(fid)}
                    style={{
                      width: 118,
                      minHeight: 74,
                      borderRadius: 14,
                      background: 'rgba(255, 248, 225, 0.78)',
                      border: '2.5px dashed #6b411c',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '4px 6px',
                      gap: 2,
                      opacity: state.money >= fDef.buildCost ? 1 : 0.7,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      {fDef.inputs.map((inp) => (
                        <ItemIcon key={inp} id={inp} size={18} />
                      ))}
                      <span style={{ fontSize: 10, fontWeight: 900, color: '#6b411c' }}>→</span>
                      <ItemIcon id={fDef.output} size={22} />
                    </div>
                    <div style={{ fontSize: 10.5, fontWeight: 900, color: '#42240c', lineHeight: 1.1 }}>
                      {fDef.name}
                    </div>
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 900,
                        color: state.money >= fDef.buildCost ? '#fff' : '#ffd8d8',
                        background: state.money >= fDef.buildCost ? '#2e7d32' : '#993322',
                        borderRadius: 99,
                        padding: '1px 7px',
                      }}
                    >
                      Build ${fDef.buildCost}
                    </div>
                  </button>
                ) : (
                  <div style={{ position: 'relative' }}>
                    {f.processing && (
                      <>
                        <div className="smoke-puff" style={{ left: 16, top: -8, zIndex: 45 }} />
                        <div className="smoke-puff" style={{ left: 34, top: -12, animationDelay: '0.45s', zIndex: 45 }} />
                      </>
                    )}
                    <button
                      onClick={() => onClickFactory(fid)}
                      style={{
                        width: 118,
                        borderRadius: 14,
                        background: 'linear-gradient(180deg, #fffdf6 0%, #f3e0bb 100%)',
                        border: `3px solid ${canTrigger ? '#43a047' : f.processing ? '#f59e0b' : '#5e3616'}`,
                        boxShadow: canTrigger
                          ? '0 0 14px rgba(118, 255, 3, 0.85), 0 4px 0 #3f220b'
                          : '0 4px 0 #3f220b',
                        padding: '5px 6px 5px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                        animation: canTrigger ? 'pulseRing 1.15s ease-in-out infinite' : 'none',
                      }}
                    >
                      {/* Level Badge */}
                      <span
                        style={{
                          position: 'absolute',
                          top: -9,
                          left: -6,
                          background: '#4e2d16',
                          color: '#ffe35c',
                          fontSize: 9.5,
                          fontWeight: 900,
                          padding: '1px 6px',
                          borderRadius: 99,
                          border: '1.5px solid #ffd54f',
                        }}
                      >
                        Lv{f.level}
                      </span>

                      {/* Input icons with stock count chips → Output */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        {fDef.inputs.map((inp) => {
                          const have = state.warehouse[inp] || 0;
                          return (
                            <div key={inp} style={{ position: 'relative', opacity: have > 0 ? 1 : 0.42 }}>
                              <ItemIcon id={inp} size={20} />
                              <span
                                style={{
                                  position: 'absolute',
                                  bottom: -3,
                                  right: -4,
                                  background: have > 0 ? '#2e7d32' : '#c62828',
                                  color: '#fff',
                                  fontSize: 8.5,
                                  fontWeight: 900,
                                  lineHeight: 1.1,
                                  padding: '0 3px',
                                  borderRadius: 99,
                                  border: '1px solid #fff',
                                }}
                              >
                                {have}
                              </span>
                            </div>
                          );
                        })}
                        <span style={{ fontSize: 10, fontWeight: 900, color: '#6b411c', marginLeft: 1 }}>→</span>
                        <ItemIcon id={fDef.output} size={23} />
                      </div>

                      <div style={{ fontSize: 10, fontWeight: 900, color: '#3b210d', lineHeight: 1.05, marginTop: 1 }}>
                        {fDef.name}
                      </div>

                      {f.processing ? (
                        <div style={{ width: '100%', marginTop: 1 }}>
                          <div className="ring-bar" style={{ height: 7 }}>
                            <div
                              className="ring-fill"
                              style={{ width: `${progPct}%`, background: 'linear-gradient(90deg,#ffca28,#66bb6a)' }}
                            />
                          </div>
                          <div style={{ fontSize: 8.5, fontWeight: 800, color: '#8a4f06', textAlign: 'center' }}>
                            {f.batchCount}× · {f.timer.toFixed(1)}s
                          </div>
                        </div>
                      ) : (
                        <div
                          style={{
                            fontSize: 9,
                            fontWeight: 800,
                            color: canTrigger ? '#1b5e20' : '#9b3a2e',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {canTrigger
                            ? `MAKE ×${maxReadyBatch}`
                            : `Need ${ITEMS[missingInputs[0]].name}`}
                        </div>
                      )}
                    </button>

                    {/* Larger Upgrade Pill with clear tooltip */}
                    {upgCost !== null && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpgradeFactory(fid);
                        }}
                        title={`Upgrade ${fDef.name} to Lv ${f.level + 1} (${nextMult})`}
                        style={{
                          position: 'absolute',
                          top: -11,
                          right: -8,
                          background: state.money >= upgCost ? '#1565c0' : '#6d4c41',
                          color: '#fff',
                          fontSize: 9.5,
                          fontWeight: 900,
                          padding: '2px 7px',
                          borderRadius: 99,
                          border: '1.5px solid #fff',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.28)',
                        }}
                      >
                        ↑${upgCost}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Ground Collectible Items */}
          {state.items.map((it) => {
            const def = ITEMS[it.itemId];
            const blinking = it.life < 6 && Math.floor(it.life * 6) % 2 === 0;
            return (
              <button
                key={it.uid}
                onClick={(e) => {
                  e.stopPropagation();
                  onCollectItem(it.uid);
                }}
                title={`${def.name} ($${def.sell}) — Click to collect`}
                style={{
                  position: 'absolute',
                  left: it.x,
                  top: it.y - it.z,
                  transform: 'translate(-50%, -50%)',
                  background: it.isImport ? 'rgba(129, 212, 250, 0.55)' : 'rgba(255,255,255,0.28)',
                  border: it.isImport ? '2px solid #0288d1' : 'none',
                  borderRadius: 99,
                  padding: 3,
                  zIndex: 35,
                  opacity: blinking ? 0.4 : 1,
                  filter: 'drop-shadow(0 3px 3px rgba(0,0,0,0.28))',
                }}
              >
                {it.isImport && it.z > 20 && (
                  <div style={{ fontSize: 16, textAlign: 'center', marginBottom: -8 }}>🪂</div>
                )}
                <ItemIcon id={it.itemId} size={def.category === 'bear' ? 38 : 30} />
              </button>
            );
          })}

          {/* Animals (z-index 8..14 safely beneath foreground buildings!) */}
          {state.animals.map((a) => {
            const def = ANIMALS[a.type];
            const hungry = def.role === 'producer' && a.hunger < 38;
            const zBand = 8 + Math.min(6, Math.max(0, Math.floor(((a.y - m.y) / m.h) * 6)));
            return (
              <div
                key={a.uid}
                style={{
                  position: 'absolute',
                  left: a.x,
                  top: a.y,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  zIndex: zBand,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {hungry && (
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 900,
                      color: '#fff',
                      background: '#d32f2f',
                      borderRadius: 99,
                      padding: '0 5px',
                      marginBottom: -4,
                      border: '1px solid #fff',
                    }}
                  >
                    !
                  </div>
                )}
                {/* Outer div flips facing; inner div runs waddle rotate so transforms never clobber! */}
                <div style={{ transform: `scaleX(${a.facing})`, opacity: a.stunTimer > 0 ? 0.65 : 1 }}>
                  <div style={{ animation: a.stunTimer > 0 ? 'none' : 'waddle 0.55s ease-in-out infinite' }}>
                    <AnimalSprite type={a.type} size={def.size} hungry={hungry} />
                  </div>
                </div>
                {def.role === 'producer' && (
                  <div className="ring-bar" style={{ width: 32, height: 4, marginTop: -5 }}>
                    <div
                      className="ring-fill"
                      style={{
                        width: `${a.hunger}%`,
                        background: a.hunger > 45 ? '#66bb6a' : a.hunger > 22 ? '#ffca28' : '#ef5350',
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}

          {/* Active Bears */}
          {state.bears.map((b) => {
            const bDef = BEAR_TYPES[b.type];
            const pct = Math.min(100, (b.cageProgress / bDef.clicksToCage) * 100);
            const progLabel = Number.isInteger(b.cageProgress)
              ? b.cageProgress
              : b.cageProgress.toFixed(1);
            return (
              <button
                key={`${b.uid}_${b.shakeCount || 0}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onClickBear(b.uid);
                }}
                title={b.state === 'falling' ? `${bDef.name} incoming!` : `Tap rapidly to cage ${bDef.name}!`}
                style={{
                  position: 'absolute',
                  left: b.x,
                  top: b.y - b.dropZ,
                  transform: 'translate(-50%, -50%)',
                  background: 'transparent',
                  padding: 0,
                  zIndex: 55,
                  cursor: b.state === 'roaming' ? 'crosshair' : 'default',
                  animation: b.shakeTimer > 0 ? 'bearShake 0.2s linear' : 'none',
                }}
              >
                {b.state === 'falling' && (
                  <div style={{ fontSize: 18, marginBottom: -8, textAlign: 'center' }}>🪂</div>
                )}
                <div style={{ transform: `scaleX(${b.facing})` }}>
                  <BearSprite type={b.type} size={60} />
                </div>
                <div
                  style={{
                    background: 'rgba(30,10,10,0.88)',
                    borderRadius: 99,
                    padding: '2px 5px',
                    border: '1.5px solid #ff8a80',
                    marginTop: -6,
                    minWidth: 66,
                  }}
                >
                  <div className="ring-bar" style={{ height: 6 }}>
                    <div
                      className="ring-fill"
                      style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#ffd54f,#66bb6a)' }}
                    />
                  </div>
                  <div style={{ fontSize: 8.5, fontWeight: 900, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap' }}>
                    {b.state === 'falling' ? 'INCOMING!' : `TAP! ${progLabel}/${bDef.clicksToCage}`}
                  </div>
                </div>
              </button>
            );
          })}

          {/* Floating Texts (clamped safely inside stage bounds so labels never clip!) */}
          {state.effects.floats.map((fl) => (
            <div
              key={fl.id}
              className="floating-text"
              style={{
                left: Math.max(96, Math.min(904, fl.x)),
                top: Math.max(76, Math.min(556, fl.y)),
                color: fl.color,
              }}
            >
              {fl.text}
            </div>
          ))}

          {/* Pause Overlay when manually paused via Space or Pause button */}
          {isManuallyPaused && (
            <div
              onClick={onResume}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(24, 15, 6, 0.45)',
                backdropFilter: 'blur(2px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 120,
                cursor: 'pointer',
              }}
            >
              <div className="parchment-panel" style={{ padding: '22px 38px', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#46250b' }}>⏸ PAUSED</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#6b4c2e', marginTop: 6 }}>
                  Press Space or click anywhere to resume
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
