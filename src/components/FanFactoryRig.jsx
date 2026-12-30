import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Teal (#26a69a) open-front wooden Fan Factory stall matching the Farm Frenzy 2
// isometric mill silhouette, with the Fan icon mounted inside the hanging gable
// signboard and a spinning crank-wheel highlight only while processing.

export function FanFactoryRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(38, 166, 154, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.32))';

  return (
    <div style={{ position: 'relative', width: size, height: size, pointerEvents: 'none', filter }}>
      <img
        src="/assets/factories/fan-factory.png"
        alt="Fan Factory"
        width={size}
        height={size}
        draggable={false}
        style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
      />
      <div
        style={{
          position: 'absolute',
          left: '66.5%',
          top: '38.5%',
          width: '14%',
          height: '10.5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-24deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="fan" size={Math.round(size * 0.13)} />
      </div>
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '84.5%',
            top: '57.5%',
            width: '11%',
            height: '12%',
            borderRadius: '50%',
            border: '2px dashed rgba(178, 235, 242, 0.95)',
            animation: 'millGearSpin 0.85s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
