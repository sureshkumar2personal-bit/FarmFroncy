import React from 'react';

// Charming, original custom SVG artwork for all animals, bears, products, and props.

export function ItemIcon({ id, size = 28 }) {
  switch (id) {
    case 'egg':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <ellipse cx="20" cy="22" rx="11" ry="14" fill="#fff8e7" stroke="#8d6e4c" strokeWidth="2.5" />
          <ellipse cx="16" cy="17" rx="3.5" ry="5" fill="#fff" opacity="0.9" transform="rotate(-18 16 17)" />
          <ellipse cx="22" cy="28" rx="6" ry="3.5" fill="#f0dfc0" opacity="0.55" />
        </svg>
      );
    case 'eggPowder':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M9 14h22l-3 20H12z" fill="#f8d264" stroke="#7d5318" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="8" y="10" width="24" height="6" rx="2" fill="#e67e22" stroke="#7d3b0b" strokeWidth="2" />
          <circle cx="20" cy="24" r="5" fill="#fff7d6" stroke="#b9831a" strokeWidth="1.5" />
        </svg>
      );
    case 'cupcake':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M11 21h18l-2.5 13h-13z" fill="#e8b67b" stroke="#6d431b" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M9 21c0-7 5-10 11-10s11 3 11 10z" fill="#ff94b8" stroke="#8c2d50" strokeWidth="2.2" />
          <circle cx="20" cy="9" r="4" fill="#e53935" stroke="#7a1614" strokeWidth="1.8" />
          <circle cx="15" cy="16" r="1.5" fill="#fff" />
          <circle cx="24" cy="17" r="1.5" fill="#ffe066" />
        </svg>
      );
    case 'cake':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <rect x="6" y="18" width="28" height="15" rx="4" fill="#fff0d4" stroke="#7b4a24" strokeWidth="2.4" />
          <rect x="6" y="23" width="28" height="4" fill="#f06292" />
          <path d="M6 20c0-5 5-7 14-7s14 2 14 7c-2 2-5-1-7 1s-4-2-7 1-5-2-7 1-5-1-7-3z" fill="#f48fb1" stroke="#8e2c52" strokeWidth="2" />
          <circle cx="14" cy="11" r="2.8" fill="#e53935" stroke="#7a1614" strokeWidth="1.5" />
          <circle cx="20" cy="9" r="3" fill="#e53935" stroke="#7a1614" strokeWidth="1.5" />
          <circle cx="26" cy="11" r="2.8" fill="#e53935" stroke="#7a1614" strokeWidth="1.5" />
        </svg>
      );
    case 'meat':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M8 22c0-9 7-14 16-14 6 0 10 4 10 10 0 9-8 14-16 14-6 0-10-4-10-10z" fill="#e5534b" stroke="#6e1e18" strokeWidth="2.4" />
          <ellipse cx="22" cy="18" rx="6" ry="4.5" fill="#ffb8b0" />
          <circle cx="22" cy="18" r="2.4" fill="#fff8ee" stroke="#c89e82" strokeWidth="1.2" />
        </svg>
      );
    case 'bacon':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M6 15c7-5 12 4 19-1s9 2 9 2v10s-4-5-9-1-12-5-19 0z" fill="#d9483b" stroke="#6e1d16" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M7 19c7-4 12 4 18-1s8 1 8 1" fill="none" stroke="#ffd8c2" strokeWidth="2.4" />
          <path d="M7 23c7-4 12 4 18-1s8 1 8 1" fill="none" stroke="#ffb399" strokeWidth="2" />
        </svg>
      );
    case 'smokedBacon':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <rect x="6" y="12" width="28" height="17" rx="5" fill="#8d4925" stroke="#47210e" strokeWidth="2.4" />
          <path d="M9 17h22M9 22h22" stroke="#e5a97c" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="13" cy="16" r="1.4" fill="#ffe066" />
          <circle cx="26" cy="24" r="1.4" fill="#4caf50" />
          <circle cx="21" cy="18" r="1.2" fill="#ff7043" />
        </svg>
      );
    case 'packedMeat':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <rect x="6" y="10" width="28" height="22" rx="4" fill="#ba68c8" stroke="#4a148c" strokeWidth="2.4" />
          <rect x="10" y="14" width="20" height="14" rx="2" fill="#ffecb3" stroke="#8d6e63" strokeWidth="1.5" />
          <ellipse cx="20" cy="21" rx="7" ry="4" fill="#d9483b" />
          <path d="M6 16h28" stroke="#fff" strokeWidth="1.5" opacity="0.5" />
        </svg>
      );
    case 'milk':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M15 8h10l1 6 4 6v13a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V20l4-6z" fill="#ffffff" stroke="#5b7c99" strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="14" y="6" width="12" height="4" rx="1.5" fill="#42a5f5" stroke="#1e5f9c" strokeWidth="1.8" />
          <rect x="11" y="21" width="18" height="8" fill="#bbdefb" />
        </svg>
      );
    case 'butter':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <ellipse cx="20" cy="28" rx="15" ry="6" fill="#eceff1" stroke="#607d8b" strokeWidth="2" />
          <path d="M10 18l10-5 10 5v8l-10 4-10-4z" fill="#ffe066" stroke="#a67c00" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M10 18l10 4 10-4" fill="none" stroke="#fff6b8" strokeWidth="1.8" />
        </svg>
      );
    case 'cheese':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M6 25l19-14 9 7v12H6z" fill="#ffd54f" stroke="#9e6d00" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="18" cy="24" r="2.8" fill="#e6a700" />
          <circle cx="27" cy="23" r="2.1" fill="#e6a700" />
          <circle cx="23" cy="17" r="1.6" fill="#e6a700" />
        </svg>
      );
    case 'feather':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M10 33C11 19 20 8 32 7c-1 12-9 21-22 26z" fill="#80deea" stroke="#006064" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M9 35L28 11" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <path d="M17 20l5 1M21 15l5 1" stroke="#00838f" strokeWidth="1.6" />
        </svg>
      );
    case 'fan':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M20 31L6 16a18 18 0 0 1 28 0z" fill="#26c6da" stroke="#00575f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 31L12 13M20 31V11M20 31l8-18" stroke="#fff" strokeWidth="1.4" opacity="0.85" />
          <circle cx="20" cy="31" r="3" fill="#ffca28" stroke="#7d4a07" strokeWidth="1.5" />
        </svg>
      );
    case 'featheredHat':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <ellipse cx="20" cy="28" rx="15" ry="5" fill="#5c6bc0" stroke="#283593" strokeWidth="2.2" />
          <path d="M11 27c0-9 4-13 9-13s9 4 9 13z" fill="#7986cb" stroke="#283593" strokeWidth="2.2" />
          <rect x="11" y="23" width="18" height="3.5" fill="#ffd54f" />
          <path d="M24 18c4-9 11-11 12-7s-5 8-12 7z" fill="#ff80ab" stroke="#880e4f" strokeWidth="1.6" />
        </svg>
      );
    case 'costume':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M12 10l8 5 8-5 5 6-5 6 3 12H9l3-12-5-6z" fill="#ec407a" stroke="#780e3b" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="20" cy="20" r="3.5" fill="#ffd54f" stroke="#7d4a07" strokeWidth="1.5" />
          <path d="M11 28h18" stroke="#80deea" strokeWidth="3" />
          <path d="M13 12l7 4 7-4" fill="none" stroke="#ffe082" strokeWidth="2" />
        </svg>
      );
    case 'flour':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <path d="M11 12h18l3 21H8z" fill="#fff8e1" stroke="#8d6e63" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M13 12l-2-5h18l-2 5" fill="#f5e6c8" stroke="#8d6e63" strokeWidth="2" />
          <circle cx="20" cy="23" r="5" fill="#f9a825" opacity="0.35" />
        </svg>
      );
    case 'spices':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <rect x="12" y="13" width="16" height="20" rx="4" fill="#ff7043" stroke="#7a2511" strokeWidth="2.2" />
          <rect x="14" y="8" width="12" height="5" rx="2" fill="#90a4ae" stroke="#37474f" strokeWidth="1.8" />
          <circle cx="20" cy="23" r="4" fill="#fff3e0" />
        </svg>
      );
    case 'packageBox':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <rect x="7" y="11" width="26" height="22" rx="3" fill="#d7a86e" stroke="#6d431b" strokeWidth="2.2" />
          <path d="M7 18h26M20 11v22" stroke="#ffe082" strokeWidth="3.5" />
          <rect x="17" y="15" width="6" height="6" fill="#ff7043" />
        </svg>
      );
    case 'hat':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <ellipse cx="20" cy="27" rx="15" ry="5" fill="#ffe0b2" stroke="#8d5524" strokeWidth="2.2" />
          <path d="M11 26c0-8 4-12 9-12s9 4 9 12z" fill="#ffcc80" stroke="#8d5524" strokeWidth="2.2" />
          <rect x="11" y="22" width="18" height="3" fill="#a1887f" />
        </svg>
      );
    case 'cloth':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <rect x="8" y="12" width="24" height="17" rx="5" fill="#4fc3f7" stroke="#0277bd" strokeWidth="2.2" />
          <ellipse cx="11" cy="20.5" rx="3" ry="8" fill="#81d4fa" stroke="#0277bd" strokeWidth="1.8" />
          <path d="M15 16h13M15 24h13" stroke="#e1f5fe" strokeWidth="2" />
        </svg>
      );
    case 'panda':
    case 'grizzly':
    case 'blackBear':
    case 'whiteBear':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <BearSprite type={id} inIcon />
          {/* Cage bars */}
          <rect x="5" y="7" width="30" height="28" rx="3" fill="none" stroke="#455a64" strokeWidth="2.8" />
          <path d="M12 7v28M20 7v28M28 7v28" stroke="#607d8b" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="12" fill="#ffe066" stroke="#7d4a07" strokeWidth="2" />
        </svg>
      );
  }
}

