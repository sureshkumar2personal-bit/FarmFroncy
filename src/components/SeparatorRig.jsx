import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Sky-blue (#42a5f5) clean dairy creamery / butter churn house stall matching the
// Farm Frenzy 2 open-front mill silhouette, with the Butter icon mounted inside the
// blank hanging gable signboard and a spinning separator crank highlight while running.

export function SeparatorRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(66, 165, 245, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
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
        src="/assets/factories/separator.png"
        alt="Separator"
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
      {/* Butter emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '60.5%',
          top: '34.5%',
          width: '15.5%',
          height: '12.5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-22deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="butter" size={Math.round(size * 0.145)} />
      </div>
      {/* Spinning highlight right over the cream separator hand-crank wheel while running */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '26%',
            top: '57%',
            width: '8.5%',
            height: '8.5%',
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
