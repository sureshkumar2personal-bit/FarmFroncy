import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Classic Farm Frenzy 2-style purple-roof open-front Egg Powder Mill stall
// with the Egg Powder icon mounted inside the hanging roof sign frame.

export function PowderPlantRig({ size = 104, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 11px rgba(216, 112, 255, 0.8)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.3))';

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        pointerEvents: 'none',
        filter,
      }}
    >
      <img
        src="/assets/factories/powder-plant.png"
        alt="Powder Plant"
        width={size}
        height={size}
        draggable={false}
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block',
        }}
      />
      {/* Egg Powder emblem mounted neatly inside the blank hanging wooden roof sign */}
      <div
        style={{
          position: 'absolute',
          left: '26%',
          top: '27%',
          width: '20%',
          height: '20%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'rotate(26deg) skewX(-8deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="eggPowder" size={Math.round(size * 0.17)} />
      </div>
      {/* Spinning gear shimmer right over the hand-crank grinder when running */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '23%',
            top: '55.5%',
            width: '10%',
            height: '10%',
            borderRadius: '50%',
            border: '2px dashed rgba(255, 238, 130, 0.95)',
            animation: 'millGearSpin 0.9s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
