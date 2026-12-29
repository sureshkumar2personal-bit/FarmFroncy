import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  LEVELS,
  ITEMS,
  ANIMALS,
  SHOP_UPGRADES,
  formatMoney,
  formatTime,
} from './game/data.js';
import {
  createInitialGameState,
  stepGame,
  waterGround,
  refillWell,
  buyAnimal,
  collectItem,
  clickBear,
  buildOrTriggerFactory,
  upgradeFactory,
  sendTruck,
  sendPlane,
  getGoalProgress,
} from './game/engine.js';
import { setMuted, isMuted, sfx } from './game/sound.js';
import TitleScreen from './components/TitleScreen.jsx';
import GameBoard from './components/GameBoard.jsx';
import {
  TruckModal,
  PlaneModal,
  ShopModal,
  BlueprintModal,
  LevelEndModal,
} from './components/Modals.jsx';
import { AnimalSprite, ItemIcon } from './components/Icons.jsx';

const SAVE_KEY = 'farm_frency_2_save_v1';

const DEFAULT_SAVE = {
  stars: 2, // Start with 2 bonus stars so players can try the Shop early!
  upgrades: {
    well: 1,
    warehouse: 1,
    truck: 1,
    plane: 1,
    cage: 1,
  },
  levels: {},
};

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw);
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      upgrades: { ...DEFAULT_SAVE.upgrades, ...(parsed.upgrades || {}) },
      levels: parsed.levels || {},
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export default function App() {
  const [save, setSave] = useState(loadSave);
  const [screen, setScreen] = useState('map'); // 'map' | 'game'
  const [modal, setModal] = useState(null); // 'truck' | 'plane' | 'shop' | 'blueprint' | null
  const [muted, setMutedState] = useState(isMuted());
  const [manualPaused, setManualPaused] = useState(false);
  const [lastEarnedStars, setLastEarnedStars] = useState(0);

  // Live simulation stored in ref for smooth 60fps updates; tick triggers lightweight UI re-renders.
  const gameRef = useRef(null);
  const saveRef = useRef(save);
  const [, setTick] = useState(0);
  const handledWinRef = useRef(false);

  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  const persistSave = useCallback((nextOrUpdater) => {
    setSave((prev) => {
      const next = typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : nextOrUpdater;
      saveRef.current = next;
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const forceRender = useCallback(() => setTick((t) => t + 1), []);

  const startLevel = useCallback(
    (level) => {
      sfx.click();
      gameRef.current = createInitialGameState(level, saveRef.current.upgrades);
      handledWinRef.current = false;
      setLastEarnedStars(0);
      setManualPaused(false);
      setModal(null);
      setScreen('game');
      forceRender();
    },
    [forceRender]
  );

  // Keep simulation paused whenever manually paused OR a modal is open
  useEffect(() => {
    if (gameRef.current) {
      gameRef.current.paused = manualPaused || Boolean(modal);
    }
  }, [manualPaused, modal]);

  // Main requestAnimationFrame game loop (20Hz UI sync, zero churn on save changes)
  useEffect(() => {
    if (screen !== 'game') return;
    let rafId;
    let lastTs = performance.now();
    let accum = 0;

    const loop = (now) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      accum += dt;

      const st = gameRef.current;
      if (st && accum >= 0.05) {
        const wasPlaying = st.status === 'playing' && !st.paused;
        stepGame(st, accum);
        accum = 0;

        // Award stars once on level victory
        if (st.status === 'won' && !handledWinRef.current && !st.level.isEndless) {
          handledWinRef.current = true;
          const lvlId = st.level.id;
          const medal = st.medal;
          const elapsed = st.elapsed;
          const medalRank = medal === 'gold' ? 3 : medal === 'silver' ? 2 : 1;

          persistSave((prev) => {
            const prevMedal = prev.levels[lvlId]?.medal;
            const prevRank = prevMedal === 'gold' ? 3 : prevMedal === 'silver' ? 2 : prevMedal === 'bronze' ? 1 : 0;
            const deltaStars = Math.max(0, medalRank - prevRank);
            setLastEarnedStars(deltaStars);
            return {
              ...prev,
              stars: prev.stars + deltaStars,
              levels: {
                ...prev.levels,
                [lvlId]: {
                  medal: medalRank >= prevRank ? medal : prevMedal,
                  bestTime: Math.min(prev.levels[lvlId]?.bestTime || Infinity, elapsed),
                },
              },
            };
          });
        }

        if (wasPlaying) forceRender();
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [screen, persistSave, forceRender]);

  // Keyboard shortcuts (Escape closes modal, Space toggles manual pause, M toggles mute)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && modal) setModal(null);
      if (e.key === 'm' || e.key === 'M') {
        setMutedState((prev) => {
          setMuted(!prev);
          return !prev;
        });
      }
      if (e.key === ' ' && screen === 'game' && !modal && gameRef.current?.status === 'playing') {
        e.preventDefault();
        setManualPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, screen]);

  const handleBuyUpgrade = (id) => {
    const def = SHOP_UPGRADES[id];
    persistSave((prev) => {
      const cur = prev.upgrades[id] || 1;
      if (cur >= def.maxLevel) return prev;
      const cost = def.starCosts[cur];
      if (prev.stars < cost) return prev;
      sfx.upgrade();
      return {
        ...prev,
        stars: prev.stars - cost,
        upgrades: { ...prev.upgrades, [id]: cur + 1 },
      };
    });
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  const handleResetSave = () => {
    if (window.confirm('Reset all medals, stars, and shop upgrades?')) {
      persistSave(DEFAULT_SAVE);
    }
  };

  // --- MAP SCREEN ---
  if (screen === 'map' || !gameRef.current) {
    return (
      <div className="app-shell">
        <TitleScreen
          progress={save}
          stars={save.stars}
          onStartLevel={startLevel}
          onOpenShop={() => { sfx.click(); setModal('shop'); }}
          onOpenBlueprint={() => { sfx.click(); setModal('blueprint'); }}
          onResetProgress={handleResetSave}
        />
        {modal === 'shop' && (
          <ShopModal
            stars={save.stars}
            upgrades={save.upgrades}
            onBuyUpgrade={handleBuyUpgrade}
            onClose={() => setModal(null)}
          />
        )}
        {modal === 'blueprint' && (
          <BlueprintModal onClose={() => setModal(null)} />
        )}
      </div>
    );
  }

  // --- GAME SCREEN ---
  const st = gameRef.current;
  const currentIdx = LEVELS.findIndex((l) => l.id === st.level.id);
  const nextLevel = currentIdx >= 0 && currentIdx < LEVELS.length - 1 ? LEVELS[currentIdx + 1] : null;
  const medalHint =
    st.elapsed <= st.level.goldTime
      ? { label: 'GOLD PACE', color: '#ffe35c' }
      : st.elapsed <= st.level.silverTime
      ? { label: 'SILVER PACE', color: '#e2e8f0' }
      : { label: 'BRONZE PACE', color: '#f0b27a' };

  return (
    <div className="game-layout">
      {/* Top HUD */}
      <div className="wood-panel hud-bar">
        <div className="hud-group animal-buy-group">
          {(st.level.allowedAnimals || []).map((type) => {
            const def = ANIMALS[type];
            const canAfford = st.money >= def.cost;
            return (
              <button
                key={type}
                className={`animal-buy-btn ${!canAfford ? 'cant-afford' : ''}`}
                title={`${def.name} — ${def.hint} ($${def.cost})`}
                onClick={() => {
                  buyAnimal(st, type);
                  forceRender();
                }}
              >
                <AnimalSprite type={type} size={32} />
                <span className="price-tag">${def.cost}</span>
              </button>
            );
          })}
        </div>

        <div className="hud-group">
          <div className="money-box">
            <div className="money-label">Cash</div>
            <div className="money-val">{formatMoney(st.money)}</div>
          </div>

          <div className="timer-box">
            <div className="timer-val">{formatTime(st.elapsed)}</div>
            {!st.level.isEndless ? (
              <div className="timer-medal" style={{ color: medalHint.color }}>
                {medalHint.label}
              </div>
            ) : (
              <div className="timer-medal" style={{ color: '#9df363' }}>ENDLESS</div>
            )}
          </div>

          <button
            className="btn-green"
            style={{ padding: '7px 10px', fontSize: 12.5 }}
            title="Pause / Resume (Space)"
            onClick={() => setManualPaused((p) => !p)}
          >
            {manualPaused ? '▶ Resume' : '⏸ Pause'}
          </button>

          <button
            className="btn-blue"
            style={{ padding: '7px 10px', fontSize: 12.5 }}
            title="Blueprint / Recipes"
            onClick={() => { sfx.click(); setModal('blueprint'); }}
          >
            📐 Chains
          </button>

          <button
            className="btn-gold"
            style={{ padding: '7px 10px', fontSize: 13 }}
            title="Toggle Sound (M)"
            onClick={handleToggleMute}
          >
            {muted ? '🔇' : '🔊'}
          </button>

          <button
            className="btn-red"
            style={{ padding: '7px 11px', fontSize: 12.5 }}
            onClick={() => { sfx.click(); setManualPaused(false); setModal(null); setScreen('map'); }}
          >
            Map
          </button>
        </div>
      </div>

      {/* Main Playable Farm Stage */}
      <GameBoard
        state={st}
        isManuallyPaused={manualPaused && !modal && st.status === 'playing'}
        onResume={() => setManualPaused(false)}
        onWater={(x, y) => { waterGround(st, x, y); forceRender(); }}
        onRefillWell={() => { refillWell(st); forceRender(); }}
        onCollectItem={(id) => { collectItem(st, id); forceRender(); }}
        onClickBear={(id) => { clickBear(st, id); forceRender(); }}
        onClickFactory={(fid) => { buildOrTriggerFactory(st, fid); forceRender(); }}
        onUpgradeFactory={(fid) => { upgradeFactory(st, fid); forceRender(); }}
        onOpenTruck={() => { sfx.click(); setModal('truck'); }}
        onOpenPlane={() => { sfx.click(); setModal('plane'); }}
        onOpenWarehouse={() => { sfx.click(); setModal('truck'); }}
      />

      {/* Bottom Bar: Level Goals + Quick Warehouse Chips */}
      <div className="wood-panel bottom-bar">
        <div className="goals-strip">
          <span style={{ fontSize: 12, fontWeight: 900, color: '#ffe35c', marginRight: 2 }}>
            {st.level.isEndless ? '∞ ' : `LV ${st.level.id}: `}{st.level.name}
          </span>
          {st.level.goals.map((g, idx) => {
            const prog = getGoalProgress(st, g);
            return (
              <div key={idx} className={`goal-pill ${prog.done ? 'done' : ''}`}>
                {g.type === 'collect' && <ItemIcon id={g.item} size={20} />}
                {g.type === 'money' && <span>💰</span>}
                {g.type === 'catchBear' && <span>🐻</span>}
                <span>
                  {g.type === 'money' ? formatMoney(prog.current) : prog.current}/
                  {g.type === 'money' ? formatMoney(prog.target) : prog.target}
                </span>
                {prog.done && <span>✓</span>}
              </div>
            );
          })}
        </div>

        <div className="storage-strip">
          {Object.entries(st.warehouse).filter(([, c]) => c > 0).length === 0 ? (
            <span style={{ fontSize: 11.5, color: '#ebd2a8', fontWeight: 700 }}>
              Warehouse empty
            </span>
          ) : (
            Object.entries(st.warehouse)
              .filter(([, c]) => c > 0)
              .map(([id, c]) => (
                <div key={id} className="inv-chip" title={ITEMS[id]?.name}>
                  <ItemIcon id={id} size={18} />
                  <span>×{c}</span>
                </div>
              ))
          )}
        </div>
      </div>

      {/* Modals */}
      {modal === 'truck' && (
        <TruckModal
          state={st}
          onSend={(cargo, animalCargo) => {
            const ok = sendTruck(st, cargo, animalCargo);
            forceRender();
            return ok;
          }}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'plane' && (
        <PlaneModal
          state={st}
          onSend={(order) => {
            const ok = sendPlane(st, order);
            forceRender();
            return ok;
          }}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'blueprint' && (
        <BlueprintModal onClose={() => setModal(null)} />
      )}

      {(st.status === 'won' || st.status === 'lost') && (
        <LevelEndModal
          state={st}
          newStars={lastEarnedStars}
          hasNext={Boolean(nextLevel)}
          onNext={() => nextLevel && startLevel(nextLevel)}
          onRetry={() => startLevel(st.level)}
          onMap={() => { setModal(null); setScreen('map'); }}
        />
      )}
    </div>
  );
}
