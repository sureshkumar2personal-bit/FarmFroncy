import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Purple/violet (#ab47bc) boxed food packaging stall matching the Farm Frenzy 2
// open-front mill silhouette, with the Packed Meat icon mounted inside the blank
// hanging gable signboard and a spinning press-crank highlight while packing.

export function PackingPlantRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(171, 71, 188, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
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
        src="/assets/factories/packing-plant.png"
        alt="Packing Plant"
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
      {/* Packed Meat emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '60%',
          top: '39.5%',
          width: '15.5%',
          height: '12%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-22deg)',
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id="packedMeat" size={Math.round(size * 0.145)} />
      </div>
      {/* Spinning highlight right over the wooden conveyor roller press crank while packing */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '18%',
            top: '62%',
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
