import React from 'react';

// Pure-vector Front (coming down) & Back (going up) views for the orange tabby helper Cat.
// Uses standalone pure-vector Claude-crafted SVGs (/assets/animals/cat-{front,back}.svg, 0 raster)
// with crisp walk trot sway, kick swish rays, and zero gradient ID collisions.

export function CatFrontBack({
  dir = 'down',
  size = 50,
  animState = 'idle',
  walkPhase = 0,
  kickPhase = 0,
}) {
  const isFront = dir === 'down';
  const isMoving = animState === 'walk' || animState === 'run';
  const isRun = animState === 'run';
  const isKick = animState === 'kick';
  const isStun = animState === 'stun';

  const s = isMoving ? Math.sin(walkPhase) : 0;
  const c = isMoving ? Math.cos(walkPhase) : 0;
  const bobY = isKick ? -3.0 : isMoving ? -Math.abs(s) * (isRun ? 3.8 : 2.1) : 0;
  const tilt = isKick ? 8 : isMoving ? c * (isRun ? 6.5 : 4.2) : 0;
  const sx = isMoving ? 1 + (0.5 - Math.abs(s)) * (isRun ? 0.08 : 0.05) : 1;
  const sy = isMoving ? 1 - (0.5 - Math.abs(s)) * (isRun ? 0.08 : 0.05) : 1;
  const shadowScale = Math.max(0.75, 1 - Math.abs(bobY) / 22);
  const kickWave = isKick ? Math.sin(Math.min(1, kickPhase || 0.5) * Math.PI) : 0;

  const w = Math.round(size * 1.06);
  const h = w;
  const idleAnim =
    animState === 'idle' ? 'animalIdleBreathe 2.1s ease-in-out infinite' : 'none';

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
        animation: idleAnim,
        transformOrigin: 'center bottom',
      }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: Math.round(h * 0.03),
          left: '50%',
          width: Math.round(w * 0.66),
          height: Math.round(h * 0.14),
          borderRadius: '50%',
          background: 'rgba(42, 24, 10, 0.28)',
          transform: `translateX(-50%) scale(${shadowScale.toFixed(2)})`,
          pointerEvents: 'none',
        }}
      />
      <img
        src={isFront ? '/assets/animals/cat-front.svg' : '/assets/animals/cat-back.svg'}
        alt={isFront ? 'Cat front' : 'Cat back'}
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
      {isKick && kickWave > 0.1 && (
        <svg
          width={w}
          height={h}
          viewBox="0 0 100 100"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <g stroke="#ffe082" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity={kickWave.toFixed(2)}>
            <path d="M20 82 Q12 68 20 56" />
            <path d="M80 82 Q88 68 80 56" />
          </g>
        </svg>
      )}
    </div>
  );
}
