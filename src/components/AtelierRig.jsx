import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Magenta-pink (#ec407a) open-front wooden Atelier boutique stall matching the
// Farm Frenzy 2 isometric mill silhouette, with the Costume icon mounted inside
// the hanging gable signboard and a spinning sewing drive-wheel highlight while processing.

export function AtelierRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(100, 116, 139, 0.9)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.32))';

  return (
    <div style={{ position: 'relative', width: size, height: size, pointerEvents: 'none', filter }}>
      <img
        src="/assets/factories/atelier.png"
        alt="Atelier"
        width={size}
        height={size}
        draggable={false}
        style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
      />
      <div
        style={{
          position: 'absolute',
          left: '64.5%',
          top: '41%',
          width: '16.5%',
          height: '12%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-24deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="costume" size={Math.round(size * 0.125)} />
      </div>
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '83.5%',
            top: '61%',
            width: '13%',
            height: '14%',
            borderRadius: '50%',
            border: '2px dashed rgba(255, 224, 130, 0.95)',
            animation: 'millGearSpin 0.85s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