export function AnimalSprite({ type, size = 48, hungry = false }) {
  const s = size;
  if (type === 'chicken') {
    return (
      <svg width={s} height={s} viewBox="0 0 56 56">
        <ellipse cx="28" cy="46" rx="14" ry="5" fill="rgba(0,0,0,0.18)" />
        {/* Legs */}
        <path d="M23 40v6M33 40v6" stroke="#e68a00" strokeWidth="3" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="28" cy="31" rx="16" ry="13" fill="#fffdf5" stroke="#6b4a26" strokeWidth="2.6" />
        {/* Wing */}
        <path d="M17 30c3 8 12 8 15 2" fill="#f3e2c2" stroke="#9e7a48" strokeWidth="2" strokeLinecap="round" />
        {/* Comb */}
        <path d="M26 15c0-4 3-5 5-2 2-3 5-2 5 2" fill="#e53935" stroke="#7a1614" strokeWidth="1.8" />
        {/* Beak */}
        <path d="M40 26l8 3-8 4z" fill="#ffb300" stroke="#8a5600" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Eye */}
        <circle cx="36" cy="25" r="2.6" fill={hungry ? '#b71c1c' : '#261a10'} />
        <circle cx="36.8" cy="24.2" r="0.9" fill="#fff" />
      </svg>
    );
  }
  if (type === 'pig') {
    return (
      <svg width={s} height={s} viewBox="0 0 60 60">
        <ellipse cx="30" cy="49" rx="18" ry="6" fill="rgba(0,0,0,0.2)" />
        {/* Legs */}
        <rect x="18" y="40" width="6" height="8" rx="2" fill="#f48fb1" stroke="#7d3b52" strokeWidth="2" />
        <rect x="36" y="40" width="6" height="8" rx="2" fill="#f48fb1" stroke="#7d3b52" strokeWidth="2" />
        {/* Body */}
        <ellipse cx="30" cy="31" rx="20" ry="15" fill="#ffb6c9" stroke="#7d3b52" strokeWidth="2.8" />
        {/* Ears */}
        <path d="M18 18l-5-8 9 3zM36 16l6-7 2 9z" fill="#f48fb1" stroke="#7d3b52" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Snout */}
        <ellipse cx="47" cy="32" rx="7" ry="5.5" fill="#ff8fb1" stroke="#7d3b52" strokeWidth="2.2" />
        <circle cx="45" cy="32" r="1.4" fill="#6b283f" />
        <circle cx="49" cy="32" r="1.4" fill="#6b283f" />
        {/* Eye */}
        <circle cx="38" cy="25" r="2.8" fill={hungry ? '#b71c1c' : '#261a10'} />
        <circle cx="39" cy="24" r="1" fill="#fff" />
      </svg>
    );
  }
  if (type === 'cow') {
    return (
      <svg width={s} height={s} viewBox="0 0 66 66">
        <ellipse cx="33" cy="55" rx="21" ry="6.5" fill="rgba(0,0,0,0.22)" />
        <rect x="18" y="43" width="6" height="10" rx="2" fill="#fff" stroke="#3e2723" strokeWidth="2.2" />
        <rect x="40" y="43" width="6" height="10" rx="2" fill="#fff" stroke="#3e2723" strokeWidth="2.2" />
        {/* Body */}
        <ellipse cx="32" cy="34" rx="22" ry="16" fill="#fffdf8" stroke="#3e2723" strokeWidth="2.8" />
        {/* Spots */}
        <ellipse cx="22" cy="30" rx="7" ry="5" fill="#3b2f2f" />
        <ellipse cx="35" cy="38" rx="6" ry="4" fill="#3b2f2f" />
        {/* Head */}
        <circle cx="50" cy="25" r="11" fill="#fffdf8" stroke="#3e2723" strokeWidth="2.5" />
        {/* Horns */}
        <path d="M44 16l-3-6 6 2M54 15l4-5-2 7" fill="#ffe082" stroke="#6d4c41" strokeWidth="1.8" />
        {/* Muzzle */}
        <ellipse cx="53" cy="31" rx="7" ry="5" fill="#f8bbd0" stroke="#7d3b52" strokeWidth="2" />
        <circle cx="51" cy="31" r="1.2" fill="#5d2d3d" />
        <circle cx="55" cy="31" r="1.2" fill="#5d2d3d" />
        <circle cx="48" cy="22" r="2.4" fill={hungry ? '#b71c1c' : '#211812'} />
        <circle cx="48.8" cy="21.2" r="0.9" fill="#fff" />
      </svg>
    );
  }
  if (type === 'ostrich') {
    return (
      <svg width={s} height={s} viewBox="0 0 64 64">
        <ellipse cx="32" cy="56" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
        {/* Long legs */}
        <path d="M27 40l-2 15M35 40l2 15" stroke="#d8a27a" strokeWidth="3.2" strokeLinecap="round" />
        {/* Fluffy body */}
        <ellipse cx="29" cy="34" rx="16" ry="12" fill="#37474f" stroke="#1c2529" strokeWidth="2.6" />
        {/* Plume tail */}
        <circle cx="14" cy="31" r="7" fill="#e0f7fa" stroke="#546e7a" strokeWidth="2" />
        {/* Neck */}
        <path d="M39 28c2-9 2-14 4-17" fill="none" stroke="#f5cfa6" strokeWidth="6.5" strokeLinecap="round" />
        {/* Head */}
        <circle cx="44" cy="11" r="6.5" fill="#f5cfa6" stroke="#6d4c41" strokeWidth="2" />
        {/* Beak */}
        <path d="M50 10l9 2-9 3z" fill="#ffb300" stroke="#7d4a07" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="45" cy="10" r="2" fill={hungry ? '#b71c1c' : '#1f1610'} />
      </svg>
    );
  }
  if (type === 'cat') {
    return (
      <svg width={s} height={s} viewBox="0 0 50 50">
        <ellipse cx="25" cy="42" rx="13" ry="4.5" fill="rgba(0,0,0,0.18)" />
        {/* Tail */}
        <path d="M12 31c-6-2-6-11-1-12" fill="none" stroke="#ff9800" strokeWidth="4.5" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="24" cy="33" rx="12" ry="9" fill="#ffb74d" stroke="#7d4a07" strokeWidth="2.3" />
        {/* Head */}
        <circle cx="32" cy="21" r="9" fill="#ffb74d" stroke="#7d4a07" strokeWidth="2.3" />
        <path d="M25 14l-1-7 6 4zM35 13l4-6 1 8z" fill="#ff9800" stroke="#7d4a07" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="30" cy="20" r="1.8" fill="#211812" />
        <circle cx="36" cy="20" r="1.8" fill="#211812" />
        <circle cx="33" cy="23.5" r="1.6" fill="#f06292" />
      </svg>
    );
  }
  // Dog
  return (
    <svg width={s} height={s} viewBox="0 0 54 54">
      <ellipse cx="27" cy="45" rx="15" ry="5" fill="rgba(0,0,0,0.2)" />
      {/* Tail */}
      <path d="M12 30l-5-8" stroke="#8d6e63" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="26" cy="34" rx="14" ry="10" fill="#a1887f" stroke="#4e342e" strokeWidth="2.4" />
      {/* Collar */}
      <path d="M31 27l7 6" stroke="#e53935" strokeWidth="4" strokeLinecap="round" />
      {/* Head */}
      <circle cx="37" cy="21" r="9.5" fill="#bcaaa4" stroke="#4e342e" strokeWidth="2.4" />
      <ellipse cx="30" cy="22" rx="4" ry="7" fill="#5d4037" />
      <circle cx="46" cy="22" r="2.6" fill="#211812" />
      <circle cx="39" cy="19" r="2" fill="#211812" />
    </svg>
  );
}

