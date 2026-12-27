import React from 'react';
import { LEVELS, ENDLESS_LEVEL } from '../game/data.js';
import { AnimalSprite, StarIcon, MedalBadge, ItemIcon } from './Icons.jsx';

export default function TitleScreen({
  progress,
  stars,
  onStartLevel,
  onOpenShop,
  onOpenBlueprint,
  onResetProgress,
}) {
  return (
    <div className="title-screen">
      <div className="title-header">
        <div className="brand-badge">
          <div style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.28))' }}>
            <AnimalSprite type="chicken" size={58} />
          </div>
          <div>
            <h1 className="brand-title">FARM FRENCY 2</h1>
            <span className="brand-sub">React + Vite Edition · 4 Production Chains · 12 Levels</span>
          </div>
        </div>

        <div className="title-actions">
          <div className="wood-panel star-pill">
            <StarIcon size={20} /> {stars} Stars
          </div>
          <button className="btn-gold" style={{ padding: '9px 15px', fontSize: 14 }} onClick={onOpenShop}>
            ★ Upgrades Shop
          </button>
          <button className="btn-blue" style={{ padding: '9px 15px', fontSize: 14 }} onClick={onOpenBlueprint}>
            📐 Blueprint
          </button>
        </div>
      </div>

      <div className="map-wrapper">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ color: '#fffde7', fontWeight: 900, fontSize: 17, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
            Campaign Map — Click a level to play!
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(54,30,10,0.5)', padding: '4px 10px', borderRadius: 99 }}>
            <ItemIcon id="egg" size={20} />
            <ItemIcon id="cake" size={20} />
            <ItemIcon id="bacon" size={20} />
            <ItemIcon id="cheese" size={20} />
            <ItemIcon id="costume" size={20} />
          </div>
        </div>

        <div className="level-grid">
          {LEVELS.map((lvl) => {
            const info = progress.levels[lvl.id];
            const unlocked = lvl.id === 1 || Boolean(progress.levels[lvl.id - 1]?.medal) || true;
            // All levels unlocked for easy exploration & testing, while displaying medals/stars!
            const medal = info?.medal;
            const medalCount = medal === 'gold' ? 3 : medal === 'silver' ? 2 : medal === 'bronze' ? 1 : 0;
            return (
              <button
                key={lvl.id}
                className={`level-card ${!unlocked ? 'locked' : ''} ${medal === 'gold' ? 'gold' : ''}`}
                disabled={!unlocked}
                onClick={() => onStartLevel(lvl)}
              >
                <div className="level-card-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div className="level-num">{lvl.id}</div>
                    <div className="level-name">{lvl.name}</div>
                  </div>
                  {medal && <MedalBadge medal={medal} size={24} />}
                </div>
                <div className="level-sub">{lvl.subtitle}</div>
                <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                  <div className="medal-row">
                    {[0, 1, 2].map((i) => (
                      <StarIcon key={i} size={15} filled={i < medalCount} />
                    ))}
                  </div>
                  <span style={{ fontSize: 10.5, fontWeight: 800, color: '#2f6b24' }}>
                    Gold ≤ {Math.floor(lvl.goldTime / 60)}:{(lvl.goldTime % 60).toString().padStart(2, '0')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="map-footer">
          <button
            className="btn-green"
            style={{ padding: '11px 22px', fontSize: 16 }}
            onClick={() => onStartLevel(ENDLESS_LEVEL)}
          >
            ∞ Play Endless Meadow
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: '#f3ffe6', textShadow: '0 1px 2px rgba(0,0,0,0.35)' }}>
              Tip: Water grass → Collect goods → Run factories → Sell via truck!
            </span>
            <button
              className="btn-red"
              style={{ padding: '6px 12px', fontSize: 11.5 }}
              onClick={onResetProgress}
            >
              Reset Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
