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
  ANIMAL_RIGS,
  MULTI_DIR_ANIMALS,
  FACTORY_RIGS,
} from './Icons.jsx';

const MILL_CHIMNEY = {
  powderPlant: { left: 32, top: 4 },
  bakery: { left: 29, top: -2 },
  confectionery: { left: 26, top: 4 },
  meatCutter: { left: 26, top: 6 },
  smokehouse: { left: 32, top: -3 },
  packingPlant: { left: 29, top: -4 },
  separator: { left: 26, top: 4 },
  cheeseFactory: { left: 32, top: -2 },
  fanFactory: { left: 41, top: -3 },
  hatStudio: { left: 30, top: 8 },
  atelier: { left: 33, top: 1 },
};

export default function GameBoard({
  state,
  isPaused = false,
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
  const outerRef = useRef(null);
  const frameRef = useRef(null);
  const lastCollectRef = useRef({ x: -999, y: -999, ts: 0 });
  const [fit, setFit] = useState({ scale: 1, width: 1000, height: 600 });

  // Measure un-rotated layout size so CSS auto-landscape 90deg rotation never breaks framing or taps!
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        const s = Math.min(w / PLAY_AREA.width, h / PLAY_AREA.height);
        setFit({
          scale: s,
          width: Math.floor(PLAY_AREA.width * s),
          height: Math.floor(PLAY_AREA.height * s),
        });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  const scale = fit.scale;

  const handleMeadowClick = (e) => {
    const el = frameRef.current;
    const rect = el.getBoundingClientRect();
    const isRotated = Boolean(el.closest('.auto-landscape'));
    const x = isRotated
      ? ((e.clientY - rect.top) / rect.height) * PLAY_AREA.width
      : ((e.clientX - rect.left) / rect.width) * PLAY_AREA.width;
    const y = isRotated
      ? ((rect.right - e.clientX) / rect.width) * PLAY_AREA.height
      : ((e.clientY - rect.top) / rect.height) * PLAY_AREA.height;

    // Smart tap forgiveness: if tapping near any ground item, collect it instead of wasting water on grass!
    let nearestItem = null;
    let bestD = 46;
    for (const it of state.items) {
      if (it.kicked) continue;
      const iy = it.y - (it.z || 0);
      const d = Math.hypot(x - it.x, y - iy);
      if (d <= bestD) {
        bestD = d;
        nearestItem = it;
      }
    }
    if (nearestItem) {
      lastCollectRef.current = { x: nearestItem.x, y: nearestItem.y - (nearestItem.z || 0), ts: performance.now() };
      onCollectItem(nearestItem.uid);
      return;
    }

    // Ignore accidental double-tap on the spot of a just-collected item (prevents wasting water!)
    const lc = lastCollectRef.current;
    if (performance.now() - lc.ts < 320 && Math.hypot(x - lc.x, y - lc.y) < 42) {
      return;
    }

    onWater(x, y);
  };

  const m = PLAY_AREA.meadow;
  const warehouseUsed = getWarehouseUsed(state.warehouse);
  const warehousePct = state.warehouseCap > 0
    ? Math.min(100, Math.max(0, (warehouseUsed / state.warehouseCap) * 100))
    : 0;
  const wellFillProgress =
    state.wellRefilling && state.wellRefillDuration > 0
      ? Math.min(1, Math.max(0, 1 - state.wellRefillTimer / state.wellRefillDuration))
      : 0;
  const displayedWater = state.wellRefilling
    ? state.wellStartWater + (state.maxWater - state.wellStartWater) * wellFillProgress
    : state.water;
  const waterPct = state.maxWater > 0
    ? Math.min(100, Math.max(0, (displayedWater / state.maxWater) * 100))
    : 0;
  const wellIsEmpty = state.water <= 0 && !state.wellRefilling;
  const doShake = !state.paused && state.effects.shake > 0;
  const shakeX = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;
  const shakeY = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;

  // Truck position & facing direction (nose-left when driving out, nose-right when returning)
  let truckX = 88;
  let truckOpacity = 1;
  let truckFacing = 1;
  if (state.truck.status === 'going') {
    const goDur = state.truck.duration * 0.62;
    const p = goDur > 0 ? Math.min(1, 1 - state.truck.timer / goDur) : 1;
    truckX = 88 - p * 120;
    truckOpacity = Math.max(0.2, 1 - p * 0.8);
    truckFacing = -1;
  } else if (state.truck.status === 'returning') {
    const retDur = state.truck.duration * 0.38;
    const p = retDur > 0 ? Math.min(1, 1 - state.truck.timer / retDur) : 1;
    truckX = -32 + p * 120;
    truckOpacity = Math.min(1, 0.3 + p * 0.7);
    truckFacing = 1;
  }

  // Plane position & facing direction (nose-left flying west, nose-right returning east)
  let planeX = 910;
  let planeY = 58;
  let planeScale = 0.96;
  let planeFacing = -1;
  if (state.plane.status === 'flying') {
    const p = state.plane.duration > 0 ? Math.min(1, Math.max(0, 1 - state.plane.timer / state.plane.duration)) : 1;
    planeX = 920 - Math.sin(p * Math.PI) * 560;
    planeY = 38 + Math.sin(p * Math.PI * 2) * 8;
    planeScale = 1.04;
    planeFacing = p < 0.5 ? -1 : 1;
  }

  return (
    <div ref={outerRef} className="stage-outer">
      <div
        ref={frameRef}
        className="stage-frame"
        style={{
          width: fit.width,
          height: fit.height,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <div
          className={`stage-inner ${isPaused || state.paused ? 'stage-paused' : ''}`}
          style={{
            transform: `scale(${scale})`,
          }}
        >
          {/* Illustrated Farm Frenzy 2-style Scalloped Meadow Background */}
          <img
            src="/assets/environment/meadow-bg.jpg"
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: 1000,
              height: 600,
              objectFit: 'cover',
              pointerEvents: 'none',
            }}
          />

          {/* Interactive Grass Grid (painted lush blade tufts + daisies matching 12-31-24 reference!) */}
          <div
            onPointerDown={(e) => {
              if (e.button && e.button !== 0) return;
              handleMeadowClick(e);
            }}
            style={{
              position: 'absolute',
              left: m.x,
              top: m.y,
              width: m.w,
              height: m.h,
              display: 'grid',
              gridTemplateColumns: `repeat(${PLAY_AREA.grassCols}, 1fr)`,
              gridTemplateRows: `repeat(${PLAY_AREA.grassRows}, 1fr)`,
              cursor: state.wellRefilling ? 'wait' : 'pointer',
              borderRadius: '40px',
              overflow: 'visible',
              zIndex: 4,
            }}
          >
            {state.grass.map((val, idx) => {
              const op = Math.min(1, val / 48);
              const sc = 0.42 + (Math.min(100, val) / 100) * 0.64;
              const flip = idx % 2 === 1 ? -1 : 1;
              const showFlower = val >= 65 && (idx % 7 === 1 || idx % 11 === 4);
              return (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    overflow: 'visible',
                  }}
                >
                  {val > 4 && (
                    <div
                      style={{
                        position: 'relative',
                        width: '124%',
                        height: '126%',
                        opacity: op,
                        transform: `translateY(10%) scale(${sc}) scaleX(${flip})`,
                        transformOrigin: 'center bottom',
                        transition: 'opacity 0.28s ease, transform 0.32s ease',
                        pointerEvents: 'none',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src="/assets/environment/grass-tuft.png"
                        alt=""
                        draggable={false}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          objectPosition: 'center bottom',
                          display: 'block',
                          transformOrigin: 'center bottom',
                          animation: val > 28
                            ? `grassSway ${2.6 + (idx % 5) * 0.35}s ease-in-out ${(idx % 7) * 0.18}s infinite`
                            : 'none',
                        }}
                      />
                      {showFlower && (
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 16 16"
                          style={{
                            position: 'absolute',
                            bottom: '32%',
                            left: idx % 3 === 0 ? '30%' : '56%',
                            pointerEvents: 'none',
                            filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.28))',
                          }}
                        >
                          <circle cx="8" cy="3.5" r="2.6" fill="#ffffff" />
                          <circle cx="12" cy="6.8" r="2.6" fill="#f8fafc" />
                          <circle cx="10.5" cy="11.5" r="2.6" fill="#ffffff" />
                          <circle cx="5.5" cy="11.5" r="2.6" fill="#f1f5f9" />
                          <circle cx="4" cy="6.8" r="2.6" fill="#ffffff" />
                          <circle cx="8" cy="8" r="2.6" fill="#ffca28" />
                        </svg>
                      )}
                    </div>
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

          {/* Running Dust Puffs & Eating Grass Crumbs */}
          {(state.effects.puffs || []).map((pf) => (
            <div
              key={pf.id}
              className="dust-puff"
              style={{
                left: pf.x,
                top: pf.y,
                width: pf.size,
                height: pf.size,
                background: pf.color,
              }}
            />
          ))}

          {/* Well (Top Center Cove — matches 12-23-17 wooden log well + animated pump & blue segmented meter!) */}
          <div
            style={{
              position: 'absolute',
              left: 500,
              top: 146,
              transform: 'translate(-50%, -50%)',
              zIndex: 25,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <button
              className="mill-static-btn"
              onClick={onRefillWell}
              title={
                state.autoWater
                  ? 'Auto-Well (Lv 4)'
                  : state.wellRefilling
                  ? 'Refilling well...'
                  : `Well ${state.water}/${state.maxWater} — Click to refill ($${state.refillCost})`
              }
              style={{
                position: 'relative',
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
              }}
            >
              {/* Bouncing red downward arrow when well is empty (12-23-17 reference) */}
              {wellIsEmpty && (
                <div
                  className="well-empty-arrow"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: -22,
                    zIndex: 8,
                    pointerEvents: 'none',
                    filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.35))',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <path
                      d="M9 2h6v10h4l-7 10L5 12h4z"
                      fill="#ff3b2f"
                      stroke="#5c110b"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}

              <div
                className={state.wellRefilling ? 'well-refilling' : undefined}
                style={{ transformOrigin: 'center bottom' }}
              >
                <WellSprite size={84} />
              </div>
            </button>

            {/* Vertical segmented blue water thermometer (stays still while well pumps!) */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Gold coin + refill cost badge above meter when empty (12-23-17 reference) */}
              {wellIsEmpty && (
                <div
                  style={{
                    position: 'absolute',
                    top: -21,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                    background: 'rgba(38, 22, 9, 0.72)',
                    border: '1.5px solid #ffd54f',
                    borderRadius: 99,
                    padding: '1px 6px 1px 3px',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    zIndex: 8,
                    boxShadow: '0 2px 3px rgba(0,0,0,0.35)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #fff9c4 0%, #ffca28 60%, #c88600 100%)',
                      border: '1px solid #5c3800',
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ fontSize: 10, fontWeight: 900, color: '#fff8de', lineHeight: 1 }}>
                    {state.refillCost}
                  </span>
                </div>
              )}

              <div
                style={{
                  position: 'relative',
                  width: 9,
                  height: 62,
                  borderRadius: 2,
                  background: 'linear-gradient(90deg, #e5e7eb 0%, #ffffff 55%, #d1d5db 100%)',
                  border: '1.5px solid #3f2814',
                  boxShadow: '0 2px 3px rgba(0,0,0,0.3)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: `${waterPct}%`,
                    background: state.wellRefilling || waterPct > 25
                      ? 'linear-gradient(90deg, #1565c0 0%, #42a5f5 55%, #1e88e5 100%)'
                      : 'linear-gradient(90deg, #c62828 0%, #ef5350 55%, #b71c1c 100%)',
                    transition: state.wellRefilling ? 'height 0.06s linear' : 'height 0.12s linear',
                  }}
                />
                {/* Segment tick lines */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 14px, rgba(63,40,20,0.38) 14px, rgba(63,40,20,0.38) 15px)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Warehouse / Open Store Shed (Bottom Center — matches 12-31-24 rustic log-roof shed stacking real items!) */}
          {(() => {
            const stackedItems = [];
            for (const [itemId, count] of Object.entries(state.warehouse)) {
              if (!ITEMS[itemId] || count <= 0) continue;
              for (let c = 0; c < count; c++) stackedItems.push(itemId);
            }
            const visibleItems = stackedItems.slice(0, 18);
            const extraCount = Math.max(0, stackedItems.length - visibleItems.length);
            const slotCount = Math.max(1, Math.min(12, state.warehouseCap));
            return (
              <div
                onClick={onOpenWarehouse}
                title={`Store ${warehouseUsed}/${state.warehouseCap} — Click to view stock & send truck`}
                style={{
                  position: 'absolute',
                  left: 500,
                  top: 522,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 25,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <WarehouseSprite size={144} />

                  {/* Stacked stored goods resting directly on the open wooden plank floor */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '16%',
                      right: '16%',
                      bottom: '13%',
                      height: '49%',
                      display: 'flex',
                      flexDirection: 'column-reverse',
                      flexWrap: 'wrap',
                      alignContent: 'flex-start',
                      gap: 1.5,
                      overflow: 'hidden',
                      pointerEvents: 'none',
                    }}
                  >
                    {visibleItems.map((itemId, i) => (
                      <div
                        key={`${itemId}_${i}`}
                        style={{
                          width: 15,
                          height: 15,
                          borderRadius: 3,
                          background: 'linear-gradient(180deg, rgba(255,252,240,0.96) 0%, rgba(232,216,184,0.96) 100%)',
                          border: '1px solid #6b4c28',
                          boxShadow: '0 1px 1px rgba(0,0,0,0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <ItemIcon id={itemId} size={12} />
                      </div>
                    ))}
                  </div>

                  {extraCount > 0 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '39%',
                        right: '13%',
                        background: 'rgba(38,22,9,0.85)',
                        color: '#ffe35c',
                        fontSize: 8.5,
                        fontWeight: 900,
                        padding: '0 4px',
                        borderRadius: 99,
                        border: '1px solid #ffd54f',
                        pointerEvents: 'none',
                      }}
                    >
                      +{extraCount}
                    </div>
                  )}
                </div>

                {/* Clean segmented horizontal slot bar directly beneath the wooden deck (12-31-24 reference) */}
                <div
                  style={{
                    position: 'relative',
                    width: 88,
                    height: 8,
                    marginTop: -4,
                    borderRadius: 3,
                    background: 'linear-gradient(180deg, #f3f4f6 0%, #e5e7eb 60%, #d1d5db 100%)',
                    border: '1.5px solid #4a2e14',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.32)',
                    overflow: 'hidden',
                    pointerEvents: 'none',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${warehousePct}%`,
                      background:
                        warehousePct >= 90
                          ? 'linear-gradient(180deg, #ef5350 0%, #c62828 100%)'
                          : 'linear-gradient(180deg, #63c5ff 0%, #1e88e5 100%)',
                      transition: 'width 0.14s linear',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `repeating-linear-gradient(to right, transparent 0px, transparent calc(${100 / slotCount}% - 1px), rgba(74,46,20,0.45) calc(${100 / slotCount}% - 1px), rgba(74,46,20,0.45) ${100 / slotCount}%)`,
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>
            );
          })()}

          {/* Truck (Bottom Left — faces nose-left heading out, nose-right returning) */}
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
              top: 546,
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
            <TruckSprite
              size={82}
              facing={truckFacing}
              driving={state.truck.status !== 'idle'}
            />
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
              <PlaneSprite
                size={82}
                facing={planeFacing}
                flying={state.plane.status === 'flying'}
              />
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
            const totalLoad = (f.processing ? 1 : 0) + (f.queue || 0);
            const canAddMore = f.level > 0 && missingInputs.length === 0 && totalLoad < f.level;
            const canTrigger = f.level > 0 && !f.processing && missingInputs.length === 0;
            const progPct =
              f.processing && f.duration > 0
                ? Math.min(100, Math.max(0, ((f.duration - f.timer) / f.duration) * 100))
                : 0;
            const upgCost = f.level >= 1 && f.level < 3 ? fDef.upgradeCosts[f.level] : null;
            const nextMult = f.level === 1 ? '2 queue slots & 1.35× speed' : '3 queue slots & 1.75× speed';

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
                    title={`Build ${fDef.name} for $${fDef.buildCost}`}
                    style={{
                      position: 'relative',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      opacity: state.money >= fDef.buildCost ? 1 : 0.72,
                    }}
                  >
                    {/* Classic golden-framed wooden signpost */}
                    <div
                      style={{
                        width: 56,
                        height: 44,
                        borderRadius: 8,
                        background: 'linear-gradient(180deg, #fffdf4 0%, #f5e2ba 100%)',
                        border: '3px solid #d49b27',
                        boxShadow: '0 3px 6px rgba(0,0,0,0.3), inset 0 0 0 1.5px #fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2,
                      }}
                    >
                      <ItemIcon id={fDef.output} size={30} />
                    </div>
                    {/* Wooden stake post */}
                    <div
                      style={{
                        width: 8,
                        height: 12,
                        background: 'linear-gradient(90deg, #6b3e18 0%, #9c622b 55%, #5c3311 100%)',
                        border: '1px solid #3f220b',
                        marginTop: -2,
                        zIndex: 1,
                      }}
                    />
                    {/* Classic blue price pill */}
                    <div
                      style={{
                        marginTop: -12,
                        fontSize: 10.5,
                        fontWeight: 900,
                        color: '#fff',
                        background: state.money >= fDef.buildCost
                          ? 'linear-gradient(180deg, #4db8ff 0%, #1573cc 100%)'
                          : 'linear-gradient(180deg, #9ca3af 0%, #4b5563 100%)',
                        border: '2px solid #e6f4ff',
                        borderRadius: 99,
                        padding: '1px 10px',
                        boxShadow: '0 2px 0 #0e3f73, 0 3px 5px rgba(0,0,0,0.32)',
                        zIndex: 3,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ${fDef.buildCost}
                    </div>
                  </button>
                ) : FACTORY_RIGS[fid] ? (
                  (() => {
                    const MillRig = FACTORY_RIGS[fid];
                    const chim = MILL_CHIMNEY[fid] || { left: 32, top: 4 };
                    return (
                      <div
                        style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
                      >
                        {f.processing && (
                          <>
                            <div className="smoke-puff" style={{ left: chim.left, top: chim.top, zIndex: 45 }} />
                            <div className="smoke-puff" style={{ left: chim.left + 4, top: chim.top - 4, animationDelay: '0.35s', zIndex: 45 }} />
                            <div className="smoke-puff" style={{ left: chim.left - 3, top: chim.top - 2, animationDelay: '0.7s', zIndex: 45 }} />
                          </>
                        )}

                        <button
                          className="mill-static-btn"
                          onClick={() => onClickFactory(fid)}
                          title={`${fDef.name} (Lv ${f.level}) — ${f.processing ? `Processing ${totalLoad}/${f.level} (${f.timer.toFixed(1)}s)${canAddMore ? ' — Click to queue 1 more' : ''}` : missingInputs.length === 0 ? `Click to load ${fDef.inputs.map((i) => ITEMS[i].name).join(' + ')}` : `Need ${missingInputs.map((i) => ITEMS[i].name).join(' + ')}`}`}
                          style={{
                            position: 'relative',
                            background: 'transparent',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            border: 'none',
                            zIndex: 2,
                          }}
                        >
                          <div
                            className={
                              f.processing
                                ? 'factory-working'
                                : f.popTimer > 0
                                ? 'factory-pop'
                                : undefined
                            }
                            style={{ transformOrigin: 'center bottom' }}
                          >
                            <MillRig size={108} processing={f.processing} canTrigger={canAddMore} />
                          </div>
                        </button>

                        {/* Always-visible segmented vertical thermometer bar (matches 12-06-16 reference: lime-green bottom→top fill, empty white with subtle rust edge when idle) */}
                        <div
                          style={{
                            position: 'relative',
                            marginLeft: -2,
                            height: 68,
                            width: 9,
                            borderRadius: 2,
                            background: 'linear-gradient(90deg, #e5e7eb 0%, #ffffff 55%, #d1d5db 100%)',
                            border: '1.5px solid #3f2814',
                            boxShadow: f.processing
                              ? '0 2px 3px rgba(0,0,0,0.32)'
                              : 'inset 2px 0 0 rgba(185, 70, 32, 0.55), 0 2px 3px rgba(0,0,0,0.32)',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                            zIndex: 5,
                            pointerEvents: 'none',
                          }}
                        >
                          <div
                            style={{
                              width: '100%',
                              height: f.processing ? `${progPct}%` : '0%',
                              background: 'linear-gradient(90deg, #5d9f1b 0%, #a8e62e 50%, #73b61d 100%)',
                              transition: f.processing ? 'height 0.08s linear' : 'none',
                            }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 12px, rgba(63,40,20,0.4) 12px, rgba(63,40,20,0.4) 13px)',
                              pointerEvents: 'none',
                            }}
                          />
                        </div>

                        {/* Output product emblem attached directly on the mill roof (high-contrast white backing) */}
                        <div
                          title={`${fDef.name}: ${fDef.inputs.map((i) => ITEMS[i]?.name || i).join(' + ')} → ${ITEMS[fDef.output]?.name || fDef.output}`}
                          style={{
                            position: 'absolute',
                            top: 16,
                            left: '42%',
                            transform: 'translateX(-50%)',
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'radial-gradient(circle at 35% 30%, #ffffff 0%, #fffaf0 78%, #f2e4c8 100%)',
                            border: `2px solid ${canAddMore ? '#2e7d32' : '#5c3a1a'}`,
                            boxShadow: canAddMore
                              ? '0 0 8px rgba(118,255,3,0.82), 0 2px 3px rgba(0,0,0,0.38)'
                              : '0 2px 3px rgba(0,0,0,0.38)',
                            zIndex: 8,
                            pointerEvents: 'none',
                          }}
                        >
                          <ItemIcon id={fDef.output} size={23} />
                        </div>

                        {/* Small queue slots dots (only when Lv > 1 or actively queued) */}
                        {(f.level > 1 || totalLoad > 0) && (
                          <div
                            style={{
                              position: 'absolute',
                              top: 4,
                              right: -4,
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 2.5,
                              zIndex: 6,
                              pointerEvents: 'none',
                            }}
                          >
                            {Array.from({ length: f.level }, (_, qi) => (
                              <span
                                key={qi}
                                style={{
                                  width: 7,
                                  height: 7,
                                  borderRadius: 99,
                                  border: '1.5px solid #3f2814',
                                  background: qi < totalLoad ? '#8bc34a' : 'rgba(255,255,255,0.82)',
                                  boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                                }}
                              />
                            ))}
                          </div>
                        )}

                        {/* Classic rounded hammer upgrade pill centered under the stall (gray when locked, blue when affordable!) */}
                        {upgCost !== null && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onUpgradeFactory(fid);
                            }}
                            title={`Upgrade ${fDef.name} to Lv ${f.level + 1} (${nextMult})`}
                            style={{
                              position: 'absolute',
                              bottom: -4,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              background: state.money >= upgCost
                                ? 'linear-gradient(180deg, #5ec4ff 0%, #1976d2 100%)'
                                : 'linear-gradient(180deg, #b5b0a6 0%, #868077 100%)',
                              color: '#fff',
                              fontSize: 10,
                              fontWeight: 900,
                              padding: '2px 9px',
                              borderRadius: 99,
                              border: state.money >= upgCost ? '1.5px solid #e6f4ff' : '1.5px solid #6b655c',
                              boxShadow: '0 2px 3px rgba(0,0,0,0.32)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 3,
                              zIndex: 9,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <span>🔨</span>
                            <span>{upgCost}</span>
                            <span
                              aria-hidden="true"
                              style={{
                                width: 9,
                                height: 9,
                                borderRadius: '50%',
                                background: state.money >= upgCost
                                  ? 'radial-gradient(circle at 35% 35%, #fff9c4 0%, #ffca28 60%, #d48b00 100%)'
                                  : 'radial-gradient(circle at 35% 35%, #f5f5f5 0%, #d4d0c8 65%, #9e9991 100%)',
                                border: '1px solid rgba(0,0,0,0.28)',
                                display: 'inline-block',
                              }}
                            />
                          </button>
                        )}
                      </div>
                    );
                  })()
                ) : (
                  <div
                    style={{ position: 'relative' }}
                  >
                    {/* Tiny brick chimney */}
                    <div
                      style={{
                        position: 'absolute',
                        top: -13,
                        left: 16,
                        width: 14,
                        height: 15,
                        borderRadius: '3px 3px 0 0',
                        background: 'linear-gradient(180deg, #b45309 0%, #78350f 100%)',
                        border: '2px solid #451a03',
                        zIndex: 1,
                        pointerEvents: 'none',
                      }}
                    />
                    {f.processing && (
                      <>
                        <div className="smoke-puff" style={{ left: 14, top: -22, zIndex: 45 }} />
                        <div className="smoke-puff" style={{ left: 18, top: -24, animationDelay: '0.35s', zIndex: 45 }} />
                        <div className="smoke-puff" style={{ left: 12, top: -20, animationDelay: '0.7s', zIndex: 45 }} />
                      </>
                    )}
                    <button
                      onClick={() => onClickFactory(fid)}
                      className={
                        f.processing
                          ? 'factory-working'
                          : f.popTimer > 0
                          ? 'factory-pop'
                          : undefined
                      }
                      style={{
                        position: 'relative',
                        width: 118,
                        borderRadius: 14,
                        background: 'linear-gradient(180deg, #fffdf6 0%, #f3e0bb 100%)',
                        border: `3px solid ${canTrigger ? '#43a047' : f.processing ? '#f59e0b' : '#5e3616'}`,
                        boxShadow: canTrigger
                          ? '0 0 14px rgba(118, 255, 3, 0.85), 0 4px 0 #3f220b'
                          : f.processing
                          ? `0 0 16px ${fDef.color}88, 0 4px 0 #3f220b`
                          : '0 4px 0 #3f220b',
                        padding: '0 6px 5px',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                        animation: canTrigger ? 'pulseRing 1.15s ease-in-out infinite' : undefined,
                        zIndex: 2,
                      }}
                    >
                      {/* Color-coded Mill Roof Strip */}
                      <div
                        style={{
                          width: 'calc(100% + 12px)',
                          height: 11,
                          background: `linear-gradient(180deg, ${fDef.color} 0%, ${fDef.color}cc 100%)`,
                          borderBottom: '2px solid rgba(63, 34, 11, 0.45)',
                          marginBottom: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          paddingRight: 8,
                          gap: 3,
                        }}
                      >
                        {f.processing && (
                          <>
                            <span className="mill-window" style={{ width: 6, height: 6 }} />
                            <span className="mill-window" style={{ width: 6, height: 6, animationDelay: '0.25s' }} />
                          </>
                        )}
                      </div>

                      {/* Level Badge */}
                      <span
                        style={{
                          position: 'absolute',
                          top: 1,
                          left: 3,
                          background: '#4e2d16',
                          color: '#ffe35c',
                          fontSize: 8.5,
                          fontWeight: 900,
                          padding: '0 5px',
                          borderRadius: 99,
                          border: '1px solid #ffd54f',
                          lineHeight: 1.25,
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
                              style={{ width: `${progPct}%`, background: 'linear-gradient(90deg,#a8e62e,#5d9f1b)' }}
                            />
                          </div>
                          <div style={{ fontSize: 8.5, fontWeight: 800, color: '#8a4f06', textAlign: 'center' }}>
                            {totalLoad}/{f.level} · {f.timer.toFixed(1)}s{canAddMore ? ' (+1)' : ''}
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
                            ? 'MAKE 1'
                            : `Need ${ITEMS[missingInputs[0]].name}`}
                        </div>
                      )}
                    </button>

                    {/* Vertical side progress meter (classic Farm Frenzy style) */}
                    {f.processing && (
                      <div
                        style={{
                          position: 'absolute',
                          right: -11,
                          top: 8,
                          bottom: 6,
                          width: 7,
                          borderRadius: 99,
                          background: 'rgba(38, 22, 9, 0.72)',
                          border: '1px solid rgba(255,255,255,0.65)',
                          overflow: 'hidden',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                          zIndex: 5,
                          pointerEvents: 'none',
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            height: `${progPct}%`,
                            background: 'linear-gradient(180deg, #aeea00 0%, #43a047 100%)',
                            transition: 'height 0.08s linear',
                          }}
                        />
                      </div>
                    )}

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
                          zIndex: 6,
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

          {/* Ground Collectible Items (plus flying kicked items arcing cleanly into the store!) */}
          {state.items.map((it) => {
            const def = ITEMS[it.itemId];
            const blinking = !it.kicked && it.life < 6 && Math.floor(it.life * 6) % 2 === 0;
            const shadowScale = Math.max(0.45, 1 - (it.z || 0) / 160);
            const shadowOpacity = Math.max(0.12, 0.32 - (it.z || 0) / 360);
            return (
              <React.Fragment key={it.uid}>
                {it.kicked && (
                  <div
                    style={{
                      position: 'absolute',
                      left: it.x,
                      top: it.y + 8,
                      width: 28,
                      height: 9,
                      borderRadius: '50%',
                      background: 'rgba(30, 18, 6, 0.75)',
                      opacity: shadowOpacity,
                      transform: `translate(-50%, -50%) scale(${shadowScale.toFixed(2)})`,
                      pointerEvents: 'none',
                      zIndex: 18,
                    }}
                  />
                )}
                <button
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    lastCollectRef.current = { x: it.x, y: it.y - (it.z || 0), ts: performance.now() };
                    onCollectItem(it.uid);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      onCollectItem(it.uid);
                    }
                  }}
                  title={`${def.name} ($${def.sell}) — Click to collect`}
                  style={{
                    position: 'absolute',
                    left: it.x,
                    top: it.y - it.z,
                    width: def.category === 'bear' ? 58 : 52,
                    height: def.category === 'bear' ? 58 : 52,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `translate(-50%, -50%)${it.kicked ? ` rotate(${Math.round(it.kickAngle || 0)}deg) scale(1.06)` : ''}`,
                    background: it.kicked
                      ? 'rgba(255, 243, 176, 0.52)'
                      : it.isImport
                      ? 'rgba(129, 212, 250, 0.55)'
                      : 'radial-gradient(circle, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.22) 55%, rgba(255,255,255,0) 74%)',
                    border: it.isImport && !it.kicked ? '2px solid #0288d1' : 'none',
                    borderRadius: 99,
                    padding: 0,
                    zIndex: it.kicked ? 42 : 35,
                    opacity: blinking ? 0.4 : 1,
                    touchAction: 'manipulation',
                    filter: it.kicked
                      ? 'drop-shadow(0 0 6px rgba(255, 224, 102, 0.85)) drop-shadow(0 3px 3px rgba(0,0,0,0.28))'
                      : 'drop-shadow(0 3px 3px rgba(0,0,0,0.32))',
                  }}
                >
                  {it.isImport && it.z > 20 && !it.kicked && (
                    <div style={{ fontSize: 16, position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>🪂</div>
                  )}
                  <ItemIcon id={it.itemId} size={def.category === 'bear' ? 42 : 34} />
                </button>
              </React.Fragment>
            );
          })}

          {/* Animals (z-index 8..14 safely beneath foreground buildings!) */}
          {state.animals.map((a) => {
            const def = ANIMALS[a.type];
            const hungry = def.role === 'producer' && a.hunger < 38;
            const zBand = 8 + Math.min(6, Math.max(0, Math.floor(((a.y - m.y) / m.h) * 6)));
            const phase = a.walkPhase || 0;
            const animState = a.stunTimer > 0 ? 'stun' : (a.animState || 'walk');
            const kickPhase = a.kickTimer > 0 ? Math.max(0, Math.min(1, 1 - a.kickTimer / 0.36)) : 0;
            const barkPhase = a.barkAnimTimer > 0 ? Math.max(0, Math.min(1, 1 - a.barkAnimTimer / 0.36)) : 0;
            const dir = a.dir || (a.facing >= 0 ? 'right' : 'left');
            const turnPop = a.turnTimer > 0 ? Math.sin((a.turnTimer / 0.22) * Math.PI) : 0;
            const hasMultiDir = MULTI_DIR_ANIMALS.has(a.type);
            const flipX = hasMultiDir && (dir === 'up' || dir === 'down') ? 1 : a.facing;
            // Subtle smooth perspective turn glide instead of a harsh bounce pop
            const turnScaleX = 1 - turnPop * 0.11;
            const turnScaleY = 1 + turnPop * 0.02;
            const isMoving = animState === 'walk' || animState === 'run';
            const hopAmp = animState === 'run' ? 9 : animState === 'walk' ? 5 : 0;
            const hopY = isMoving ? Math.abs(Math.sin(phase)) * hopAmp : 0;
            const strideTilt = isMoving
              ? Math.sin(phase) * (animState === 'run' ? 6.5 : 4) + (animState === 'run' ? 4 : 0)
              : 0;
            // Squash on landing (sin near 0), stretch slightly at apex (sin near 1)
            const bounceNorm = hopAmp > 0 ? hopY / hopAmp : 0;
            const sx = isMoving ? 1 + (0.5 - bounceNorm) * (animState === 'run' ? 0.14 : 0.08) : 1;
            const sy = isMoving ? 1 - (0.5 - bounceNorm) * (animState === 'run' ? 0.14 : 0.08) : 1;
            const shadowScale = Math.max(0.68, 1 - hopY / 26);
            const shadowOpacity = Math.max(0.16, 0.34 - hopY / 45);
            const innerAnim =
              a.producePopTimer > 0
                ? 'animalProducePop 0.42s ease-out'
                : animState === 'eat'
                ? 'animalEatPeck 0.46s ease-in-out infinite'
                : animState === 'idle'
                ? 'animalIdleBreathe 2.1s ease-in-out infinite'
                : 'none';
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
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: 12,
                      fontWeight: 900,
                      color: '#fff',
                      background: '#d32f2f',
                      borderRadius: 99,
                      padding: '0 6px',
                      border: '1.5px solid #fff',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
                      zIndex: 4,
                      lineHeight: 1.25,
                      pointerEvents: 'none',
                    }}
                  >
                    !
                  </div>
                )}
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {/* Dynamic grounded contact shadow that shrinks when the animal hops up */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 2,
                      left: '50%',
                      width: def.size * 0.72,
                      height: Math.max(8, def.size * 0.2),
                      borderRadius: '50%',
                      background: 'rgba(28, 18, 6, 0.7)',
                      opacity: shadowOpacity,
                      transform: `translateX(-50%) scale(${shadowScale})`,
                      pointerEvents: 'none',
                    }}
                  />
                  {/* Outer div flips facing (except vertical front/back views) + smooth squash pulse on turn + unified hungry glow */}
                  <div
                    style={{
                      transform: `scaleX(${flipX}) scale(${turnScaleX.toFixed(3)}, ${turnScaleY.toFixed(3)})`,
                      transformOrigin: 'center bottom',
                      opacity: a.stunTimer > 0 ? 0.65 : 1,
                      filter: hungry ? 'drop-shadow(0 0 5px rgba(211, 47, 47, 0.92))' : undefined,
                    }}
                  >
                    {ANIMAL_RIGS[a.type] ? (
                      <AnimalSprite
                        type={a.type}
                        size={def.size}
                        hungry={hungry}
                        animState={animState}
                        walkPhase={phase}
                        kickPhase={kickPhase}
                        barkPhase={barkPhase}
                        producePop={a.producePopTimer > 0}
                        dir={dir}
                      />
                    ) : (
                      <div
                        style={{
                          transform: isMoving
                            ? `translateY(${-hopY.toFixed(1)}px) rotate(${strideTilt.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
                            : 'none',
                          transformOrigin: 'center bottom',
                        }}
                      >
                        <div style={{ animation: innerAnim, transformOrigin: 'center bottom' }}>
                          <AnimalSprite type={a.type} size={def.size} hungry={hungry} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {def.role === 'producer' && (
                  <div className="ring-bar" style={{ width: 32, height: 4, marginTop: -2, zIndex: 2 }}>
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
                key={b.uid}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onClickBear(b.uid);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    onClickBear(b.uid);
                  }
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
