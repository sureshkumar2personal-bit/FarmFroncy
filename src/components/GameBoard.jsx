import React, { useRef, useState, useEffect, memo } from 'react';
import {
  PLAY_AREA,
  ITEMS,
  ANIMALS,
  BEAR_TYPES,
  FACTORIES,
  FACTORY_ORDER,
  SHOP_UPGRADES,
} from '../game/data.js';
import { getWarehouseUsed } from '../game/engine.js';
import {
  ItemIcon,
  AnimalSprite,
  BearSprite,
  TruckSprite,
  PlaneSprite,
  WellSprite,
  WarehouseSprite,
  ANIMAL_RIGS,
  MULTI_DIR_ANIMALS,
  FACTORY_RIGS,
  UpgradeBar,
  BuyButton,
} from './Icons.jsx';

// Chimney mouths, in pixels on a 108px mill.
const MILL_CHIMNEY = {
  powderPlant: { left: 32, top: 4 },
  bakery: { left: 29, top: -2 },
  confectionery: { left: 26, top: 4 },
  meatCutter: { left: 26, top: 6 },
  smokehouse: { left: 32, top: -3 },
  packingPlant: { left: 29, top: -4 },
  separator: { left: 26, top: 4 },
  cheeseFactory: { left: 32, top: -2 },
  fanFactory: { left: 41, top: -3 },
  hatStudio: { left: 30, top: 8 },
  atelier: { left: 33, top: 1 },
};

// Farther mills are drawn a little smaller so the stage reads as foreground, midground and background.
const millSize = (y) => (y < 210 ? 98 : 104);

// Stacking order inside the stage, back to front. Animals use 8..14.
const Z = {
  terrain: 1,
  mist: 2,
  planeShadow: 3,
  grass: 4,
  cloudShadows: 5,
  groundLight: 6,
  ground: 7,
  building: 26,
  foreground: 30,
  item: 35,
  sky: 42,
  bear: 55,
  sunbeams: 57,
  pollen: 58,
  drizzle: 59,
  grade: 60,
  vignette: 61,
};

const WELL = { x: 500, y: 146 };
const STORE = { x: 500, y: 530 };
const TRUCK_PARK = { x: 376, y: 538 };
const PLANE_PARK = { x: 922, y: 126 };

// Top-right Farm Frenzy 2-style City Journey widget:
// left glossy blue coin/cash box + shining black asphalt road with white center lines leading to city skyscrapers.
const CityRoadWidget = memo(function CityRoadWidget({ status, progress, duration = 20, pendingCash, totalLeft, money, act }) {
  const idle = status === 'idle';
  const going = status === 'going';
  const facing = idle || going ? 1 : -1;
  // Road strip is 232px wide; 46px truck starts right beside the cash box (x=26px) -> city towers (x=174px)
  const travelDist = 148;
  const truckX = idle ? 26 : 26 + progress * travelDist;
  // Exact no-slip rolling wheel period: outer tyre circumference (pi * 0.186 * 46px) / speed (148px / legTime)
  const legTime = Math.max(0.5, (duration || 20) * 0.5);
  const wheelDuration = Math.round(((Math.PI * 0.186 * 46) / (travelDist / legTime)) * 100) / 100;

  return (
    <button
      type="button"
      onClick={act.openTruck}
      title={idle ? 'Market Truck — Click to load & sell in the city' : 'Truck on the road — Click to check cargo'}
      style={{
        position: 'absolute',
        right: 12,
        top: 8,
        width: 318,
        height: 68,
        padding: 0,
        borderRadius: 14,
        overflow: 'hidden',
        border: '2.5px solid rgba(255, 255, 255, 0.92)',
        boxShadow: '0 4px 14px rgba(18, 42, 74, 0.44), inset 0 2px 0 rgba(255, 255, 255, 0.55)',
        background: '#46a8f2',
        display: 'flex',
        alignItems: 'stretch',
        zIndex: Z.foreground + 2,
        cursor: 'pointer',
      }}
    >
      {/* Left glossy blue coin / cash box */}
      <div
        style={{
          width: 82,
          flexShrink: 0,
          background: 'linear-gradient(180deg, #5cc6ff 0%, #1c85d8 52%, #0e5ea8 100%)',
          borderRight: '2px solid rgba(255, 255, 255, 0.78)',
          boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.48), inset 0 -4px 8px rgba(0,0,0,0.22)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2px 4px',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))' }}>
          <defs>
            <radialGradient id="ffCoinGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fff4a3" />
              <stop offset="48%" stopColor="#ffd026" />
              <stop offset="100%" stopColor="#d98900" />
            </radialGradient>
          </defs>
          <circle cx="16" cy="16" r="13" fill="url(#ffCoinGrad)" stroke="#8a5a00" strokeWidth="2" />
          <circle cx="16" cy="16" r="9.2" fill="none" stroke="#fff2a6" strokeWidth="1.2" opacity="0.7" />
          <text x="16" y="21.5" textAnchor="middle" fontSize="15" fontWeight="900" fill="#8f5400" fontFamily="sans-serif">
            $
          </text>
        </svg>
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 900,
            color: '#c8ff5a',
            textShadow: '0 1.5px 2px rgba(0,0,0,0.6)',
            lineHeight: 1.08,
            marginTop: 2,
          }}
        >
          {Math.floor(money)}
        </span>
      </div>

      {/* Right panoramic road strip: godown -> shining black road -> city skyscrapers */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        <svg viewBox="0 0 200 50" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}>
          <defs>
            <linearGradient id="miniSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3fa7f5" />
              <stop offset="68%" stopColor="#8ed4ff" />
              <stop offset="100%" stopColor="#d2f0ff" />
            </linearGradient>
            <linearGradient id="miniAsphalt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14181f" />
              <stop offset="45%" stopColor="#2b333e" />
              <stop offset="100%" stopColor="#0f1217" />
            </linearGradient>
            <linearGradient id="miniRoadShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#e8f5ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="towerFace" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#eef5fc" />
              <stop offset="55%" stopColor="#c6d6e8" />
              <stop offset="100%" stopColor="#8ba4be" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="200" height="50" fill="url(#miniSky)" />
          <ellipse cx="48" cy="11" rx="14" ry="5" fill="#fff" opacity="0.55" />
          <ellipse cx="58" cy="12" rx="9" ry="4" fill="#fff" opacity="0.45" />
          <ellipse cx="122" cy="13" rx="12" ry="4" fill="#fff" opacity="0.5" />

          <path d="M0 32 Q26 18 58 29 T124 27 T178 24 L200 24 L200 39 L0 39 Z" fill="#63b334" />
          <path d="M0 34 Q36 23 78 32 T162 29 L200 29 L200 39 L0 39 Z" fill="#81cc44" />

          {/* Right-side city skyscrapers */}
          <rect x="163" y="17" width="12" height="23" fill="#a8bed6" stroke="#607891" strokeWidth="0.6" opacity="0.82" />
          <rect x="172" y="10" width="13" height="30" fill="url(#towerFace)" stroke="#556d85" strokeWidth="0.7" />
          <rect x="183" y="4" width="17" height="36" fill="url(#towerFace)" stroke="#4c647c" strokeWidth="0.8" />
          {[9, 14, 19, 24, 29, 34].map((wy) => (
            <React.Fragment key={wy}>
              <line x1="186" y1={wy} x2="197" y2={wy} stroke="#6387ab" strokeWidth="1.2" opacity="0.7" />
              {wy >= 14 && <line x1="175" y1={wy} x2="182" y2={wy} stroke="#6d8fb0" strokeWidth="1" opacity="0.65" />}
            </React.Fragment>
          ))}

          {/* Shining black asphalt straight road */}
          <rect x="0" y="38" width="200" height="12" fill="url(#miniAsphalt)" />
          <line x1="0" y1="38.5" x2="200" y2="38.5" stroke="#a7bed6" strokeWidth="1" opacity="0.85" />
          {/* Crisp white dashed center lines */}
          <line x1="4" y1="44" x2="196" y2="44" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="6 6" strokeLinecap="round" opacity="0.96" />
          {/* Animated sunlight shimmer along the asphalt */}
          <line
            className="road-shine-overlay"
            x1="0"
            y1="42"
            x2="200"
            y2="42"
            stroke="url(#miniRoadShine)"
            strokeWidth="3.2"
            strokeDasharray="60 140"
          />
        </svg>

        {/* Smooth GPU-gliding red truck sitting squarely on the asphalt lane */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: 6,
            transform: `translate3d(${truckX.toFixed(1)}px, 0, 0) translateX(-50%)`,
            transition: idle ? 'none' : 'transform 0.06s linear',
            willChange: 'transform',
            pointerEvents: 'none',
            filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.45))',
          }}
        >
          <TruckSprite size={46} facing={facing} driving={!idle} level={1} wheelDuration={wheelDuration} />
        </div>

        {/* Crisp countdown pill during trip */}
        {!idle && (
          <div
            style={{
              position: 'absolute',
              left: 8,
              top: 4,
              background: going ? 'rgba(196, 58, 13, 0.92)' : 'rgba(2, 119, 189, 0.92)',
              color: '#fff',
              fontSize: 10,
              fontWeight: 900,
              padding: '1px 7px',
              borderRadius: 99,
              border: '1px solid rgba(255,255,255,0.85)',
              lineHeight: 1.25,
              whiteSpace: 'nowrap',
            }}
          >
            {going ? `+$${pendingCash} → ${totalLeft}s` : `← ${totalLeft}s`}
          </div>
        )}

        {/* Glossy reflection highlight */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: '38%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </button>
  );
});

