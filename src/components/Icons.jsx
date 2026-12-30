import React from 'react';
import { ChickenRig } from './ChickenRig.jsx';
import { PigRig } from './PigRig.jsx';
import { CowRig } from './CowRig.jsx';
import { CatRig } from './CatRig.jsx';
import { DogRig } from './DogRig.jsx';
import { OstrichRig } from './OstrichRig.jsx';
import { PowderPlantRig } from './PowderPlantRig.jsx';
import { BakeryRig } from './BakeryRig.jsx';
import { ConfectioneryRig } from './ConfectioneryRig.jsx';
import { MeatCutterRig } from './MeatCutterRig.jsx';
import { SmokehouseRig } from './SmokehouseRig.jsx';
import { PackingPlantRig } from './PackingPlantRig.jsx';
import { SeparatorRig } from './SeparatorRig.jsx';
import { CheeseMillRig } from './CheeseMillRig.jsx';
import { FanFactoryRig } from './FanFactoryRig.jsx';
import { HatStudioRig } from './HatStudioRig.jsx';
import { AtelierRig } from './AtelierRig.jsx';

// Charming, original custom SVG artwork for all animals, bears, products, and props.

// Custom painted item sprite overrides (meadow drops, warehouse crates, Ship products, Chains & Goals).
const ITEM_IMAGES = {
  egg: '/assets/items/egg.png',
  eggPowder: '/assets/items/egg-powder.png',
  cupcake: '/assets/items/cupcake.png',
  cake: '/assets/items/cake.png',
  meat: '/assets/items/meat.png',
  bacon: '/assets/items/bacon.png',
  smokedBacon: '/assets/items/smoked-bacon.png',
  packedMeat: '/assets/items/packed-meat.png',
  milk: '/assets/items/milk.png',
  butter: '/assets/items/butter.png',
  cheese: '/assets/items/cheese.png',
  feather: '/assets/items/feather.png',
  fan: '/assets/items/fan.png',
  featheredHat: '/assets/items/feathered-hat.png',
  costume: '/assets/items/costume.png',
  flour: '/assets/items/flour.png',
  spices: '/assets/items/spices.png',
  packageBox: '/assets/items/package-box.png',
  hat: '/assets/items/hat.png',
  cloth: '/assets/items/cloth.png',
};

export const BEAR_IMAGES = {
  panda: '/assets/bears/panda.png',
  grizzly: '/assets/bears/grizzly.png',
  blackBear: '/assets/bears/black-bear.png',
  whiteBear: '/assets/bears/white-bear.png',
};

export function ItemIcon({ id, size = 28 }) {
  if (ITEM_IMAGES[id]) {
    return (
      <img
        src={ITEM_IMAGES[id]}
        alt={id}
        width={size}
        height={size}
        draggable={false}
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 1.5px 1.5px rgba(0, 0, 0, 0.25))',
        }}
      />
    );
  }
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
        <div
          style={{
            position: 'relative',
            width: size,
            height: size,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <img
            src={BEAR_IMAGES[id]}
            alt={`Caged ${id}`}
            width={Math.round(size * 0.88)}
            height={Math.round(size * 0.88)}
            draggable={false}
            style={{
              width: Math.round(size * 0.88),
              height: Math.round(size * 0.88),
              objectFit: 'contain',
              display: 'block',
            }}
          />
          {/* Crisp dark steel iron cage bars overlay */}
          <svg
            width={size}
            height={size}
            viewBox="0 0 40 40"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <path d="M16 7.5a4 4 0 0 1 8 0" fill="none" stroke="#37474f" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="4" y="8" width="32" height="27" rx="3.5" fill="none" stroke="#263238" strokeWidth="3.2" />
            <rect x="4" y="8" width="32" height="27" rx="3.5" fill="none" stroke="#78909c" strokeWidth="1.4" />
            <path d="M12 8v27M20 8v27M28 8v27" stroke="#263238" strokeWidth="3.0" />
            <path d="M12 8v27M20 8v27M28 8v27" stroke="#90a4ae" strokeWidth="1.3" />
            <path d="M4.5 22h31" stroke="#263238" strokeWidth="2.2" opacity="0.85" />
            <path d="M4.5 22h31" stroke="#90a4ae" strokeWidth="0.9" opacity="0.8" />
          </svg>
        </div>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="12" fill="#ffe066" stroke="#7d4a07" strokeWidth="2" />
        </svg>
      );
  }
}

export const ANIMAL_RIGS = {
  chicken: ChickenRig,
  pig: PigRig,
  cow: CowRig,
  cat: CatRig,
  dog: DogRig,
  ostrich: OstrichRig,
};

export const MULTI_DIR_ANIMALS = new Set(['cow', 'ostrich', 'pig', 'chicken', 'cat', 'dog']);

export const FACTORY_RIGS = {
  powderPlant: PowderPlantRig,
  bakery: BakeryRig,
  confectionery: ConfectioneryRig,
  meatCutter: MeatCutterRig,
  smokehouse: SmokehouseRig,
  packingPlant: PackingPlantRig,
  separator: SeparatorRig,
  cheeseFactory: CheeseMillRig,
  fanFactory: FanFactoryRig,
  hatStudio: HatStudioRig,
  atelier: AtelierRig,
};

