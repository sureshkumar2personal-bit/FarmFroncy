import React from 'react';

// Pure-vector Front (coming down) & Back (going up) views for the realistic pink farm Pig.
// Uses standalone pure-vector SVGs (/assets/animals/pig-{front,back}.svg, 0 raster)
// with playful waddle trot, front munching ticks, and grounded contact shadow.

export function PigFrontBack({
  dir = 'down',
  size = 66,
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
  const bobY = isEat ? 2.4 : isMoving ? -Math.abs(s) * (isRun ? 3.4 : 2.0) : 0;
  const tilt = isEat ? 0 : isMoving ? c * (isRun ? 5.8 : 3.6) : 0;
  const sx = isEat ? 1.04 : isMoving ? 1 + (0.5 - Math.abs(s)) * (isRun ? 0.07 : 0.04) : 1;
  const sy = isEat ? 0.94 : isMoving ? 1 - (0.5 - Math.abs(s)) * (isRun ? 0.07 : 0.04) : 1;
  const shadowScale = Math.max(0.76, 1 - Math.abs(bobY) / 22);

  const w = Math.round(size * 0.98);
  const h = w;
  const idleAnim =
    animState === 'idle' && !producePop ? 'animalIdleBreathe 2.3s ease-in-out infinite' : 'none';

  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: isStun ? 'saturate(0.45) brightness(0.92)' : 'none',
        animation: producePop ? 'animalProducePop 0.42s ease-out' : idleAnim,
        transformOrigin: 'center bottom',
      }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: Math.round(h * 0.03),
          left: '50%',
          width: Math.round(w * 0.68),
          height: Math.round(h * 0.14),
          borderRadius: '50%',
          background: 'rgba(42, 24, 10, 0.28)',
          transform: `translateX(-50%) scale(${shadowScale.toFixed(2)})`,
          pointerEvents: 'none',
        }}
      />
      <img
        src={isFront ? '/assets/animals/pig-front.svg' : '/assets/animals/pig-back.svg'}
        alt={isFront ? 'Pig front' : 'Pig back'}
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
          <g stroke="#d9ff7c" strokeWidth="3.2" strokeLinecap="round" fill="none">
            <path d="M30 58 L22 54" />
            <path d="M70 58 L78 54" />
          </g>
        </svg>
      )}
    </div>
  );
}