const LOW_CONTRAST_ITEMS = new Set(['butter', 'cheese', 'eggPowder']);
const SPRINTERS = new Set(['cat', 'dog', 'ostrich']);

// --- Static scenery ---------------------------------------------------------
// Drawn once into two SVG images, so the whole farm edge costs two DOM nodes and no React work per tick.

const SHADE = 'rgb(38,28,12)';

const tuft = (x, y, s = 1, tone = 0) => {
  const [dark, mid, light] = [
    ['#4c861f', '#6cab2c', '#9fd447'],
    ['#3c7019', '#568f22', '#86bd38'],
    ['#7fb648', '#97c95a', '#b8df7c'],
  ][tone];
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="1" rx="13" ry="3.2" fill="${SHADE}" opacity=".2"/><path d="M-9 1C-10-6-13-10-16-13-9-11-6-6-5 1zM5 1C6-7 10-11 15-14 12-8 11-4 10 1z" fill="${dark}"/><path d="M-6 1C-7-9-9-14-11-19-4-14-2-7-1 1zM1 1C2-8 5-14 9-18 8-10 7-5 6 1z" fill="${mid}"/><path d="M-3 1C-3-10-2-17 0-23 3-15 3-7 3 1z" fill="${light}"/></g>`;
};

const flower = (x, y, s = 1, petal = '#fff', heart = '#ffca28') => {
  const petals = [0, 72, 144, 216, 288]
    .map((a) => `<ellipse cx="0" cy="-3.4" rx="2.1" ry="3" transform="rotate(${a})" fill="${petal}"/>`)
    .join('');
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy=".6" rx="6" ry="1.8" fill="${SHADE}" opacity=".2"/><path d="M0 0C-.6-4-.4-7 .4-10M0-2C2-4 4-5 6-5 5-3 3-1 0-1z" fill="#5c9a26" stroke="#4c861f" stroke-width="1.3"/><g transform="translate(.4 -12)">${petals}<circle r="2" fill="${heart}"/></g></g>`;
};

const pebble = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="3" rx="11" ry="3.4" fill="${SHADE}" opacity=".26"/><path d="M-9 3C-10-3-5-7 0-7S9-3 9 3z" fill="#9a958a"/><path d="M-7-1C-5-5-2-6 1-6 0-3-3-1-7-1z" fill="#dcd6c4"/><path d="M3 3C6 1 8-1 8-2 9 0 9 2 9 3z" fill="#6f6a61"/></g>`;

const bush = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="9" cy="3" rx="44" ry="8" fill="${SHADE}" opacity=".28"/><path d="M-38 3C-46-12-34-24-24-22-20-38 2-42 10-30 24-36 38-24 34-13 44-6 40 3 36 3z" fill="#3d7420"/><path d="M-33-4C-37-14-28-20-20-18-15-31 1-34 8-24 18-28 28-20 26-12 10-18-14-16-33-4z" fill="#5f9f2b"/><path d="M-26-13C-23-17-20-17-17-16-13-25-4-29 2-25-8-23-16-18-26-13z" fill="#a2d24c"/></g>`;

const pad = (x, y, rx, ry) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#pad)"/>`;

const svgImage = (body) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600"><defs><radialGradient id="pad"><stop offset="0" stop-color="#c99f62" stop-opacity=".95"/><stop offset=".62" stop-color="#d3ab6e" stop-opacity=".8"/><stop offset="1" stop-color="#d9b377" stop-opacity="0"/></radialGradient><radialGradient id="deep"><stop offset="0" stop-color="#2f6a1c" stop-opacity=".34"/><stop offset="1" stop-color="#2f6a1c" stop-opacity="0"/></radialGradient><radialGradient id="sun"><stop offset="0" stop-color="#ffe98a" stop-opacity=".42"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></radialGradient><radialGradient id="earth"><stop offset="0" stop-color="#8d5f2c" stop-opacity=".2"/><stop offset="1" stop-color="#8d5f2c" stop-opacity="0"/></radialGradient></defs>${body}</svg>`)}`;

const blob = (id, x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;

const TERRAIN_SRC = svgImage(
  [
    // Ground variation: sunlit rise upper-left, deeper grass lower-right, worn earth in the yard
    blob('sun', 120, 165, 190, 60), blob('sun', 420, 118, 190, 26), blob('sun', 720, 128, 120, 28),
    blob('deep', 960, 330, 110, 150), blob('deep', 930, 570, 170, 70), blob('deep', 10, 470, 90, 130), blob('deep', 90, 230, 90, 26), blob('deep', PLANE_PARK.x - 30, PLANE_PARK.y + 22, 110, 15),
    blob('earth', 380, 300, 150, 44), blob('earth', 640, 410, 170, 50), blob('earth', 330, 440, 120, 34), blob('earth', 560, 250, 120, 28),
    // Worn earth under every building, store, well and plane stand
    ...FACTORY_ORDER.map((id) => pad(FACTORIES[id].x + 2, FACTORIES[id].y + millSize(FACTORIES[id].y) * 0.36, 74, 25)),
    pad(STORE.x, STORE.y + 44, 98, 22), pad(WELL.x - 6, WELL.y + 34, 66, 18),
    // Far rim: small pale tufts, spread along the horizon
    ...[[34, 142], [78, 136], [128, 131], [176, 124], [232, 118], [292, 114], [352, 110], [412, 108], [588, 108], [648, 110], [706, 114], [762, 118], [826, 124], [868, 118], [984, 146]].map(([x, y], i) => tuft(x, y, 0.42 + (i % 3) * 0.08, 2)),
    // Midground rim and the grass tongues between the mills
    ...[[26, 196, 0.8], [66, 214, 0.7], [112, 202, 0.75], [20, 262, 0.9], [196, 268, 0.8], [216, 296, 0.75], [176, 300, 0.7], [202, 446, 0.85], [216, 462, 0.7], [26, 366, 0.95], [22, 410, 0.8], [282, 226, 0.6], [404, 210, 0.6], [592, 210, 0.6], [716, 226, 0.6], [784, 268, 0.8], [806, 300, 0.75], [828, 264, 0.7], [798, 446, 0.85], [822, 464, 0.7], [980, 196, 0.8], [880, 206, 0.7], [972, 360, 0.95], [980, 494, 1]].map(([x, y, s], i) => tuft(x, y, s, i % 2)),
    ...[[44, 206, 0.8, '#fff'], [92, 224, 0.75, '#ffd3e2', '#e8558b'], [30, 282, 0.9, '#fff'], [186, 284, 0.85, '#ffe066', '#e08a00'], [208, 280, 0.7, '#fff'], [194, 462, 0.9, '#ffd3e2', '#e8558b'], [36, 394, 0.95, '#ffe066', '#e08a00'], [796, 284, 0.85, '#fff'], [820, 286, 0.75, '#ffd3e2', '#e8558b'], [810, 462, 0.9, '#ffe066', '#e08a00'], [964, 206, 0.8, '#ffe066', '#e08a00'], [896, 222, 0.75, '#fff'], [984, 372, 0.9, '#ffd3e2', '#e8558b'], [260, 122, 0.5, '#fff'], [452, 116, 0.45, '#ffe066', '#e08a00'], [742, 124, 0.5, '#fff']].map((f) => flower(...f)),
    ...[[222, 312, 0.6], [178, 462, 0.6], [780, 306, 0.6], [838, 474, 0.65], [64, 232, 0.7], [946, 236, 0.7], [432, 196, 0.5], [570, 198, 0.55], [392, 594, 0.6], [604, 594, 0.55]].map((p) => pebble(...p)),
  ].join('')
);

const FOREGROUND_SRC = svgImage(
  [
    // Dark, larger plants in the bottom corners frame the yard without covering anything tappable
    bush(962, 596, 1.25), bush(890, 607, 0.9), bush(-6, 508, 0.85),
    ...[[862, 600, 1.1], [918, 602, 1.35], [990, 566, 1.2], [8, 520, 1.1], [14, 602, 0.95], [152, 603, 0.85], [184, 603, 0.95], [214, 604, 0.8], [350, 604, 0.75], [378, 605, 0.9], [410, 604, 0.75], [586, 605, 0.75], [712, 605, 0.7]].map(([x, y, s]) => tuft(x, y, s, 1)),
    flower(876, 598, 1.25, '#fff'), flower(938, 600, 1.35, '#ffe066', '#e08a00'), flower(984, 598, 1.3, '#ffd3e2', '#e8558b'),
    flower(168, 602, 1, '#ffe066', '#e08a00'), flower(200, 603, 0.95, '#fff'), flower(394, 603, 0.85, '#ffd3e2', '#e8558b'), pebble(842, 594, 0.9),
  ].join('')
);

const SCENERY_STYLE = { position: 'absolute', left: 0, top: 0, width: 1000, height: 600, pointerEvents: 'none' };

const Scenery = memo(function Scenery() {
  return (
    <>
      <img
        src="/assets/environment/meadow-bg.jpg"
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{ ...SCENERY_STYLE, objectFit: 'cover' }}
      />
      <img src={TERRAIN_SRC} alt="" aria-hidden="true" draggable={false} style={{ ...SCENERY_STYLE, zIndex: Z.terrain }} />
      <img src={FOREGROUND_SRC} alt="" aria-hidden="true" draggable={false} style={{ ...SCENERY_STYLE, zIndex: Z.foreground }} />
    </>
  );
});

// --- Stage-wide atmosphere (styles live in index.css under fx-*) ------------

const particles = (rows) =>
  rows.map(([x, y, s, d, t]) => ({ '--x': x, '--y': y, '--s': s, '--d': `${d}s`, '--t': `${t}s` }));