const ANIMAL_IMAGES = {};

export function AnimalSprite({
  type,
  size = 48,
  hungry = false,
  animState = 'idle',
  walkPhase = 0,
  kickPhase = 0,
  barkPhase = 0,
  producePop = false,
  dir = 'right',
}) {
  const s = size;
  const Rig = ANIMAL_RIGS[type];
  if (Rig) {
    return (
      <Rig
        size={s}
        hungry={hungry}
        animState={animState}
        walkPhase={walkPhase}
        kickPhase={kickPhase}
        barkPhase={barkPhase}
        producePop={producePop}
        dir={dir}
      />
    );
  }
  if (ANIMAL_IMAGES[type]) {
    return (
      <img
        src={ANIMAL_IMAGES[type]}
        alt={type}
        width={s}
        height={s}
        draggable={false}
        style={{
          width: s,
          height: s,
          objectFit: 'contain',
          display: 'block',
          pointerEvents: 'none',
          filter: hungry
            ? 'drop-shadow(0 0 4px rgba(211, 47, 47, 0.9)) drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))'
            : 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))',
        }}
      />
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
  const src = BEAR_IMAGES[type] || BEAR_IMAGES.grizzly;
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {!inIcon && (
        <div
          style={{
            position: 'absolute',
            bottom: Math.round(size * 0.04),
            left: '50%',
            width: Math.round(size * 0.72),
            height: Math.round(size * 0.16),
            borderRadius: '50%',
            background: 'rgba(28, 18, 6, 0.32)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
          }}
        />
      )}
      <img
        src={src}
        alt={type}
        width={size}
        height={size}
        draggable={false}
        style={{
          position: 'relative',
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.24))',
        }}
      />
    </div>
  );
}

export function TruckSprite({ size = 82, facing = 1, driving = false }) {
  const height = Math.round(size * 0.68);
  return (
    <div
      style={{
        width: size,
        height,
        transform: `scaleX(${facing})`,
        transformOrigin: 'center bottom',
        pointerEvents: 'none',
      }}
    >
      <img
        src="/assets/environment/truck.png"
        alt="Market Truck"
        width={size}
        height={height}
        draggable={false}
        style={{
          width: size,
          height,
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 4px 4px rgba(0, 0, 0, 0.34))',
          animation: driving ? 'truckDrive 0.28s ease-in-out infinite' : 'none',
          transformOrigin: 'center bottom',
        }}
      />
    </div>
  );
}

export function PlaneSprite({ size = 82, facing = 1, flying = false }) {
  const height = Math.round(size * 0.6);
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height,
        transform: `scaleX(${facing})`,
        transformOrigin: 'center center',
        pointerEvents: 'none',
      }}
    >
      <img
        src="/assets/environment/plane.png"
        alt="Cargo Plane"
        width={size}
        height={height}
        draggable={false}
        style={{
          width: size,
          height,
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.28))',
        }}
      />
      {/* Subtle blurred propeller spin arc while airborne */}
      {flying && (
        <div
          style={{
            position: 'absolute',
            right: '11%',
            top: '36%',
            width: '8%',
            height: '44%',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(255,255,255,0.65) 0%, rgba(180,200,215,0.28) 65%, transparent 100%)',
            animation: 'factoryWindowGlow 0.14s linear infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}

export function WellSprite({ size = 84 }) {
  return (
    <img
      src="/assets/environment/well.png"
      alt="Water Well"
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'block',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.32))',
      }}
    />
  );
}

export function WarehouseSprite({ size = 144 }) {
  const height = Math.round(size * 0.74);
  return (
    <img
      src="/assets/environment/warehouse.png"
      alt="Store Warehouse"
      width={size}
      height={height}
      draggable={false}
      style={{
        width: size,
        height,
        objectFit: 'contain',
        display: 'block',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 5px 5px rgba(0, 0, 0, 0.34))',
      }}
    />
  );
}

export const SHOP_UPGRADE_ICONS = {
  well: '/assets/ui/well-pump.png',
  warehouse: '/assets/ui/warehouse.png',
  truck: '/assets/ui/truck.png',
  plane: '/assets/ui/plane.png',
  cage: '/assets/ui/iron-cage.png',
};

export function ShopUpgradeIcon({ id, size = 34 }) {
  const src = SHOP_UPGRADE_ICONS[id];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={id}
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.24))',
      }}
    />
  );
}

export function StarIcon({ size = 18, filled = true }) {
  return (
    <img
      src="/assets/ui/star.png"
      alt={filled ? 'Star' : 'Empty star'}
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'inline-block',
        verticalAlign: 'middle',
        pointerEvents: 'none',
        filter: filled
          ? 'drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.28))'
          : 'grayscale(1) brightness(0.62) opacity(0.75)',
      }}
    />
  );
}

const MEDAL_IMAGES = {
  gold: '/assets/ui/gold-medal.png',
  silver: '/assets/ui/silver-medal.png',
  bronze: '/assets/ui/bronze-medal.png',
};

export function MedalBadge({ medal, size = 24 }) {
  const src = MEDAL_IMAGES[medal];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={`${medal} medal`}
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'inline-block',
        verticalAlign: 'middle',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 1.5px 1.5px rgba(0, 0, 0, 0.26))',
      }}
    />
  );
}
