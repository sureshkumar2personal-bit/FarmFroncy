import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Butcher-red (#ef5350) clean deli / butcher workshop stall matching the
// Farm Frenzy 2 open-front mill silhouette, with the Bacon icon mounted inside
// the blank hanging gable signboard and a spinning grinder highlight while running.

export function MeatCutterRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(239, 83, 80, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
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
        src="/assets/factories/meat-cutter.png"
        alt="Meat Cutter"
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
      {/* Bacon emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '59%',
          top: '34.5%',
          width: '17%',
          height: '13.5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-22deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="bacon" size={Math.round(size * 0.16)} />
      </div>
      {/* Spinning highlight right over the hand-crank meat grinder while running */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '74%',
            top: '50%',
            width: '9%',
            height: '9%',
            borderRadius: '50%',
            border: '2px dashed rgba(255, 238, 130, 0.92)',
            animation: 'millGearSpin 0.85s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