const CLOUDS = particles([[22, 24, 1, -12, 74], [30, 52, 1.25, -48, 88]]);
const MIST = particles([[20, 21, 1, -4, 26], [58, 20, 1.15, -15, 31], [88, 23, 0.9, -9, 23]]);
const POLLEN = particles([
  [8, 34, 0.9, -1, 11], [15, 62, 1.2, -6, 13], [24, 46, 0.8, -3, 9.5], [33, 30, 1, -8, 12], [42, 70, 0.9, -5, 10.5],
  [52, 42, 1.2, -10, 14], [61, 58, 0.8, -2, 9], [70, 34, 1, -7, 12.5], [82, 52, 1.1, -4, 11.5], [90, 72, 0.9, -9, 13.5],
]);
const DRIZZLE = particles(
  Array.from({ length: 16 }, (_, i) => [2 + ((i * 37) % 96), 8 + ((i * 23) % 46), 0.8 + (i % 4) * 0.15, -((i * 0.17) % 1), 0.8 + (i % 4) * 0.1])
);

const FxLayer = memo(function FxLayer({ name, z, bits, strength }) {
  return (
    <div className={name} aria-hidden="true" style={{ zIndex: z, opacity: strength }}>
      {bits && bits.map((style, i) => <i key={i} style={style} />)}
    </div>
  );
});

const Atmosphere = memo(function Atmosphere({ sunshower }) {
  return (
    <>
      <FxLayer name="fx-haze" z={Z.terrain} strength={0.7} />
      <FxLayer name="fx-mist" z={Z.mist} bits={MIST} />
      <FxLayer name="fx-cloud-shadows" z={Z.cloudShadows} bits={CLOUDS} />
      <FxLayer name="fx-sunbeams" z={Z.sunbeams} />
      <FxLayer name="fx-pollen" z={Z.pollen} bits={POLLEN} />
      {sunshower && <FxLayer name="fx-drizzle" z={Z.drizzle} bits={DRIZZLE} />}
      <FxLayer name="fx-grade" z={Z.grade} />
      <FxLayer name="fx-vignette" z={Z.vignette} />
    </>
  );
});

// A short sunshower every 80 seconds of play, never at the start of a level.
const isSunshower = (elapsed) => elapsed % 80 > 56 && elapsed % 80 < 66;

// Decorative placed effect. className carries the look, style the position and size.
const Fx = ({ name, style }) => <div className={name} aria-hidden="true" style={{ pointerEvents: 'none', ...style }} />;

// --- Grass ------------------------------------------------------------------

