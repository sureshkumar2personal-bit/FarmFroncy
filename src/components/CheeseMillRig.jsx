import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Cheddar yellow/gold (#fbc02d) artisan cheese house stall matching the
// Farm Frenzy 2 open-front mill silhouette, with the Cheese icon mounted inside
// the blank hanging gable signboard and a spinning press-screw highlight while running.

export function CheeseMillRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(251, 192, 45, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.32))';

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
        src="/assets/factories/cheese-mill.png"
        alt="Cheese Mill"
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
      {/* Cheese emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '61.5%',
          top: '36.5%',
          width: '14.5%',
          height: '11.5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-22deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="cheese" size={Math.round(size * 0.135)} />
      </div>
      {/* Spinning highlight right over the wooden cheese-press screw wheel while running */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '33.5%',
            top: '56%',
            width: '9%',
            height: '7%',
            borderRadius: '50%',
            border: '2px dashed rgba(255, 245, 157, 0.95)',
            animation: 'millGearSpin 0.85s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
