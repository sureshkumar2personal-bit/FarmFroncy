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
  upgradeTruck,
  upgradeWarehouse,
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
import * as Modals from './components/Modals.jsx';
import { AnimalSprite, ItemIcon } from './components/Icons.jsx';

// Until Modals.jsx exports WarehouseModal, tapping the warehouse opens the ship window as before
const WarehouseModal = Modals['WarehouseModal'];

const SAVE_KEY = 'farm_frency_2_save_v2';
const LEGACY_SAVE_KEY = 'farm_frency_2_save_v1';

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
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
        upgrades: { ...DEFAULT_SAVE.upgrades, ...(parsed.upgrades || {}) },
        levels: parsed.levels || {},
      };
    }
    // Migrate stars & shop upgrades from the old 12-level campaign without carrying over stale level medals
    const legacyRaw = localStorage.getItem(LEGACY_SAVE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      return {
        stars: typeof legacy.stars === 'number' ? Math.max(2, legacy.stars) : 2,
        upgrades: { ...DEFAULT_SAVE.upgrades, ...(legacy.upgrades || {}) },
        levels: {},
      };
    }
    return DEFAULT_SAVE;
  } catch {
    return DEFAULT_SAVE;
  }
}

function checkMobilePortrait() {
  if (typeof window === 'undefined') return false;
  const isPortrait = window.matchMedia('(orientation: portrait)').matches;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  const w = window.innerWidth;
  return isPortrait && (w <= 900 || (isCoarse && w <= 1024));
}