const GrassCell = memo(function GrassCell({ idx, val }) {
  const op = Math.min(1, val / 48);
  const sc = 0.42 + (Math.min(100, val) / 100) * 0.64;
  const flip = idx % 2 === 1 ? -1 : 1;
  // Small fixed offsets break up the planting grid; taps still use the plain cell
  const dx = ((idx * 29) % 19) - 9;
  const dy = ((idx * 17) % 13) - 6;
  const showFlower = val >= 65 && (idx % 7 === 1 || idx % 11 === 4);
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'visible' }}>
      {val > 4 && (
        <div
          style={{
            position: 'relative',
            width: '124%',
            height: '126%',
            opacity: op,
            transform: `translate(${dx}px, ${dy}px) translateY(10%) scale(${sc}) scaleX(${flip})`,
            transformOrigin: 'center bottom',
            transition: 'opacity 0.28s ease, transform 0.32s ease',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <img
            src="/assets/environment/grass-tuft.png"
            alt=""
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center bottom',
              display: 'block',
              transformOrigin: 'center bottom',
              animation: val > 28
                ? `grassSway ${2.6 + (idx % 5) * 0.35}s ease-in-out ${(idx % 7) * 0.18}s infinite`
                : 'none',
            }}
          />
          {showFlower && (
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              style={{ position: 'absolute', bottom: '32%', left: idx % 3 === 0 ? '30%' : '56%', pointerEvents: 'none' }}
            >
              <circle cx="8" cy="3.5" r="2.6" fill="#ffffff" />
              <circle cx="12" cy="6.8" r="2.6" fill="#f8fafc" />
              <circle cx="10.5" cy="11.5" r="2.6" fill="#ffffff" />
              <circle cx="5.5" cy="11.5" r="2.6" fill="#f1f5f9" />
              <circle cx="4" cy="6.8" r="2.6" fill="#ffffff" />
              <circle cx="8" cy="8" r="2.6" fill="#ffca28" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
});

// levels: grass heights rounded to steps of 3 and joined, so the grid only re-renders when a tuft visibly changes.
const GrassGrid = memo(function GrassGrid({ levels, refilling, act }) {
  const m = PLAY_AREA.meadow;
  return (
    <div
      onPointerDown={(e) => {
        if (e.button && e.button !== 0) return;
        act.meadow(e);
      }}
      style={{
        position: 'absolute',
        left: m.x,
        top: m.y,
        width: m.w,
        height: m.h,
        display: 'grid',
        gridTemplateColumns: `repeat(${PLAY_AREA.grassCols}, 1fr)`,
        gridTemplateRows: `repeat(${PLAY_AREA.grassRows}, 1fr)`,
        cursor: refilling ? 'wait' : 'pointer',
        borderRadius: '40px',
        overflow: 'visible',
        zIndex: Z.grass,
      }}
    >
      {levels.split(',').map((v, idx) => (
        <GrassCell key={idx} idx={idx} val={Number(v)} />
      ))}
    </div>
  );
});

// --- Well --------------------------------------------------------------------

const Well = memo(function Well({ water, maxWater, waterPct, refilling, autoWater, refillCost, watering, act }) {
  const isEmpty = water <= 0 && !refilling;
  return (
    <>
      <Fx
        name="fx-puddle"
        style={{
          left: WELL.x - 72,
          top: WELL.y + 28,
          width: 66,
          height: 20,
          zIndex: Z.ground,
          opacity: watering ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      />
      {watering && (
        <Fx name="fx-water-spray" style={{ left: WELL.x - 22, top: WELL.y - 34, width: 44, height: 40, zIndex: Z.building + 1 }} />
      )}
    <div
      style={{
        position: 'absolute',
        left: WELL.x,
        top: WELL.y,
        transform: 'translate(-50%, -50%)',
        zIndex: 25,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <button
        className="mill-static-btn"
        onClick={act.refillWell}
        title={
          autoWater
            ? 'Auto-Well (Lv 4)'
            : refilling
            ? 'Refilling well...'
            : `Well ${water}/${maxWater} — Click to refill ($${refillCost})`
        }
        style={{
          position: 'relative',
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        {/* Bouncing red downward arrow when well is empty (12-23-17 reference) */}
        {isEmpty && (
          <div
            className="well-empty-arrow"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: -22,
              zIndex: 8,
              pointerEvents: 'none',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M9 2h6v10h4l-7 10L5 12h4z"
                fill="#ff3b2f"
                stroke="#5c110b"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        <div
          className={refilling ? 'well-refilling' : undefined}
          style={{ transformOrigin: 'center bottom' }}
        >
          <WellSprite size={84} watering={watering} />
        </div>
      </button>

      {/* Vertical segmented blue water thermometer (stays still while well pumps!) */}
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Gold coin + refill cost badge above meter when empty (12-23-17 reference) */}
        {isEmpty && (
          <div
            style={{
              position: 'absolute',
              top: -21,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              background: 'rgba(38, 22, 9, 0.72)',
              border: '1.5px solid #ffd54f',
              borderRadius: 99,
              padding: '1px 6px 1px 3px',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: 8,
              boxShadow: '0 2px 3px rgba(0,0,0,0.35)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #fff9c4 0%, #ffca28 60%, #c88600 100%)',
                border: '1px solid #5c3800',
                display: 'inline-block',
              }}
            />
            <span style={{ fontSize: 10, fontWeight: 900, color: '#fff8de', lineHeight: 1 }}>
              {refillCost}
            </span>
          </div>
        )}

        <div
          style={{
            position: 'relative',
            width: 9,
            height: 62,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #e5e7eb 0%, #ffffff 55%, #d1d5db 100%)',
            border: '1.5px solid #3f2814',
            boxShadow: '0 2px 3px rgba(0,0,0,0.3)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
                transform: `scaleY(${waterPct / 100})`,
                transformOrigin: 'center bottom',
              background: refilling || waterPct > 25
                ? 'linear-gradient(90deg, #1565c0 0%, #42a5f5 55%, #1e88e5 100%)'
                : 'linear-gradient(90deg, #c62828 0%, #ef5350 55%, #b71c1c 100%)',
              transition: 'transform 0.1s linear',
            }}
          />
          {/* Segment tick lines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 14px, rgba(63,40,20,0.38) 14px, rgba(63,40,20,0.38) 15px)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </div>
    </>
  );
});

// --- Store shed ---------------------------------------------------------------

// stockKey: "egg:4,butter:2", so the shed only re-renders when its contents change.
const Store = memo(function Store({ stockKey, used, cap, level, popping, act }) {
  const stackedItems = [];
  for (const entry of stockKey ? stockKey.split(',') : []) {
    const [itemId, count] = entry.split(':');
    for (let c = 0; c < Number(count); c++) stackedItems.push(itemId);
  }
  const visibleItems = stackedItems.slice(0, 18);
  const extraCount = Math.max(0, stackedItems.length - visibleItems.length);
  const slotCount = Math.max(1, Math.min(12, cap));
  const pct = cap > 0 ? Math.min(100, Math.max(0, (used / cap) * 100)) : 0;
  return (
      <div
        onClick={act.openWarehouse}
        title={`Store ${used}/${cap} — Click to view stock & upgrade`}
        style={{
          position: 'absolute',
          left: STORE.x,
          top: STORE.y,
          transform: 'translate(-50%, -50%)',
          zIndex: 25,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div className={popping ? 'factory-pop' : undefined} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <WarehouseSprite size={144} level={level} />

          {/* Stacked stored goods resting directly on the open wooden plank floor */}
          <div
            style={{
              position: 'absolute',
              left: '16%',
              right: '16%',
              bottom: '13%',
              height: '49%',
              display: 'flex',
              flexDirection: 'column-reverse',
              flexWrap: 'wrap',
              alignContent: 'flex-start',
              gap: 1.5,
              overflow: 'hidden',
              pointerEvents: 'none',
            }}
          >
            {visibleItems.map((itemId, i) => (
              <div
                key={`${itemId}_${i}`}
                style={{
                  width: 15,
                  height: 15,
                  borderRadius: 3,
                  background: 'linear-gradient(180deg, rgba(255,252,240,0.96) 0%, rgba(232,216,184,0.96) 100%)',
                  border: '1px solid #6b4c28',
                  boxShadow: '0 1px 1px rgba(0,0,0,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ItemIcon id={itemId} size={12} />
              </div>
            ))}
          </div>

          {extraCount > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '39%',
                right: '13%',
                background: 'rgba(38,22,9,0.85)',
                color: '#ffe35c',
                fontSize: 8.5,
                fontWeight: 900,
                padding: '0 4px',
                borderRadius: 99,
                border: '1px solid #ffd54f',
                pointerEvents: 'none',
              }}
            >
              +{extraCount}
            </div>
          )}
        </div>

        {/* Clean segmented horizontal slot bar directly beneath the wooden deck (12-31-24 reference) */}
        <div
          style={{
            position: 'relative',
            width: 88,
            height: 8,
            marginTop: -4,
            borderRadius: 3,
            background: 'linear-gradient(180deg, #f3f4f6 0%, #e5e7eb 60%, #d1d5db 100%)',
            border: '1.5px solid #4a2e14',
            boxShadow: '0 1px 2px rgba(0,0,0,0.32)',
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${pct}%`,
              background:
                pct >= 90
                  ? 'linear-gradient(180deg, #ef5350 0%, #c62828 100%)'
                  : 'linear-gradient(180deg, #63c5ff 0%, #1e88e5 100%)',
              transition: 'width 0.14s linear',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `repeating-linear-gradient(to right, transparent 0px, transparent calc(${100 / slotCount}% - 1px), rgba(74,46,20,0.45) calc(${100 / slotCount}% - 1px), rgba(74,46,20,0.45) ${100 / slotCount}%)`,
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
  );
});

// --- Mills ------------------------------------------------------------------

const PILL_COIN = {
  on: 'radial-gradient(circle at 35% 35%, #fff9c4 0%, #ffca28 60%, #d48b00 100%)',
  off: 'radial-gradient(circle at 35% 35%, #f5f5f5 0%, #d4d0c8 65%, #9e9991 100%)',
};

const MillMeter = memo(function MillMeter({ pct, running }) {
  return (
    <div
      style={{
        position: 'relative',
        height: 60,
        width: 9,
        borderRadius: 2,
        background: 'linear-gradient(90deg, #e5e7eb 0%, #ffffff 55%, #d1d5db 100%)',
        border: '1.5px solid #3f2814',
        boxShadow: '0 2px 3px rgba(38,28,12,0.32)',
        opacity: running ? 1 : 0.6,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, #5d9f1b 0%, #a8e62e 50%, #73b61d 100%)',
          transform: `scaleY(${pct / 100})`,
          transformOrigin: 'center bottom',
          transition: running ? 'transform 0.1s linear' : 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 11px, rgba(63,40,20,0.4) 11px, rgba(63,40,20,0.4) 12px)',
        }}
      />
    </div>
  );
});

const Mill = memo(function Mill({ fid, level, processing, popping, totalLoad, canAddMore, missing, secondsLeft, canUpgrade, act }) {
  const fDef = FACTORIES[fid];
  const Rig = FACTORY_RIGS[fid];
  const size = millSize(fDef.y);
  const k = size / 108;
  const chim = MILL_CHIMNEY[fid] || { left: 32, top: 4 };
  const upgCost = level < 3 ? fDef.upgradeCosts[level] : null;
  const nextMult = level === 1 ? '2 queue slots & 1.35× speed' : '3 queue slots & 1.75× speed';
  const status = processing
    ? `Processing ${totalLoad}/${level} (${secondsLeft}s)${canAddMore ? ' — Click to queue 1 more' : ''}`
    : missing
    ? `Need ${missing}`
    : `Click to load ${fDef.inputs.map((i) => ITEMS[i].name).join(' + ')}`;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {/* Sun is upper-left, so the shadow falls lower-right */}
      <Fx name="fx-ground-shadow" style={{ left: size * 0.04, top: size * 0.74, width: size * 1.16, height: size * 0.32 }} />
      <Fx
        name={`fx-oven-glow${processing ? ' is-active' : ''}`}
        style={{ left: size * 0.02, top: size * 0.66, width: size, height: size * 0.42 }}
      />
      {processing &&
        [0, 1, 2].map((i) => (
          <Fx
            key={i}
            name="fx-smoke"
            style={{
              left: chim.left * k - 11 + (i - 1) * 3,
              top: chim.top * k - 14,
              width: 20 + i * 3,
              height: 20 + i * 3,
              borderRadius: '50%',
              zIndex: 3,
              '--d': `${-i * 0.87}s`,
              '--t': '2.6s',
            }}
          />
        ))}

      <button
        className="mill-static-btn"
        onClick={() => act.clickFactory(fid)}
        title={`${fDef.name} (Lv ${level}) — ${status}`}
        style={{ position: 'relative', background: 'transparent', padding: 0, display: 'flex', alignItems: 'center', border: 'none', zIndex: 2 }}
      >
        <div
          className={processing ? 'factory-working' : popping ? 'factory-pop' : undefined}
          style={{ transformOrigin: 'center bottom' }}
        >
          <Rig size={size} processing={processing} canTrigger={canAddMore} />
        </div>
      </button>

      {/* Output product emblem on the mill roof */}
      <div
        style={{
          position: 'absolute',
          top: 14 * k,
          left: '42%',
          transform: 'translateX(-50%)',
          width: 30,
          height: 30,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(circle at 35% 30%, #ffffff 0%, #fffaf0 78%, #f2e4c8 100%)',
          border: `2px solid ${canAddMore ? '#2e7d32' : '#5c3a1a'}`,
          boxShadow: canAddMore
            ? '0 0 0 2px rgba(150,255,40,0.8), 0 2px 3px rgba(38,28,12,0.38)'
            : '0 2px 3px rgba(38,28,12,0.38)',
          zIndex: 8,
          pointerEvents: 'none',
        }}
      >
        <ItemIcon id={fDef.output} size={22} />
      </div>

      {upgCost !== null && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            act.upgradeFactory(fid);
          }}
          title={`Upgrade ${fDef.name} to Lv ${level + 1} (${nextMult})`}
          style={{
            position: 'absolute',
            bottom: -4,
            left: '50%',
            transform: 'translateX(-50%)',
            background: canUpgrade
              ? 'linear-gradient(180deg, #3fa9f0 0%, #1565c0 100%)'
              : 'linear-gradient(180deg, #8d877c 0%, #645e55 100%)',
            color: '#fff',
            fontSize: 10.5,
            fontWeight: 900,
            padding: '2px 8px',
            borderRadius: 99,
            border: canUpgrade ? '1.5px solid #e6f4ff' : '1.5px solid #4f4a42',
            boxShadow: '0 2px 3px rgba(38,28,12,0.32)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 3,
            zIndex: 9,
            whiteSpace: 'nowrap',
          }}
        >
          <span>🔨</span>
          <span>{upgCost}</span>
          <span
            aria-hidden="true"
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: canUpgrade ? PILL_COIN.on : PILL_COIN.off,
              border: '1px solid rgba(0,0,0,0.28)',
              display: 'inline-block',
            }}
          />
        </button>
      )}
    </div>
  );
});

const MillBuildSign = memo(function MillBuildSign({ fid, canBuy, act }) {
  const fDef = FACTORIES[fid];
  return (
    <div style={{ position: 'relative' }}>
      <Fx name="fx-ground-shadow" style={{ left: 6, bottom: 2, width: 76, height: 20 }} />
      <button
        onClick={() => act.clickFactory(fid)}
        title={`Build ${fDef.name} for $${fDef.buildCost}`}
        style={{
          position: 'relative',
          background: 'transparent',
          border: 'none',
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: canBuy ? 1 : 0.72,
        }}
      >
        {/* Classic golden-framed wooden signpost */}
        <div
          style={{
            width: 56,
            height: 44,
            borderRadius: 8,
            background: 'linear-gradient(180deg, #fffdf4 0%, #f5e2ba 100%)',
            border: '3px solid #d49b27',
            boxShadow: '0 3px 6px rgba(0,0,0,0.3), inset 0 0 0 1.5px #fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
          }}
        >
          <ItemIcon id={fDef.output} size={30} />
        </div>
        {/* Wooden stake post */}
        <div
          style={{
            width: 8,
            height: 12,
            background: 'linear-gradient(90deg, #6b3e18 0%, #9c622b 55%, #5c3311 100%)',
            border: '1px solid #3f220b',
            marginTop: -2,
            zIndex: 1,
          }}
        />
        {/* Classic blue price pill */}
        <div
          style={{
            marginTop: -12,
            fontSize: 10.5,
            fontWeight: 900,
            color: '#fff',
            background: canBuy
              ? 'linear-gradient(180deg, #4db8ff 0%, #1573cc 100%)'
              : 'linear-gradient(180deg, #9ca3af 0%, #4b5563 100%)',
            border: '2px solid #e6f4ff',
            borderRadius: 99,
            padding: '1px 10px',
            boxShadow: '0 2px 0 #0e3f73, 0 3px 5px rgba(0,0,0,0.32)',
            zIndex: 3,
            whiteSpace: 'nowrap',
          }}
        >
          ${fDef.buildCost}
        </div>
      </button>
    </div>
  );
});

// Text-card mill, used only if a mill has no illustrated rig.
function MillCard({ fid, f, money, warehouse, progPct, totalLoad, canAddMore, missingInputs, act }) {
  const fDef = FACTORIES[fid];
  const canTrigger = !f.processing && missingInputs.length === 0;
  const upgCost = f.level < 3 ? fDef.upgradeCosts[f.level] : null;
  const nextMult = f.level === 1 ? '2 queue slots & 1.35× speed' : '3 queue slots & 1.75× speed';
  return (
      <div
        style={{ position: 'relative' }}
      >
        {/* Tiny brick chimney */}
        <div
          style={{
            position: 'absolute',
            top: -13,
            left: 16,
            width: 14,
            height: 15,
            borderRadius: '3px 3px 0 0',
            background: 'linear-gradient(180deg, #b45309 0%, #78350f 100%)',
            border: '2px solid #451a03',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
        {f.processing && (
          <>
            <div className="smoke-puff" style={{ left: 14, top: -22, zIndex: 45 }} />
            <div className="smoke-puff" style={{ left: 18, top: -24, animationDelay: '0.35s', zIndex: 45 }} />
            <div className="smoke-puff" style={{ left: 12, top: -20, animationDelay: '0.7s', zIndex: 45 }} />
          </>
        )}
        <button
          onClick={() => act.clickFactory(fid)}
          className={
            f.processing
              ? 'factory-working'
              : f.popTimer > 0
              ? 'factory-pop'
              : undefined
          }
          style={{
            position: 'relative',
            width: 118,
            borderRadius: 14,
            background: 'linear-gradient(180deg, #fffdf6 0%, #f3e0bb 100%)',
            border: `3px solid ${canTrigger ? '#43a047' : f.processing ? '#f59e0b' : '#5e3616'}`,
            boxShadow: canTrigger
              ? '0 0 14px rgba(118, 255, 3, 0.85), 0 4px 0 #3f220b'
              : f.processing
              ? `0 0 16px ${fDef.color}88, 0 4px 0 #3f220b`
              : '0 4px 0 #3f220b',
            padding: '0 6px 5px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            animation: canTrigger ? 'pulseRing 1.15s ease-in-out infinite' : undefined,
            zIndex: 2,
          }}
        >
          {/* Color-coded Mill Roof Strip */}
          <div
            style={{
              width: 'calc(100% + 12px)',
              height: 11,
              background: `linear-gradient(180deg, ${fDef.color} 0%, ${fDef.color}cc 100%)`,
              borderBottom: '2px solid rgba(63, 34, 11, 0.45)',
              marginBottom: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: 8,
              gap: 3,
            }}
          >
            {f.processing && (
              <>
                <span className="mill-window" style={{ width: 6, height: 6 }} />
                <span className="mill-window" style={{ width: 6, height: 6, animationDelay: '0.25s' }} />
              </>
            )}
          </div>

          {/* Level Badge */}
          <span
            style={{
              position: 'absolute',
              top: 1,
              left: 3,
              background: '#4e2d16',
              color: '#ffe35c',
              fontSize: 8.5,
              fontWeight: 900,
              padding: '0 5px',
              borderRadius: 99,
              border: '1px solid #ffd54f',
              lineHeight: 1.25,
            }}
          >
            Lv{f.level}
          </span>

          {/* Input icons with stock count chips → Output */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            {fDef.inputs.map((inp) => {
              const have = warehouse[inp] || 0;
              return (
                <div key={inp} style={{ position: 'relative', opacity: have > 0 ? 1 : 0.42 }}>
                  <ItemIcon id={inp} size={20} />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: -3,
                      right: -4,
                      background: have > 0 ? '#2e7d32' : '#c62828',
                      color: '#fff',
                      fontSize: 8.5,
                      fontWeight: 900,
                      lineHeight: 1.1,
                      padding: '0 3px',
                      borderRadius: 99,
                      border: '1px solid #fff',
                    }}
                  >
                    {have}
                  </span>
                </div>
              );
            })}
            <span style={{ fontSize: 10, fontWeight: 900, color: '#6b411c', marginLeft: 1 }}>→</span>
            <ItemIcon id={fDef.output} size={23} />
          </div>

          <div style={{ fontSize: 10, fontWeight: 900, color: '#3b210d', lineHeight: 1.05, marginTop: 1 }}>
            {fDef.name}
          </div>

          {f.processing ? (
            <div style={{ width: '100%', marginTop: 1 }}>
              <div className="ring-bar" style={{ height: 7 }}>
                <div
                  className="ring-fill"
                  style={{ width: `${progPct}%`, background: 'linear-gradient(90deg,#a8e62e,#5d9f1b)' }}
                />
              </div>
              <div style={{ fontSize: 8.5, fontWeight: 800, color: '#8a4f06', textAlign: 'center' }}>
                {totalLoad}/{f.level} · {f.timer.toFixed(1)}s{canAddMore ? ' (+1)' : ''}
              </div>
            </div>
          ) : (
            <div
              style={{
                fontSize: 9,
                fontWeight: 800,
                color: canTrigger ? '#1b5e20' : '#9b3a2e',
                whiteSpace: 'nowrap',
              }}
            >
              {canTrigger
                ? 'MAKE 1'
                : `Need ${ITEMS[missingInputs[0]].name}`}
            </div>
          )}
        </button>

        {/* Vertical side progress meter (classic Farm Frenzy style) */}
        {f.processing && (
          <div
            style={{
              position: 'absolute',
              right: -11,
              top: 8,
              bottom: 6,
              width: 7,
              borderRadius: 99,
              background: 'rgba(38, 22, 9, 0.72)',
              border: '1px solid rgba(255,255,255,0.65)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                width: '100%',
                height: `${progPct}%`,
                background: 'linear-gradient(180deg, #aeea00 0%, #43a047 100%)',
                transition: 'height 0.08s linear',
              }}
            />
          </div>
        )}

        {/* Larger Upgrade Pill with clear tooltip */}
        {upgCost !== null && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              act.upgradeFactory(fid);
            }}
            title={`Upgrade ${fDef.name} to Lv ${f.level + 1} (${nextMult})`}
            style={{
              position: 'absolute',
              top: -11,
              right: -8,
              background: money >= upgCost ? '#1565c0' : '#6d4c41',
              color: '#fff',
              fontSize: 9.5,
              fontWeight: 900,
              padding: '2px 7px',
              borderRadius: 99,
              border: '1.5px solid #fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.28)',
              zIndex: 6,
            }}
          >
            ↑${upgCost}
          </button>
        )}
      </div>
  );
}

function MillSlot({ fid, f, money, warehouse, act }) {
  const fDef = FACTORIES[fid];
  const missingInputs = fDef.inputs.filter((inp) => (warehouse[inp] || 0) <= 0);
  const totalLoad = (f.processing ? 1 : 0) + (f.queue || 0);
  const canAddMore = f.level > 0 && missingInputs.length === 0 && totalLoad < f.level;
  const progPct =
    f.processing && f.duration > 0
      ? Math.min(100, Math.max(0, ((f.duration - f.timer) / f.duration) * 100))
      : 0;

  let body;
  if (f.level === 0) {
    body = <MillBuildSign fid={fid} canBuy={money >= fDef.buildCost} act={act} />;
  } else if (!FACTORY_RIGS[fid]) {
    body = (
      <MillCard
        fid={fid}
        f={f}
        money={money}
        warehouse={warehouse}
        progPct={progPct}
        totalLoad={totalLoad}
        canAddMore={canAddMore}
        missingInputs={missingInputs}
        act={act}
      />
    );
  } else {
    body = (
      <>
        <Mill
          fid={fid}
          level={f.level}
          processing={f.processing}
          popping={!f.processing && f.popTimer > 0}
          totalLoad={totalLoad}
          canAddMore={canAddMore}
          missing={missingInputs.map((i) => ITEMS[i].name).join(' + ')}
          secondsLeft={f.processing ? Math.ceil(f.timer) : 0}
          canUpgrade={f.level < 3 && money >= fDef.upgradeCosts[f.level]}
          act={act}
        />
        {/* Progress meter with its queue slots stacked on top, in one column beside the mill */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 2.5,
            marginLeft: -2,
            zIndex: 5,
            pointerEvents: 'none',
          }}
        >
          {f.level > 1 &&
            Array.from({ length: f.level }, (_, qi) => (
              <span
                key={qi}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 99,
                  border: '1.5px solid #3f2814',
                  background: qi < totalLoad ? '#8bc34a' : 'rgba(255,255,255,0.82)',
                }}
              />
            ))}
          <MillMeter pct={Math.round(progPct / 2) * 2} running={f.processing} />
        </div>
      </>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: fDef.x,
        top: fDef.y,
        transform: 'translate(-50%, -50%)',
        zIndex: Z.building,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {body}
    </div>
  );
}

// --- Truck ------------------------------------------------------------------

const LABEL_PILL = {
  color: '#fff',
  fontSize: 10,
  fontWeight: 900,
  padding: '1px 7px',
  borderRadius: 99,
  border: '1.5px solid #fff',
  whiteSpace: 'nowrap',
};

// Farm truck parked right beside the Warehouse; clicking it (or the top-right City bar) opens Ship Products.
// Hidden completely while away delivering to the city (visible on the top-right City bar road instead).
const Truck = memo(function Truck({ status, level, popping, act }) {
  if (status !== 'idle') return null;
  return (
    <div
      onClick={act.openTruck}
      title="Market Truck — Click to ship goods to the city"
      style={{
        position: 'absolute',
        left: TRUCK_PARK.x,
        top: TRUCK_PARK.y,
        transform: 'translate(-50%, -50%)',
        zIndex: Z.building + 1,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minWidth: 78,
      }}
    >
      {/* Truck turned left-down facing away from the Warehouse, matching Farm Frenzy 2 */}
      <div
        className={popping ? 'factory-pop' : undefined}
        style={{ transform: 'rotate(-7deg)', transformOrigin: 'center center' }}
      >
        <TruckSprite size={84} facing={-1} driving={false} level={level} />
      </div>
    </div>
  );
});

// --- Cash upgrades for the truck and warehouse ----------------------------------

// Compact horizontal pill spots flanking the Truck (left) and Warehouse (right), matching Farm Frenzy 2.
const UPGRADE_SPOT = {
  truck: { left: 254, bottom: 10, width: 92 },
  warehouse: { left: 558, bottom: 10, width: 92 },
};

const UpgradePanel = memo(function UpgradePanel({ id, level, canAfford, buyable, scale, armKey, act }) {
  const def = SHOP_UPGRADES[id];
  const isMax = level >= def.maxLevel;
  const cost = isMax ? null : def.upgradeCosts?.[level];
  const px = (n, max) => Math.min(max, n / scale);
  const swallow = (e) => e.stopPropagation();
  return (
    <div
      className="upg-panel"
      onClick={swallow}
      onPointerDown={swallow}
      style={{
        ...UPGRADE_SPOT[id],
        zIndex: Z.foreground + 1,
        fontSize: Math.max(11, px(10.5, 13.5)),
        '--upg-h': `${Math.min(34, px(28, 34))}px`,
      }}
    >
      {isMax ? (
        <span className="upg-max">MAX</span>
      ) : (
        cost != null && buyable && (
          <BuyButton
            className="upg-buy"
            canBuy={canAfford}
            onBuy={id === 'truck' ? act.upgradeTruck : act.upgradeWarehouse}
            armKey={armKey}
            spaceBuys={false}
            title={`${canAfford ? 'Upgrade' : 'Not enough cash to upgrade'} ${def.name} to Lv ${level + 1} for $${cost}`}
          >
            <span aria-hidden="true">🔨</span>
            <span>{cost}</span>
            <span className="upg-coin-dot" aria-hidden="true" />
          </BuyButton>
        )
      )}
    </div>
  );
});

function truckPose(truck) {
  if (truck.status === 'idle') {
    return { progress: 0, totalLeft: 0 };
  }
  const going = truck.status === 'going';
  const legTime = truck.duration * 0.5;
  const p = legTime > 0 ? Math.min(1, Math.max(0, 1 - truck.timer / legTime)) : 1;
  // Road progress: 0 = godown left, 1 = city skyscrapers right (20s whole round trip at Lv 1)
  const progress = going ? p : 1 - p;
  const totalLeft = Math.ceil(going ? truck.timer + legTime : truck.timer);
  return { progress, totalLeft };
}

// --- Plane ------------------------------------------------------------------

// Takes off from the grass, crosses the sky, turns round and lands back on its stand.
function planePose(plane) {
  if (plane.status !== 'flying') return { x: PLANE_PARK.x, y: PLANE_PARK.y, alt: 0, bank: 0, facing: -1 };
  const p = plane.duration > 0 ? Math.min(1, Math.max(0, 1 - plane.timer / plane.duration)) : 1;
  const out = Math.sin(p * Math.PI);
  const climb = Math.min(1, out * 2.2);
  const alt = climb * climb * (3 - 2 * climb);
  const level = p > 0.2 && p < 0.8;
  return {
    x: PLANE_PARK.x - out * 570,
    y: PLANE_PARK.y - alt * 86 + (level ? Math.sin(p * Math.PI * 4) * 4 : 0),
    alt,
    bank: Math.round(Math.cos(p * Math.PI) * (1 - alt * 0.6) * 90) / 10,
    facing: p < 0.5 ? -1 : 1,
  };
}

const Plane = memo(function Plane({ x, y, alt, bank, facing, flying, label, act }) {
  const airborne = alt > 0.35;
  return (
    <>
      {/* Airborne ground shadow: slides out to lower-right and softens as the plane climbs (parked uses PlaneSprite shadow) */}
      {flying && (
        <Fx
          name="fx-plane-shadow"
          style={{
            left: -46,
            top: -9,
            width: 92,
            height: 18,
            zIndex: Z.planeShadow,
            transform: `translate(${(x + 8 + alt * 40).toFixed(1)}px, ${PLANE_PARK.y + 22 + alt * 14}px) scale(${(1 - alt * 0.25).toFixed(2)})`,
            transition: 'transform 0.1s linear',
          }}
        />
      )}
      <div
        onClick={flying ? undefined : act.openPlane}
        title="Cargo Plane — Import ingredients from town"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`,
          transition: flying ? 'transform 0.1s linear' : 'none',
          zIndex: Z.sky,
          pointerEvents: flying ? 'none' : 'auto',
          cursor: flying ? 'default' : 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative' }}>
          {flying && (
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, transform: `scaleX(${facing})`, pointerEvents: 'none' }}>
              {airborne ? (
                <>
                  <Fx name="fx-contrail" style={{ left: -150, top: 17, width: 156, height: 5 }} />
                  <Fx name="fx-contrail" style={{ left: -112, top: 25, width: 118, height: 3 }} />
                  <Fx name="fx-streak" style={{ left: -64, top: 6, '--len': '56px', '--t': '0.6s', animationIterationCount: 'infinite' }} />
                </>
              ) : (
                [0, 1].map((i) => (
                  <Fx
                    key={i}
                    name="fx-dust"
                    style={{ left: -8 - i * 14, top: 30, width: 24, height: 18, '--n': 'infinite', '--t': '0.6s', '--d': `${-i * 0.3}s` }}
                  />
                ))
              )}
            </div>
          )}
          <div style={{ position: 'relative' }}>
            <PlaneSprite size={82} facing={facing} flying={flying} bank={bank} />
          </div>
        </div>
        <div style={{ ...LABEL_PILL, background: flying ? '#b84a00' : '#1565c0', marginTop: -2, position: 'relative' }}>{label}</div>
      </div>
    </>
  );
});

// --- Dropped items ----------------------------------------------------------

// Screen-space direction of a kicked item, from the same arc the engine flies it along.
function kickAngle(it) {
  const u = Math.min(1, it.kickElapsed / it.kickDuration);
  const ease = 1.35 * Math.pow(1 - u, 0.35);
  const vx = (it.kickTargetX - it.kickStartX) * ease;
  const vy = (it.kickTargetY - it.kickStartY) * ease - (4 * it.kickArcHeight * (1 - 2 * u) - (it.kickStartZ || 0));
  return Math.atan2(vy, vx);
}

const Item = memo(function Item({ uid, itemId, x, y, z, isImport, kicked, spin, heading, streakKey, blinking, act }) {
  const def = ITEMS[itemId];
  const isBear = def.category === 'bear';
  const box = isBear ? 58 : 52;
  const lift = Math.max(0.45, 1 - z / 160);
  const parachuting = isImport && z > 20 && !kicked;
  let backing = 'radial-gradient(circle, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.22) 55%, rgba(255,255,255,0) 74%)';
  if (kicked) {
    backing = 'radial-gradient(circle, rgba(255,243,176,0.8) 0%, rgba(255,224,102,0.5) 55%, rgba(255,224,102,0) 72%)';
  } else if (isImport) {
    backing = 'rgba(129, 212, 250, 0.55)';
  } else if (LOW_CONTRAST_ITEMS.has(itemId)) {
    // Pale yellow goods get a white disc with a dark amber rim so they stand off the sand
    backing = 'radial-gradient(circle, rgba(255,255,255,0.97) 0 48%, rgba(146,78,8,0.85) 51% 56%, rgba(146,78,8,0) 61%)';
  }
  return (
    <>
      <Fx
        name="fx-ground-shadow"
        style={{
          left: x - (isBear ? 22 : 15) + z * 0.12,
          top: y + (isBear ? 12 : 9),
          width: isBear ? 52 : 38,
          height: isBear ? 16 : 12,
          transform: `scale(${lift.toFixed(2)})`,
          opacity: Math.max(0.4, 1 - z / 140),
          zIndex: 18,
        }}
      />
      {kicked && (
        <Fx
          key={streakKey}
          name="fx-streak"
          style={{
            left: x - Math.cos(heading) * 62,
            top: y - z - Math.sin(heading) * 62 - 2,
            zIndex: Z.sky - 1,
            '--angle': `${Math.round((heading * 180) / Math.PI)}deg`,
            '--len': '56px',
          }}
        />
      )}
      <button
        onPointerDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
          act.collect(uid, x, y - z);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            act.collectByKey(uid);
          }
        }}
        title={`${def.name} ($${def.sell}) — Click to collect`}
        style={{
          position: 'absolute',
          left: x,
          top: y - z,
          width: box,
          height: box,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate(-50%, -50%)${kicked ? ` rotate(${spin}deg) scale(1.06)` : ''}`,
          background: backing,
          border: isImport && !kicked ? '2px solid #0288d1' : 'none',
          borderRadius: 99,
          padding: 0,
          zIndex: kicked ? Z.sky : Z.item,
          opacity: blinking ? 0.4 : 1,
          touchAction: 'manipulation',
        }}
      >
        {parachuting && (
          <div style={{ fontSize: 16, position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>🪂</div>
        )}
        <ItemIcon id={itemId} size={isBear ? 42 : 34} />
      </button>
    </>
  );
});

// --- Floating labels --------------------------------------------------------

// Gives each new label a free row above any label already near it, and keeps that row for its whole life.
function placeFloats(floats, rows) {
  const live = new Set(floats.map((fl) => fl.id));
  for (const id of rows.keys()) if (!live.has(id)) rows.delete(id);
  for (const fl of floats) {
    if (rows.has(fl.id)) continue;
    const x = Math.max(96, Math.min(904, fl.x));
    let y = Math.max(76, Math.min(556, fl.y));
    const others = [...rows.values()];
    for (let tries = 0; tries < 4 && others.some((o) => Math.abs(o.x - x) < 120 && Math.abs(o.y - y) < 20); tries++) y -= 20;
    rows.set(fl.id, { x, y: Math.max(40, y) });
  }
  return rows;
}

export default function GameBoard({
  state,
  isPaused = false,
  isManuallyPaused,
  onResume,
  onWater,
  onRefillWell,
  onCollectItem,
  onClickBear,
  onClickFactory,
  onUpgradeFactory,
  onOpenTruck,
  onOpenPlane,
  onOpenWarehouse,
  truckLevel = state.upgrades?.truck ?? 1,
  warehouseLevel = state.upgrades?.warehouse ?? 1,
  onUpgradeTruck,
  onUpgradeWarehouse,
}) {
  const outerRef = useRef(null);
  const frameRef = useRef(null);
  const lastCollectRef = useRef({ x: -999, y: -999, ts: 0 });
  const [fit, setFit] = useState({ scale: 1, width: 1000, height: 600 });

  // Measure un-rotated layout size so CSS auto-landscape 90deg rotation never breaks framing or taps!
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        const s = Math.min(w / PLAY_AREA.width, h / PLAY_AREA.height);
        setFit({
          scale: s,
          width: Math.floor(PLAY_AREA.width * s),
          height: Math.floor(PLAY_AREA.height * s),
        });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  const scale = fit.scale;

  const handleMeadowClick = (e) => {
    const el = frameRef.current;
    const rect = el.getBoundingClientRect();
    const isRotated = Boolean(el.closest('.auto-landscape'));
    const x = isRotated
      ? ((e.clientY - rect.top) / rect.height) * PLAY_AREA.width
      : ((e.clientX - rect.left) / rect.width) * PLAY_AREA.width;
    const y = isRotated
      ? ((rect.right - e.clientX) / rect.width) * PLAY_AREA.height
      : ((e.clientY - rect.top) / rect.height) * PLAY_AREA.height;

    // Smart tap forgiveness: only collect a nearby ground item if it actually fits in the warehouse;
    // otherwise let the tap water the meadow so a full store never starves the animals!
    const warehouseUsedNow = getWarehouseUsed(state.warehouse);
    let nearestItem = null;
    let bestD = 46;
    for (const it of state.items) {
      if (it.kicked) continue;
      const def = ITEMS[it.itemId];
      if (!def || warehouseUsedNow + def.size > state.warehouseCap) continue;
      const iy = it.y - (it.z || 0);
      const d = Math.hypot(x - it.x, y - iy);
      if (d <= bestD) {
        bestD = d;
        nearestItem = it;
      }
    }
    if (nearestItem) {
      lastCollectRef.current = { x: nearestItem.x, y: nearestItem.y - (nearestItem.z || 0), ts: performance.now() };
      onCollectItem(nearestItem.uid);
      return;
    }

    // Ignore accidental double-tap on the spot of a just-collected item (prevents wasting water!)
    const lc = lastCollectRef.current;
    if (performance.now() - lc.ts < 320 && Math.hypot(x - lc.x, y - lc.y) < 42) {
      return;
    }

    onWater(x, y);
  };

  // One stable set of handlers for the memoised parts below; it always calls the latest props.
  const latestRef = useRef(null);
  latestRef.current = {
    handleMeadowClick, onRefillWell, onCollectItem, onClickFactory, onUpgradeFactory, onOpenTruck, onOpenPlane, onOpenWarehouse,
    onUpgradeTruck, onUpgradeWarehouse,
  };
  const actRef = useRef(null);
  if (!actRef.current) {
    actRef.current = {
      meadow: (e) => latestRef.current.handleMeadowClick(e),
      refillWell: () => latestRef.current.onRefillWell(),
      clickFactory: (fid) => latestRef.current.onClickFactory(fid),
      upgradeFactory: (fid) => latestRef.current.onUpgradeFactory(fid),
      openTruck: () => latestRef.current.onOpenTruck(),
      openPlane: () => latestRef.current.onOpenPlane(),
      openWarehouse: () => latestRef.current.onOpenWarehouse(),
      upgradeTruck: () => latestRef.current.onUpgradeTruck(),
      upgradeWarehouse: () => latestRef.current.onUpgradeWarehouse(),
      collectByKey: (uid) => latestRef.current.onCollectItem(uid),
      collect: (uid, x, y) => {
        lastCollectRef.current = { x, y, ts: performance.now() };
        latestRef.current.onCollectItem(uid);
      },
    };
  }
  const act = actRef.current;

  const m = PLAY_AREA.meadow;
  const wellFillProgress =
    state.wellRefilling && state.wellRefillDuration > 0
      ? Math.min(1, Math.max(0, 1 - state.wellRefillTimer / state.wellRefillDuration))
      : 0;
  const displayedWater = state.wellRefilling
    ? state.wellStartWater + (state.maxWater - state.wellStartWater) * wellFillProgress
    : state.water;
  const waterPct = state.maxWater > 0
    ? Math.min(100, Math.max(0, (displayedWater / state.maxWater) * 100))
    : 0;

  // The well splashes while it refills and for a moment after each watering tap.
  const splashRef = useRef({ level: state.level, until: 0 });
  if (splashRef.current.level !== state.level || splashRef.current.until > state.elapsed + 2) {
    splashRef.current = { level: state.level, until: 0 };
  }
  if (state.wellRefilling || state.effects.ripples.length > 0) splashRef.current.until = state.elapsed + 0.9;
  const watering = splashRef.current.until > state.elapsed;

  const doShake = !state.paused && state.effects.shake > 0;
  const shakeX = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;
  const shakeY = doShake ? (Math.random() - 0.5) * state.effects.shake * 2 : 0;

  const truck = truckPose(state.truck);
  const plane = planePose(state.plane);
  const isFlying = state.plane.status === 'flying';
  const floatRowsRef = useRef(new Map());
  const floatRows = placeFloats(state.effects.floats, floatRowsRef.current);

  return (
    <div ref={outerRef} className="stage-outer">
      <div
        ref={frameRef}
        className="stage-frame"
        style={{
          width: fit.width,
          height: fit.height,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <div
          className={`stage-inner ${isPaused || state.paused ? 'stage-paused' : ''}`}
          style={{
            transform: `scale(${scale})`,
          }}
        >
          <Scenery />
          <Atmosphere sunshower={isSunshower(state.elapsed)} />

          <GrassGrid
            levels={state.grass.map((val) => Math.ceil(val / 3) * 3).join(',')}
            refilling={state.wellRefilling}
            act={act}
          />

          {/* Water Ripples */}
          {state.effects.ripples.map((rp) => (
            <div
              key={rp.id}
              className="water-ripple"
              style={{ left: rp.x, top: rp.y }}
            />
          ))}

          {/* Running Dust Puffs & Eating Grass Crumbs */}
          {(state.effects.puffs || []).map((pf) => (
            <Fx
              key={pf.id}
              name="fx-dust"
              style={{
                left: pf.x - pf.size / 2,
                top: pf.y - pf.size / 2,
                width: pf.size,
                height: pf.size,
                borderRadius: '50%',
                background: pf.color,
                zIndex: Z.groundLight,
                '--t': '0.45s',
              }}
            />
          ))}

          <Well
            water={state.water}
            maxWater={state.maxWater}
            waterPct={Math.round(waterPct)}
            refilling={state.wellRefilling}
            autoWater={state.autoWater}
            refillCost={state.refillCost}
            watering={watering}
            act={act}
          />

          <Store
            stockKey={Object.entries(state.warehouse)
              .filter(([itemId, count]) => ITEMS[itemId] && count > 0)
              .map((entry) => entry.join(':'))
              .join(',')}
            used={getWarehouseUsed(state.warehouse)}
            cap={state.warehouseCap}
            level={warehouseLevel}
            popping={state.warehousePopTimer > 0}
            act={act}
          />

          <CityRoadWidget
            status={state.truck.status}
            progress={truck.progress}
            duration={state.truck.duration}
            pendingCash={state.truck.pendingCash}
            totalLeft={truck.totalLeft}
            money={state.money}
            act={act}
          />
          <Truck
            status={state.truck.status}
            totalLeft={truck.totalLeft}
            pendingCash={state.truck.pendingCash}
            level={truckLevel}
            popping={state.truck.popTimer > 0}
            act={act}
          />

          <UpgradePanel
            id="truck"
            level={truckLevel}
            canAfford={state.money >= SHOP_UPGRADES.truck.upgradeCosts?.[truckLevel]}
            buyable={Boolean(onUpgradeTruck)}
            scale={scale}
            armKey={isPaused}
            act={act}
          />
          <UpgradePanel
            id="warehouse"
            level={warehouseLevel}
            canAfford={state.money >= SHOP_UPGRADES.warehouse.upgradeCosts?.[warehouseLevel]}
            buyable={Boolean(onUpgradeWarehouse)}
            scale={scale}
            armKey={isPaused}
            act={act}
          />

          {state.level.allowedImports.length > 0 && (
            <Plane
              {...plane}
              flying={isFlying}
              label={isFlying ? `FLYING (${Math.ceil(state.plane.timer)}s)` : 'ORDER PLANE'}
              act={act}
            />
          )}

          {/* Mills around the meadow perimeter */}
          {FACTORY_ORDER.map((fid) => {
            const f = state.factories[fid];
            if (f.level === 0 && !state.level.allowedFactories.includes(fid)) return null;
            return <MillSlot key={fid} fid={fid} f={f} money={state.money} warehouse={state.warehouse} act={act} />;
          })}

          {/* Collectible items on the ground, plus kicked items flying into the store */}
          {state.items.map((it) => (
            <Item
              key={it.uid}
              uid={it.uid}
              itemId={it.itemId}
              x={it.x}
              y={it.y}
              z={Math.round((it.z || 0) * 10) / 10}
              isImport={Boolean(it.isImport)}
              kicked={Boolean(it.kicked)}
              spin={it.kicked ? Math.round(it.kickAngle || 0) : 0}
              heading={it.kicked ? kickAngle(it) : 0}
              streakKey={it.kicked ? Math.floor(it.kickElapsed / 0.12) : 0}
              blinking={!it.kicked && it.life < 6 && Math.floor(it.life * 6) % 2 === 0}
              act={act}
            />
          ))}

          {/* Animals (z-index 8..14 safely beneath foreground buildings!) */}
          {state.animals.map((a) => {
            const def = ANIMALS[a.type];
            const hungry = def.role === 'producer' && a.hunger < 38;
            const zBand = 8 + Math.min(6, Math.max(0, Math.floor(((a.y - m.y) / m.h) * 6)));
            const phase = a.walkPhase || 0;
            const animState = a.stunTimer > 0 ? 'stun' : (a.animState || 'walk');
            const kickPhase = a.kickTimer > 0 ? Math.max(0, Math.min(1, 1 - a.kickTimer / 0.36)) : 0;
            const barkPhase = a.barkAnimTimer > 0 ? Math.max(0, Math.min(1, 1 - a.barkAnimTimer / 0.36)) : 0;
            const dir = a.dir || (a.facing >= 0 ? 'right' : 'left');
            const turnPop = a.turnTimer > 0 ? Math.sin((a.turnTimer / 0.22) * Math.PI) : 0;
            const hasMultiDir = MULTI_DIR_ANIMALS.has(a.type);
            const flipX = hasMultiDir && (dir === 'up' || dir === 'down') ? 1 : a.facing;
            // Subtle smooth perspective turn glide instead of a harsh bounce pop
            const turnScaleX = 1 - turnPop * 0.11;
            const turnScaleY = 1 + turnPop * 0.02;
            const isMoving = animState === 'walk' || animState === 'run';
            const hopAmp = animState === 'run' ? 9 : animState === 'walk' ? 5 : 0;
            const hopY = isMoving ? Math.abs(Math.sin(phase)) * hopAmp : 0;
            const strideTilt = isMoving
              ? Math.sin(phase) * (animState === 'run' ? 6.5 : 4) + (animState === 'run' ? 4 : 0)
              : 0;
            // Squash on landing (sin near 0), stretch slightly at apex (sin near 1)
            const bounceNorm = hopAmp > 0 ? hopY / hopAmp : 0;
            const sx = isMoving ? 1 + (0.5 - bounceNorm) * (animState === 'run' ? 0.14 : 0.08) : 1;
            const sy = isMoving ? 1 - (0.5 - bounceNorm) * (animState === 'run' ? 0.14 : 0.08) : 1;
            const innerAnim =
              a.producePopTimer > 0
                ? 'animalProducePop 0.42s ease-out'
                : animState === 'eat'
                ? 'animalEatPeck 0.46s ease-in-out infinite'
                : animState === 'idle'
                ? 'animalIdleBreathe 2.1s ease-in-out infinite'
                : 'none';
            const isSprinting = animState === 'run' && SPRINTERS.has(a.type);
            return (
              <div
                key={a.uid}
                className={isSprinting ? 'is-running' : undefined}
                style={{
                  position: 'absolute',
                  left: a.x,
                  top: a.y,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  zIndex: zBand,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {hungry && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: 12,
                      fontWeight: 900,
                      color: '#fff',
                      background: '#d32f2f',
                      borderRadius: 99,
                      padding: '0 6px',
                      border: '1.5px solid #fff',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
                      zIndex: 4,
                      lineHeight: 1.25,
                      pointerEvents: 'none',
                    }}
                  >
                    !
                  </div>
                )}
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {/* Outer div flips facing (except vertical front/back views) + smooth squash pulse on turn. AnimalSprite draws its own contact shadow and hungry glow */}
                  <div
                    style={{
                      transform: `scaleX(${flipX}) scale(${turnScaleX.toFixed(3)}, ${turnScaleY.toFixed(3)})`,
                      transformOrigin: 'center bottom',
                      opacity: a.stunTimer > 0 ? 0.65 : 1,
                    }}
                  >
                    {ANIMAL_RIGS[a.type] ? (
                      <AnimalSprite
                        type={a.type}
                        size={def.size}
                        hungry={hungry}
                        animState={animState}
                        walkPhase={phase}
                        kickPhase={kickPhase}
                        barkPhase={barkPhase}
                        producePop={a.producePopTimer > 0}
                        dir={dir}
                        grounded
                      />
                    ) : (
                      <div
                        style={{
                          transform: isMoving
                            ? `translateY(${-hopY.toFixed(1)}px) rotate(${strideTilt.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
                            : 'none',
                          transformOrigin: 'center bottom',
                        }}
                      >
                        <div style={{ animation: innerAnim, transformOrigin: 'center bottom' }}>
                          <AnimalSprite type={a.type} size={def.size} hungry={hungry} grounded />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {def.role === 'producer' && (
                  <div className="ring-bar" style={{ width: 32, height: 4, marginTop: -2, zIndex: 2 }}>
                    <div
                      className="ring-fill"
                      style={{
                        width: `${a.hunger}%`,
                        background: a.hunger > 45 ? '#66bb6a' : a.hunger > 22 ? '#ffca28' : '#ef5350',
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}

          {/* Active Bears */}
          {state.bears.map((b) => {
            const bDef = BEAR_TYPES[b.type];
            const pct = Math.min(100, (b.cageProgress / bDef.clicksToCage) * 100);
            const progLabel = Number.isInteger(b.cageProgress)
              ? b.cageProgress
              : b.cageProgress.toFixed(1);
            return (
              <button
                key={b.uid}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onClickBear(b.uid);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    onClickBear(b.uid);
                  }
                }}
                title={b.state === 'falling' ? `${bDef.name} incoming!` : `Tap rapidly to cage ${bDef.name}!`}
                style={{
                  position: 'absolute',
                  left: b.x,
                  top: b.y - b.dropZ,
                  transform: 'translate(-50%, -50%)',
                  background: 'transparent',
                  padding: 0,
                  zIndex: 55,
                  cursor: b.state === 'roaming' ? 'crosshair' : 'default',
                  animation: b.shakeTimer > 0 ? 'bearShake 0.2s linear' : 'none',
                }}
              >
                {b.state === 'falling' && (
                  <div style={{ fontSize: 18, marginBottom: -8, textAlign: 'center' }}>🪂</div>
                )}
                <div style={{ transform: `scaleX(${b.facing})` }}>
                  <BearSprite
                    type={b.type}
                    size={60}
                    facing={b.facing}
                    walkPhase={b.walkPhase || 0}
                    state={b.state}
                    landSquash={b.landSquashTimer || 0}
                  />
                </div>
                {b.state !== 'falling' && (
                  <div
                    style={{
                      background: 'rgba(30,10,10,0.88)',
                      borderRadius: 99,
                      padding: '2px 5px',
                      border: '1.5px solid #ff8a80',
                      marginTop: -6,
                      minWidth: 66,
                    }}
                  >
                    <div className="ring-bar" style={{ height: 6 }}>
                      <div
                        className="ring-fill"
                        style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#ffd54f,#66bb6a)' }}
                      />
                    </div>
                    <div style={{ fontSize: 8.5, fontWeight: 900, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap' }}>
                      {`TAP! ${progLabel}/${bDef.clicksToCage}`}
                    </div>
                  </div>
                )}
              </button>
            );
          })}

          {/* Floating texts: clamped inside the stage and stacked so labels never cover each other */}
          {state.effects.floats.map((fl) => {
            const spot = floatRows.get(fl.id);
            return (
              <div
                key={fl.id}
                className="floating-text"
                style={{ left: spot.x, top: spot.y, color: fl.color }}
              >
                {fl.text}
              </div>
            );
          })}

          {/* Pause Overlay when manually paused via Space or Pause button */}
          {isManuallyPaused && (
            <div
              onClick={onResume}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(24, 15, 6, 0.52)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 120,
                cursor: 'pointer',
              }}
            >
              <div className="parchment-panel" style={{ padding: '22px 38px', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#46250b' }}>⏸ PAUSED</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#6b4c2e', marginTop: 6 }}>
                  Press Space or click anywhere to resume
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
