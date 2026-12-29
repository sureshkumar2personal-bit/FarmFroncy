import React from 'react';
import { ItemIcon } from './Icons.jsx';

// Bright pink (#ec407a) sweet cake boutique / dessert parlor stall matching the
// Farm Frenzy 2 open-front mill silhouette, with:
// - Cake icon mounted inside the blank hanging gable signboard
// - Animated 2.5D wooden mill wheel spinning behind the back-right post
// - Warm pulsing brass pastry-oven glow while baking

const WHEEL_SPOKES = [0, 45, 90, 135, 180, 225, 270, 315];

function WoodenWheelSVG({ size, spinning = false, depth = 'front' }) {
  const isBack = depth === 'back';
  const rimStroke = isBack ? '#5f3718' : '#8e5a2b';
  const outline = '#3e210c';
  const spokeColor = isBack ? '#6e421e' : '#a9713b';
  return (
    <svg
      width={size}
      height={size}
      viewBox="-30 -30 60 60"
      style={{
        display: 'block',
        overflow: 'visible',
      }}
    >
      <g
        style={{
          animation: 'millGearSpin 1.15s linear infinite',
          animationPlayState: spinning ? 'running' : 'paused',
          transformOrigin: '0px 0px',
        }}
      >
        {/* Radial spokes & paddle slats */}
        {WHEEL_SPOKES.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <rect
              x="-2.2"
              y="-24"
              width="4.4"
              height="48"
              rx="1.2"
              fill={spokeColor}
              stroke={outline}
              strokeWidth="1.2"
            />
            {/* Small waterwheel bucket paddle on outer rim */}
            <rect
              x="-3.6"
              y="-26.5"
              width="7.2"
              height="4"
              rx="1"
              fill={isBack ? '#4e2c12' : '#7c4c22'}
              stroke={outline}
              strokeWidth="1"
            />
          </g>
        ))}
        {/* Outer wooden rim */}
        <circle
          cx="0"
          cy="0"
          r="22"
          fill="none"
          stroke={outline}
          strokeWidth="8.2"
        />
        <circle
          cx="0"
          cy="0"
          r="22"
          fill="none"
          stroke={rimStroke}
          strokeWidth="5.4"
        />
        {/* Inner reinforcing ring */}
        <circle
          cx="0"
          cy="0"
          r="13"
          fill="none"
          stroke={outline}
          strokeWidth="2.4"
        />
        {/* Center hub & iron pin */}
        <circle cx="0" cy="0" r="6" fill="#6f431f" stroke={outline} strokeWidth="1.8" />
        <circle cx="0" cy="0" r="2.4" fill="#cfd8dc" stroke="#37474f" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function ConfectioneryRig({ size = 108, processing = false, canTrigger = false }) {
  const filter = canTrigger
    ? 'drop-shadow(0 0 9px rgba(118, 255, 3, 0.92)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : processing
    ? 'drop-shadow(0 0 12px rgba(236, 64, 122, 0.85)) drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))'
    : 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.32))';

  // Spins ONLY while actively producing a cake; stops in place when idle.
  const wheelSize = Math.round(size * 0.24);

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
      {/* Spinning 2.5D wooden mill wheel tucked cleanly behind the back-right post & trough */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '77%',
          top: '54%',
          width: wheelSize,
          height: wheelSize,
          zIndex: 0,
          transform: 'skewY(18deg) scaleX(0.54)',
          transformOrigin: 'center center',
          pointerEvents: 'none',
        }}
      >
        {/* Back recessed wooden rim for barrel thickness */}
        <div
          style={{
            position: 'absolute',
            left: Math.round(-size * 0.032),
            top: Math.round(-size * 0.012),
            opacity: 0.96,
          }}
        >
          <WoodenWheelSVG size={wheelSize} spinning={processing} depth="back" />
        </div>
        {/* Front sunlit wooden rim */}
        <div style={{ position: 'relative' }}>
          <WoodenWheelSVG size={wheelSize} spinning={processing} depth="front" />
        </div>
      </div>

      <img
        src="/assets/factories/confectionery.png"
        alt="Confectionery"
        width={size}
        height={size}
        draggable={false}
        style={{
          position: 'relative',
          zIndex: 1,
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block',
        }}
      />
      {/* Cake emblem mounted cleanly inside the blank hanging wooden gable signboard */}
      <div
        style={{
          position: 'absolute',
          left: '63%',
          top: '29%',
          width: '15%',
          height: '13%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'skewY(-20deg)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <ItemIcon id="cake" size={Math.round(size * 0.145)} />
      </div>
      {/* Warm pulsing glass-and-brass pastry oven glow while baking */}
      {processing && (
        <div
          style={{
            position: 'absolute',
            left: '68%',
            top: '57%',
            width: '10%',
            height: '9%',
            borderRadius: '40%',
            background:
              'radial-gradient(circle, rgba(255, 241, 118, 0.92) 0%, rgba(255, 167, 38, 0.65) 55%, rgba(236, 64, 122, 0) 100%)',
            animation: 'factoryWindowGlow 0.6s ease-in-out infinite',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
}
