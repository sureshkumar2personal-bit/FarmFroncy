import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Smoky wood-brown (#8d6e63) rustic timber BBQ / smoking cabin stall matching
// the Farm Frenzy 2 open-front mill silhouette, with the Smoked Bacon icon mounted
// inside the gable signboard and a warm pulsing firebox glow while smoking.

export function SmokehouseRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(255, 138, 60, 0.82)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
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
        src="/assets/factories/smokehouse.png"
        alt="Smokehouse"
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
      {/* Smoked Bacon emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '61%',
          top: '40.5%',
          width: '15.5%',
          height: '12%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-22deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="smokedBacon" size={Math.round(size * 0.145)} />
      </div>
      {/* Warm pulsing stone firebox fire glow while smoking */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '33.5%',
            top: '57.5%',
            width: '10.5%',
            height: '9.5%',
            borderRadius: '50% 50% 35% 35%',
            background:
              'radial-gradient(circle, rgba(255, 241, 118, 0.92) 0%, rgba(255, 138, 0, 0.65) 58%, rgba(141, 110, 99, 0) 100%)',
            animation: 'factoryWindowGlow 0.62s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
