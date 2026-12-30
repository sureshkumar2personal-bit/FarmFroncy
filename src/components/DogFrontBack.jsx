import React from 'react';

// Pure-vector Front (coming down) & Back (going up) views for the warm brown Guard Dog.
// Uses standalone pure-vector Claude-crafted SVGs (/assets/animals/dog-{front,back}.svg, 0 raster)
// with energetic trot sway, golden bark sound-wave rings, and zero gradient ID collisions.

export function DogFrontBack({
  dir = 'down',
  size = 54,
  animState = 'idle',
  walkPhase = 0,
  barkPhase = 0,
}) {
  const isFront = dir === 'down';
  const isMoving = animState === 'walk' || animState === 'run';
  const isRun = animState === 'run';
  const isBark = animState === 'bark';
  const isStun = animState === 'stun';

  const bp = isBark ? (barkPhase > 0 ? Math.min(1, barkPhase) : 0.48) : 0;
  const barkOpen = isBark ? Math.sin(Math.pow(bp, 0.72) * Math.PI) : 0;

  const s = isMoving ? Math.sin(walkPhase) : 0;
  const c = isMoving ? Math.cos(walkPhase) : 0;
  const bobY = isBark ? -2.8 * barkOpen : isMoving ? -Math.abs(s) * (isRun ? 3.8 : 2.1) : 0;
  const tilt = isBark ? 0 : isMoving ? c * (isRun ? 6.5 : 4.2) : 0;
  const sx = isBark ? 1 + 0.06 * barkOpen : isMoving ? 1 + (0.5 - Math.abs(s)) * (isRun ? 0.08 : 0.05) : 1;
  const sy = isBark ? 1 + 0.04 * barkOpen : isMoving ? 1 - (0.5 - Math.abs(s)) * (isRun ? 0.08 : 0.05) : 1;
  const shadowScale = Math.max(0.75, 1 - Math.abs(bobY) / 22);

  const w = Math.round(size * 1.08);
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
          width: Math.round(w * 0.68),
          height: Math.round(h * 0.14),
          borderRadius: '50%',
          background: 'rgba(42, 24, 10, 0.28)',
          transform: `translateX(-50%) scale(${shadowScale.toFixed(2)})`,
          pointerEvents: 'none',
        }}
      />
      <img
        src={isFront ? '/assets/animals/dog-front.svg' : '/assets/animals/dog-back.svg'}
        alt={isFront ? 'Dog front' : 'Dog back'}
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
      {isBark && barkOpen > 0.1 && (
        <svg
          width={w}
          height={h}
          viewBox="0 0 100 100"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <g fill="none" stroke="#ffe082" strokeWidth="3.2" strokeLinecap="round" opacity={barkOpen.toFixed(2)}>
            <path d="M16 42 Q8 50 16 58" />
            <path d="M84 42 Q92 50 84 58" />
            <path d="M11 35 Q1 50 11 65" opacity="0.7" />
            <path d="M89 35 Q99 50 89 65" opacity="0.7" />
          </g>
        </svg>
      )}
    </div>
  );
}