export default function App() {
  const [save, setSave] = useState(loadSave);
  const [screen, setScreen] = useState('map'); // 'map' | 'game'
  const [modal, setModal] = useState(null); // 'truck' | 'warehouse' | 'plane' | 'shop' | 'blueprint' | null
  const [muted, setMutedState] = useState(isMuted());
  const [manualPaused, setManualPaused] = useState(false);
  const [lastEarnedStars, setLastEarnedStars] = useState(0);
  const [isMobilePortrait, setIsMobilePortrait] = useState(checkMobilePortrait);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track mobile portrait & live visual viewport size so auto-landscape works on all phones/WebViews
  // (including older Safari/Android browsers without dvh/dvw or with dynamic address bars).
  useEffect(() => {
    const update = () => {
      setIsMobilePortrait(checkMobilePortrait());
      const vv = window.visualViewport;
      const w = vv && vv.scale <= 1.05 ? vv.width : window.innerWidth;
      const h = vv && vv.scale <= 1.05 ? vv.height : window.innerHeight;
      if (w > 0 && h > 0) {
        document.documentElement.style.setProperty('--vp-w', `${Math.round(w)}px`);
        document.documentElement.style.setProperty('--vp-h', `${Math.round(h)}px`);
      }
    };
    const mqlOrient = window.matchMedia('(orientation: portrait)');
    const mqlCoarse = window.matchMedia('(pointer: coarse)');
    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    window.visualViewport?.addEventListener('resize', update);
    mqlOrient.addEventListener?.('change', update);
    mqlCoarse.addEventListener?.('change', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      window.visualViewport?.removeEventListener('resize', update);
      mqlOrient.removeEventListener?.('change', update);
      mqlCoarse.removeEventListener?.('change', update);
    };
  }, []);

  // Silently attempt real OS landscape lock on load & on first user gesture (supported on Android/PWA)
  useEffect(() => {
    const tryLock = async () => {
      try {
        if (window.screen?.orientation?.lock) {
          await window.screen.orientation.lock('landscape');
        }
      } catch {
        // Fallback CSS auto-rotation keeps the app in landscape automatically with no prompt
      }
    };
    tryLock();
    let triedOnClick = false;
    const onFirstTouch = () => {
      if (triedOnClick) return;
      triedOnClick = true;
      if (checkMobilePortrait()) {
        const el = document.documentElement;
        if (el.requestFullscreen && !document.fullscreenElement) {
          el.requestFullscreen().then(tryLock).catch(tryLock);
        } else {
          tryLock();
        }
      }
    };
    window.addEventListener('click', onFirstTouch, { passive: true });
    return () => window.removeEventListener('click', onFirstTouch);
  }, []);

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
      setMobileMenuOpen(false);
      setScreen('game');
      forceRender();
    },
    [forceRender]
  );

  // Keep simulation paused only when manually paused, a modal is open, or mobile ⋮ drawer is open
  useEffect(() => {
    if (gameRef.current) {
      gameRef.current.paused = manualPaused || Boolean(modal) || mobileMenuOpen;
      // Open windows also freeze the game, but purchases made from them must still work
      gameRef.current.pauseScreen = manualPaused && !modal;
    }
  }, [manualPaused, modal, mobileMenuOpen]);

  // Auto-pause on tab hide / phone call / app switch so gameplay never resumes unexpectedly
  useEffect(() => {
    const onHidden = () => {
      if (document.visibilityState === 'hidden' && screen === 'game' && gameRef.current?.status === 'playing') {
        setManualPaused(true);
      }
    };
    const onPageHide = () => {
      if (screen === 'game' && gameRef.current?.status === 'playing') {
        setManualPaused(true);
      }
    };
    document.addEventListener('visibilitychange', onHidden);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onHidden);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [screen]);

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
      if (e.key === 'Escape') {
        if (modal) setModal(null);
        else if (mobileMenuOpen) setMobileMenuOpen(false);
      }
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
  }, [modal, screen, mobileMenuOpen]);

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

  // In-level cash upgrades: change only the running game, never the save
  const handleUpgradeTruck = () => {
    const ok = upgradeTruck(gameRef.current);
    forceRender();
    return ok;
  };

  const handleUpgradeWarehouse = () => {
    const ok = upgradeWarehouse(gameRef.current);
    forceRender();
    return ok;
  };

  // --- MAP SCREEN ---
  if (screen === 'map' || !gameRef.current) {
    return (
      <div className={`app-shell ${isMobilePortrait ? 'auto-landscape' : ''}`}>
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
    <div className={`game-layout ${isMobilePortrait ? 'auto-landscape' : ''}`}>
      {/* Top HUD (Desktop) / Left Vertical Main Bar (Mobile Landscape) */}
      <div className="wood-panel hud-bar">
        {/* Mobile-only top row inside vertical bar: ⋮ menu (left) + ⏸/▶ Pause-Resume (right) */}
        <div className="mobile-bar-top">
          <button
            className="mobile-bar-icon-btn"
            aria-label="More menu"
            title="Goals, Warehouse & Controls"
            onClick={() => { sfx.click(); setMobileMenuOpen((o) => !o); }}
          >
            ⋮
          </button>
          <button
            className="btn-green mobile-bar-pause-btn"
            aria-label={manualPaused ? 'Resume game' : 'Pause game'}
            title="Pause / Resume"
            onClick={() => setManualPaused((p) => !p)}
          >
            {manualPaused ? '▶' : '⏸'}
          </button>
        </div>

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

        <div className="hud-group hud-stats-group">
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
            className="btn-green desktop-hud-util"
            style={{ padding: '7px 10px', fontSize: 12.5 }}
            title="Pause / Resume (Space)"
            onClick={() => setManualPaused((p) => !p)}
          >
            {manualPaused ? '▶ Resume' : '⏸ Pause'}
          </button>

          <button
            className="btn-blue desktop-hud-util"
            style={{ padding: '7px 10px', fontSize: 12.5 }}
            title="Blueprint / Recipes"
            onClick={() => { sfx.click(); setModal('blueprint'); }}
          >
            📐 Chains
          </button>

          <button
            className="btn-gold desktop-hud-util"
            style={{ padding: '7px 10px', fontSize: 13 }}
            title="Toggle Sound (M)"
            onClick={handleToggleMute}
          >
            {muted ? '🔇' : '🔊'}
          </button>

          <button
            className="btn-red desktop-hud-util"
            style={{ padding: '7px 11px', fontSize: 12.5 }}
            onClick={() => {
              sfx.click();
              if (st.status === 'playing' && !window.confirm('Leave this level and return to the Map? Progress in this run will be lost.')) return;
              setManualPaused(false); setModal(null); setScreen('map');
            }}
          >
            Map
          </button>
        </div>
      </div>

      {/* Mobile-only ⋮ drawer containing bottom-bar goals, warehouse chips & utility actions */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <div className="wood-panel mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-head">
              <span style={{ fontSize: 13, fontWeight: 900, color: '#ffe35c' }}>
                {st.level.isEndless ? '∞ ' : `LV ${st.level.id}: `}{st.level.name}
              </span>
              <button className="mobile-drawer-close" onClick={() => setMobileMenuOpen(false)}>×</button>
            </div>

            <div className="mobile-drawer-section">
              <div className="mobile-drawer-label">Goals</div>
              <div className="goals-strip">
                {st.level.goals.map((g, idx) => {
                  const prog = getGoalProgress(st, g);
                  return (
                    <div key={idx} className={`goal-pill ${prog.done ? 'done' : ''}`}>
                      {g.type === 'collect' && <ItemIcon id={g.item} size={18} />}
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
            </div>

            <div className="mobile-drawer-section">
              <div className="mobile-drawer-label">Warehouse</div>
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
                        <ItemIcon id={id} size={17} />
                        <span>×{c}</span>
                      </div>
                    ))
                )}
              </div>
            </div>

            <div className="mobile-drawer-actions">
              <button
                className="btn-blue"
                onClick={() => { sfx.click(); setMobileMenuOpen(false); setModal('blueprint'); }}
              >
                📐 Chains
              </button>
              <button
                className="btn-gold"
                onClick={handleToggleMute}
              >
                {muted ? '🔇 Off' : '🔊 On'}
              </button>
              <button
                className="btn-red"
                onClick={() => {
                  sfx.click();
                  if (st.status === 'playing' && !window.confirm('Leave this level and return to the Map? Progress in this run will be lost.')) return;
                  setMobileMenuOpen(false); setManualPaused(false); setModal(null); setScreen('map');
                }}
              >
                Map
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Playable Farm Stage */}
      <GameBoard
        state={st}
        isPaused={manualPaused || Boolean(modal) || mobileMenuOpen || st.status !== 'playing'}
        isManuallyPaused={manualPaused && !modal && st.status === 'playing'}
        onResume={() => setManualPaused(false)}
        onWater={(x, y) => { waterGround(st, x, y); forceRender(); }}
        onRefillWell={() => { refillWell(st); forceRender(); }}
        onCollectItem={(id) => { collectItem(st, id); forceRender(); }}
        onClickBear={(id) => { clickBear(st, id); forceRender(); }}
        onClickFactory={(fid) => { buildOrTriggerFactory(st, fid); forceRender(); }}
        onUpgradeFactory={(fid) => { upgradeFactory(st, fid); forceRender(); }}
        truckLevel={st.upgrades.truck}
        warehouseLevel={st.upgrades.warehouse}
        onUpgradeTruck={handleUpgradeTruck}
        onUpgradeWarehouse={handleUpgradeWarehouse}
        onOpenTruck={() => { sfx.click(); setModal('truck'); }}
        onOpenPlane={() => { sfx.click(); setModal('plane'); }}
        onOpenWarehouse={() => { sfx.click(); setModal(WarehouseModal ? 'warehouse' : 'truck'); }}
      />

      {/* Mobile-only always-visible Goals badge pinned to top-right corner (non-blocking) */}
      <div className="mobile-goals-hud" aria-label="Level goals">
        {st.level.goals.map((g, idx) => {
          const prog = getGoalProgress(st, g);
          return (
            <div key={idx} className={`mobile-goal-chip ${prog.done ? 'done' : ''}`}>
              {g.type === 'collect' && <ItemIcon id={g.item} size={17} />}
              {g.type === 'money' && <span>💰</span>}
              {g.type === 'catchBear' && <span>🐻</span>}
              <span>
                {g.type === 'money' ? formatMoney(prog.current) : prog.current}/
                {g.type === 'money' ? formatMoney(prog.target) : prog.target}
              </span>
              {prog.done && <span className="mobile-goal-check">✓</span>}
            </div>
          );
        })}
      </div>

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
          truckLevel={st.upgrades.truck}
          money={st.money}
          onUpgradeTruck={handleUpgradeTruck}
          onSend={(cargo, animalCargo) => {
            const ok = sendTruck(st, cargo, animalCargo);
            forceRender();
            return ok;
          }}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'warehouse' && WarehouseModal && (
        <WarehouseModal
          state={st}
          warehouseLevel={st.upgrades.warehouse}
          money={st.money}
          onUpgradeWarehouse={handleUpgradeWarehouse}
          onOpenTruck={() => { sfx.click(); setModal('truck'); }}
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