export function BearSprite({ type, size = 56, inIcon = false }) {
  const palette = {
    panda: { body: '#f5f5f5', accent: '#23272e', snout: '#dcdcdc', stroke: '#1b1f24' },
    grizzly: { body: '#8d5524', accent: '#5a3312', snout: '#c68a53', stroke: '#3c1f09' },
    blackBear: { body: '#2c2f38', accent: '#181a20', snout: '#5c534a', stroke: '#0f1014' },
    whiteBear: { body: '#eef5fb', accent: '#cfdbe6', snout: '#dbe7f2', stroke: '#546e7a' },
  }[type] || { body: '#8d5524', accent: '#5a3312', snout: '#c68a53', stroke: '#3c1f09' };

  const content = (
    <>
      {!inIcon && <ellipse cx="30" cy="51" rx="19" ry="6" fill="rgba(0,0,0,0.28)" />}
      {/* Ears */}
      <circle cx="19" cy="14" r="6" fill={palette.accent} stroke={palette.stroke} strokeWidth="2.2" />
      <circle cx="41" cy="14" r="6" fill={palette.accent} stroke={palette.stroke} strokeWidth="2.2" />
      {/* Body */}
      <ellipse cx="30" cy="36" rx="18" ry="15" fill={palette.body} stroke={palette.stroke} strokeWidth="2.8" />
      {type === 'panda' && (
        <path d="M13 30c5 4 29 4 34 0l-2 10H15z" fill={palette.accent} />
      )}
      {/* Head */}
      <circle cx="30" cy="22" r="13" fill={palette.body} stroke={palette.stroke} strokeWidth="2.6" />
      {/* Eye patches for panda */}
      {type === 'panda' && (
        <>
          <ellipse cx="24" cy="21" rx="4" ry="3.2" fill={palette.accent} />
          <ellipse cx="36" cy="21" rx="4" ry="3.2" fill={palette.accent} />
        </>
      )}
      {/* Snout */}
      <ellipse cx="30" cy="26" rx="6" ry="4.5" fill={palette.snout} />
      <circle cx="30" cy="24.5" r="2.2" fill="#1c1917" />
      {/* Fierce eyes */}
      <circle cx="24.5" cy="20.5" r="1.9" fill={type === 'panda' ? '#fff' : '#1c1917'} />
      <circle cx="35.5" cy="20.5" r="1.9" fill={type === 'panda' ? '#fff' : '#1c1917'} />
      <path d="M21 17l5 2M39 17l-5 2" stroke={type === 'panda' ? '#fff' : palette.stroke} strokeWidth="1.8" strokeLinecap="round" />
    </>
  );

  if (inIcon) {
    return <g transform="translate(0, 3) scale(0.66)">{content}</g>;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 60 60">
      {content}
    </svg>
  );
}

