import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Indigo / royal-blue (#5c6bc0) open-front wooden Hat Studio stall matching the
// Farm Frenzy 2 isometric mill silhouette, with the Feathered Hat icon mounted
// inside the hanging gable signboard and a spinning flywheel highlight while processing.

export function HatStudioRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(92, 107, 192, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.32))';

  return (
    <div style={{ position: 'relative', width: size, height: size, pointerEvents: 'none', filter }}>
      <img
        src="/assets/factories/hat-studio.png"
        alt="Hat Studio"
        width={size}
        height={size}
        draggable={false}
        style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
      />
      <div
        style={{
          position: 'absolute',
          left: '61.5%',
          top: '39.5%',
          width: '17%',
          height: '12%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-24deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="featheredHat" size={Math.round(size * 0.145)} />
      </div>
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '86%',
            top: '54%',
            width: '10.5%',
            height: '12%',
            borderRadius: '50%',
            border: '2px dashed rgba(197, 202, 233, 0.95)',
            animation: 'millGearSpin 0.85s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
