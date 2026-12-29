import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Cozy warm-orange (#e67e22) brick-oven Bakery stall matching the Farm Frenzy 2
// open-front mill silhouette, with the Cupcake icon mounted on the hanging signboard
// and a warm pulsing oven glow while baking.

export function BakeryRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(230, 126, 34, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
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
        src="/assets/factories/bakery.png"
        alt="Bakery"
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
      {/* Cupcake emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '61%',
          top: '36.5%',
          width: '18%',
          height: '16%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-20deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="cupcake" size={Math.round(size * 0.16)} />
      </div>
      {/* Warm pulsing brick-oven fire glow while baking */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '58%',
            top: '56%',
            width: '12%',
            height: '11%',
            borderRadius: '50% 50% 35% 35%',
            background:
              'radial-gradient(circle, rgba(255, 241, 118, 0.92) 0%, rgba(255, 145, 0, 0.65) 55%, rgba(230, 126, 34, 0) 100%)',
            animation: 'factoryWindowGlow 0.6s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
