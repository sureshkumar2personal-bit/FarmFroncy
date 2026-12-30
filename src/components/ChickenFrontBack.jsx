import React from 'react';

// Pure-vector Front (coming down) & Back (going up) views for the white farm Chicken.
// Uses standalone pure-vector Claude-crafted SVGs (/assets/animals/chicken-{front,back}.svg, 0 raster)
// with zero duplicate gradient IDs even when many hens roam the meadow at once.

export function ChickenFrontBack({
  dir = 'down',
  size = 54,
  animState = 'idle',
  walkPhase = 0,
  producePop = false,
}) {
  const isFront = dir === 'down';
  const isMoving = animState === 'walk' || animState === 'run';
  const isRun = animState === 'run';
  const isEat = animState === 'eat';
  const isStun = animState === 'stun';

  const s = isMoving ? Math.sin(walkPhase) : 0;
  const c = isMoving ? Math.cos(walkPhase) : 0;
  const bobY = isEat ? 2.5 : isMoving ? -Math.abs(s) * (isRun ? 4.2 : 2.6) : 0;
  const tilt = isEat ? 0 : isMoving ? c * (isRun ? 8.5 : 5.5) : 0;
  const sx = isEat ? 1.05 : isMoving ? 1 + (0.5 - Math.abs(s)) * (isRun ? 0.1 : 0.06) : 1;
  const sy = isEat ? 0.92 : isMoving ? 1 - (0.5 - Math.abs(s)) * (isRun ? 0.1 : 0.06) : 1;
  const shadowScale = Math.max(0.75, 1 - Math.abs(bobY) / 22);

  const w = Math.round(size * 1.02);
  const h = w;
  const idleAnim =
    animState === 'idle' && !producePop ? 'animalIdleBreathe 2.1s ease-in-out infinite' : 'none';

  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: isStun ? 'saturate(0.42) brightness(0.92)' : 'none',
        animation: producePop ? 'animalProducePop 0.42s ease-out' : idleAnim,
        transformOrigin: 'center bottom',
      }}
    >
      {/* Grounded contact shadow */}
      <div
        style={{
          position: 'absolute',
          bottom: Math.round(h * 0.03),
          left: '50%',
          width: Math.round(w * 0.64),
          height: Math.round(h * 0.14),
          borderRadius: '50%',
          background: 'rgba(42, 24, 10, 0.28)',
          transform: `translateX(-50%) scale(${shadowScale.toFixed(2)})`,
          pointerEvents: 'none',
        }}
      />
      <img
        src={isFront ? '/assets/animals/chicken-front.svg' : '/assets/animals/chicken-back.svg'}
        alt={isFront ? 'Chicken front' : 'Chicken back'}
        width={w}
        height={h}
        draggable={false}
        style={{
          position: 'relative',
          width: w,
          height: h,
          objectFit: 'contain',
          display: 'block',
          transform: `translateY(${bobY.toFixed(2)}px) rotate(${tilt.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
          transformOrigin: 'center bottom',
          pointerEvents: 'none',
        }}
      />
      {isFront && isEat && (
        <svg
          width={w}
          height={h}
          viewBox="0 0 100 100"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <g stroke="#d4ff8a" strokeWidth="3.2" strokeLinecap="round" fill="none">
            <path d="M36 42 L28 38" />
            <path d="M64 42 L72 38" />
          </g>
        </svg>
      )}
    </div>
  );
}