export function TruckSprite({ size = 70 }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 90 58">
      <rect x="6" y="14" width="48" height="28" rx="4" fill="#d32f2f" stroke="#5d1414" strokeWidth="3" />
      <rect x="10" y="18" width="40" height="12" rx="2" fill="#ffca28" opacity="0.9" />
      <path d="M54 20h18l11 12v10H54z" fill="#ef5350" stroke="#5d1414" strokeWidth="3" strokeLinejoin="round" />
      <path d="M59 24h10l7 8H59z" fill="#b3e5fc" stroke="#2c5364" strokeWidth="2" />
      <circle cx="22" cy="44" r="9" fill="#37474f" stroke="#1c2529" strokeWidth="3" />
      <circle cx="22" cy="44" r="4" fill="#cfd8dc" />
      <circle cx="68" cy="44" r="9" fill="#37474f" stroke="#1c2529" strokeWidth="3" />
      <circle cx="68" cy="44" r="4" fill="#cfd8dc" />
    </svg>
  );
}

export function PlaneSprite({ size = 72 }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 96 60">
      <path d="M8 28h56c12 0 22 4 22 7s-10 7-22 7H20L8 34z" fill="#42a5f5" stroke="#0d47a1" strokeWidth="3" strokeLinejoin="round" />
      <path d="M12 28l-6-14h10l10 14z" fill="#ef5350" stroke="#7a1614" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M36 28l-10-16h14l14 16z" fill="#ffd54f" stroke="#8a5a00" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40 38l-6 14h14l10-14z" fill="#ffca28" stroke="#8a5a00" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="66" cy="34" r="3" fill="#e1f5fe" />
      <circle cx="56" cy="34" r="3" fill="#e1f5fe" />
      <path d="M88 24v22" stroke="#263238" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function WellSprite({ size = 66 }) {
  return (
    <svg width={size} height={size * 0.92} viewBox="0 0 76 70">
      <ellipse cx="38" cy="59" rx="28" ry="8" fill="rgba(0,0,0,0.22)" />
      {/* Roof */}
      <path d="M8 28L38 6l30 22z" fill="#c0392b" stroke="#5d1a13" strokeWidth="3" strokeLinejoin="round" />
      <path d="M18 28v20M58 28v20" stroke="#6d431b" strokeWidth="5.5" />
      {/* Water crossbeam */}
      <path d="M16 32h44" stroke="#8d5524" strokeWidth="3.5" />
      {/* Stone base */}
      <rect x="14" y="42" width="48" height="19" rx="6" fill="#90a4ae" stroke="#37474f" strokeWidth="2.8" />
      <ellipse cx="38" cy="43" rx="21" ry="5.5" fill="#29b6f6" stroke="#01579b" strokeWidth="2.2" />
    </svg>
  );
}

export function WarehouseSprite({ size = 80 }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 96 70">
      <ellipse cx="48" cy="61" rx="40" ry="7" fill="rgba(0,0,0,0.22)" />
      <rect x="12" y="28" width="72" height="34" rx="4" fill="#c84b31" stroke="#591c10" strokeWidth="3" />
      <path d="M4 30L48 6l44 24z" fill="#7c4a21" stroke="#3f210d" strokeWidth="3" strokeLinejoin="round" />
      <rect x="33" y="38" width="30" height="24" rx="2" fill="#ffe0b2" stroke="#5d3a1a" strokeWidth="2.5" />
      <path d="M33 38l30 24M63 38L33 62" stroke="#8d5524" strokeWidth="2" />
      <rect x="40" y="18" width="16" height="11" rx="2" fill="#fff59d" stroke="#5d3a1a" strokeWidth="2" />
    </svg>
  );
}

export function StarIcon({ size = 18, filled = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z"
        fill={filled ? '#ffd54f' : '#7a6348'}
        stroke={filled ? '#8f5d00' : '#4a3a26'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MedalBadge({ medal, size = 24 }) {
  const colors = {
    gold: { outer: '#ffd54f', inner: '#f59e0b', stroke: '#78350f', label: 'G' },
    silver: { outer: '#e2e8f0', inner: '#94a3b8', stroke: '#334155', label: 'S' },
    bronze: { outer: '#f0b27a', inner: '#b45309', stroke: '#451a03', label: 'B' },
  }[medal];
  if (!colors) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <path d="M10 3h12l-3 10h-6z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
      <circle cx="16" cy="20" r="10" fill={colors.outer} stroke={colors.stroke} strokeWidth="2.2" />
      <circle cx="16" cy="20" r="6.5" fill={colors.inner} />
      <text x="16" y="24" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">
        {colors.label}
      </text>
    </svg>
  );
}
