import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
// Namespace import on purpose: a missing named export (MAP_NODES) would fail at module load,
// before any runtime fallback could run.
import * as GameData from '../game/data.js';
import { sfx } from '../game/sound.js';
import { AnimalSprite, BearSprite, StarIcon, MedalBadge, ItemIcon } from './Icons.jsx';

const { LEVELS, ENDLESS_LEVEL, ITEMS, formatMoney, formatTime } = GameData;

const TOTAL_LEVELS = 90;
const MAP_RATIO = 4 / 3;
const DRAG_THRESHOLD = 8; // px of finger travel before a press becomes a drag
const GHOST_TAP_MS = 380; // ignore the 2nd half of a double tap after a screen change
const DEFAULT_MAP_WIDTH = 1240; // keeps neighbouring nodes a fingertip apart on phones
const MAX_MAP_WIDTH = 2800;
const ZOOM_STEP = 1.3;
const HUD_CLEARANCE = 76; // px the top/bottom rows of nodes can be panned clear of the corner buttons
const EASE = 'transform 0.28s ease-out, width 0.28s ease-out, height 0.28s ease-out';
const UNLOCK_ALL_KEY = 'farm_frency_2_unlock_all';
const MEDAL_STARS = { gold: 3, silver: 2, bronze: 1 };

const LEVEL_BY_ID = new Map(LEVELS.map((l) => [l.id, l]));

// Serpentine 10x9 road, used only while MAP_NODES is missing or incomplete.
function buildFallbackNodes() {
  const cols = 10;
  return Array.from({ length: TOTAL_LEVELS }, (_, i) => {
    const row = Math.floor(i / cols);
    const col = row % 2 === 0 ? i % cols : cols - 1 - (i % cols);
    const id = i + 1;
    return {
      id,
      x: 9 + col * 9.1,
      y: 88 - row * 9.4,
      neighbors: [id - 1, id + 1].filter((n) => n >= 1 && n <= TOTAL_LEVELS),
    };
  });
}

const NODES =
  Array.isArray(GameData.MAP_NODES) && GameData.MAP_NODES.length >= TOTAL_LEVELS
    ? GameData.MAP_NODES
    : buildFallbackNodes();
const NODE_BY_ID = new Map(NODES.map((n) => [n.id, n]));
const NODE_MIN_Y = Math.min(...NODES.map((n) => n.y)) / 100;
const NODE_MAX_Y = Math.max(...NODES.map((n) => n.y)) / 100;

const ROADS = (() => {
  const seen = new Set();
  const out = [];
  for (const a of NODES) {
    for (const nid of a.neighbors || []) {
      const b = NODE_BY_ID.get(nid);
      const key = a.id < nid ? `${a.id}-${nid}` : `${nid}-${a.id}`;
      if (!b || seen.has(key)) continue;
      seen.add(key);
      out.push({ key, a, b });
    }
  }
  return out;
})();

// Swallow pointer presses for a moment after a screen change, so the second half of a double tap
// cannot close (or press something inside) what the first tap just opened. Keyboard is unaffected.
function swallowGhostTaps(ms = GHOST_TAP_MS) {
  const stop = (e) => {
    if (e.type === 'click' && e.detail === 0) return;
    e.stopPropagation();
    e.preventDefault();
  };
  window.addEventListener('click', stop, true);
  window.addEventListener('pointerdown', stop, true);
  setTimeout(() => {
    window.removeEventListener('click', stop, true);
    window.removeEventListener('pointerdown', stop, true);
  }, ms);
}

function loadUnlockAll() {
  try {
    return localStorage.getItem(UNLOCK_ALL_KEY) === '1';
  } catch {
    return false;
  }
}

function GoalChip({ goal }) {
  let icon = null;
  let text = '';
  if (goal.type === 'collect') {
    icon = <ItemIcon id={goal.item} size={26} />;
    text = `${ITEMS[goal.item]?.name || goal.item} ×${goal.target}`;
  } else if (goal.type === 'money') {
    icon = <span aria-hidden="true">💰</span>;
    text = formatMoney(goal.target);
  } else if (goal.type === 'catchBear') {
    icon = <BearSprite type={goal.bear || 'grizzly'} size={28} inIcon />;
    text = `Catch ${goal.target} bear${goal.target === 1 ? '' : 's'}`;
  } else {
    text = `${goal.type} ${goal.target ?? ''}`;
  }
  return (
    <li className="map-goal" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      {icon}
      <span>{text}</span>
    </li>
  );
}

function LevelPopover({ level, info, onPlay, onClose }) {
  const cardRef = useRef(null);
  const playRef = useRef(null);
  const starCount = MEDAL_STARS[info?.medal] || 0;

  useEffect(() => {
    const previous = document.activeElement;
    playRef.current?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  const trapTab = (e) => {
    if (e.key !== 'Tab') return;
    const buttons = [...cardRef.current.querySelectorAll('button')];
    const edge = e.shiftKey ? buttons[0] : buttons[buttons.length - 1];
    if (document.activeElement === edge) {
      e.preventDefault();
      (e.shiftKey ? buttons[buttons.length - 1] : buttons[0]).focus();
    }
  };

  return (
    <div className="map-popover-backdrop" onClick={onClose}>
      <div
        ref={cardRef}
        className="map-level-popover"
        role="dialog"
        aria-modal="true"
        aria-labelledby="map-popover-title"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={trapTab}
      >
        <div className="map-popover-head" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="level-num" style={{ flexShrink: 0 }}>{level.id}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 id="map-popover-title" className="map-popover-title" style={{ margin: 0 }}>{level.name}</h2>
            <div className="map-popover-sub">{level.subtitle}</div>
          </div>
          <button type="button" className="icon-close" aria-label="Close level preview" onClick={onClose}>×</button>
        </div>

        <ul
          className="map-popover-goals"
          aria-label="Goals"
          style={{ listStyle: 'none', margin: '10px 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}
        >
          {(level.goals || []).map((g, i) => <GoalChip key={i} goal={g} />)}
        </ul>

        <div className="map-popover-stats" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
          <span>Start cash: <b>{formatMoney(level.startMoney || 0)}</b></span>
          <span>🥇 ≤ <b>{formatTime(level.goldTime)}</b></span>
          <span>🥈 ≤ <b>{formatTime(level.silverTime)}</b></span>
        </div>

        <div className="map-popover-best" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '8px 0' }}>
          {info?.medal && <MedalBadge medal={info.medal} size={26} />}
          <span role="img" aria-label={`${starCount} of 3 stars`} style={{ display: 'inline-flex', gap: 2 }}>
            {[0, 1, 2].map((i) => <StarIcon key={i} size={20} filled={i < starCount} />)}
          </span>
          <span>{Number.isFinite(info?.bestTime) ? `Best ${formatTime(info.bestTime)}` : 'Not finished yet'}</span>
        </div>

        <button
          ref={playRef}
          type="button"
          className="btn-green map-play-btn"
          style={{ width: '100%', minHeight: 48 }}
          aria-label={`Play level ${level.id}, ${level.name}`}
          onClick={onPlay}
        >
          PLAY!
        </button>
      </div>
    </div>
  );
}

export default function TitleScreen({
  progress,
  stars,
  onStartLevel,
  onOpenShop,
  onOpenBlueprint,
  onResetProgress,
}) {
  const [selectedId, setSelectedId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unlockAll, setUnlockAll] = useState(loadUnlockAll);
  const [hint, setHint] = useState('');

  const viewportRef = useRef(null);
  const canvasRef = useRef(null);
  const view = useRef({ x: 0, y: 0, w: 0, vw: 0, vh: 0 });
  const pointers = useRef(new Map());
  const gesture = useRef({ moved: false, nodeId: null });
  const lastPointerUp = useRef(-Infinity);
  const hintTimer = useRef(0);
  const startedRef = useRef(false);

  const results = progress?.levels || {};

  const { unlocked, currentId } = useMemo(() => {
    const open = new Set();
    let current = null;
    for (const n of NODES) {
      if (!LEVEL_BY_ID.has(n.id)) continue;
      const earned =
        n.id === 1 ||
        Boolean(results[n.id]?.medal) ||
        (n.neighbors || []).some((nid) => results[nid]?.medal);
      if (earned || unlockAll) open.add(n.id);
      // "Current" points to the lowest earned un-medaled level so new players progress cleanly 1 -> 2 -> 3...
      if (earned && !results[n.id]?.medal && (current === null || n.id < current)) current = n.id;
    }
    if (current === null) current = Math.max(1, ...[...open].filter((id) => results[id]?.medal));
    return { unlocked: open, currentId: current };
  }, [results, unlockAll]);

  // --- Pan & zoom (applied straight to the DOM: dragging never re-renders 90 nodes) ---
  const applyView = useCallback((next, animate = false) => {
    const v = view.current;
    const canvas = canvasRef.current;
    if (!canvas || !v.vw || !v.vh) return;
    const isDesktopFit = v.vw >= 900 && v.vh >= 560;
    const minW = isDesktopFit
      ? Math.min(v.vw, v.vh * MAP_RATIO)
      : Math.max(v.vw, v.vh * MAP_RATIO);
    const w = Math.min(Math.max(MAX_MAP_WIDTH, minW), Math.max(minW, next.w));
    const h = w / MAP_RATIO;
    v.w = w;
    v.x = w < v.vw ? (v.vw - w) / 2 : Math.min(0, Math.max(v.vw - w, next.x));
    const padTop = Math.max(0, HUD_CLEARANCE - NODE_MIN_Y * h);
    const padBottom = Math.max(0, HUD_CLEARANCE - (1 - NODE_MAX_Y) * h);
    v.y = h < v.vh ? (v.vh - h) / 2 : Math.min(padTop, Math.max(v.vh - h - padBottom, next.y));
    canvas.style.transition = animate ? EASE : 'none';
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.style.transform = `translate3d(${v.x}px, ${v.y}px, 0)`;
  }, []);

  const centerOn = useCallback((id, animate = true) => {
    const node = NODE_BY_ID.get(id);
    const v = view.current;
    if (!node) return;
    applyView(
      { w: v.w, x: v.vw / 2 - (node.x / 100) * v.w, y: v.vh / 2 - (node.y / 100) * (v.w / MAP_RATIO) },
      animate
    );
  }, [applyView]);

  // Zoom keeping the map point under (px, py) still. Coordinates are viewport-local.
  const zoomAt = useCallback((factor, px, py, animate = false) => {
    const v = view.current;
    const minW = Math.max(v.vw, v.vh * MAP_RATIO);
    const w = Math.min(Math.max(MAX_MAP_WIDTH, minW), Math.max(minW, v.w * factor));
    const k = w / v.w;
    applyView({ w, x: px - (px - v.x) * k, y: py - (py - v.y) * k }, animate);
  }, [applyView]);

  const currentRef = useRef(currentId);
  currentRef.current = currentId;

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const measure = () => {
      const v = view.current;
      const vw = el.clientWidth; // un-rotated layout size, also correct inside .auto-landscape
      const vh = el.clientHeight;
      if (!vw || !vh || (vw === v.vw && vh === v.vh)) return;
      if (!v.w) {
        v.vw = vw;
        v.vh = vh;
        applyView({ w: DEFAULT_MAP_WIDTH, x: 0, y: 0 });
        centerOn(currentRef.current, false);
        return;
      }
      // Keep the same map point in the middle when the phone turns or the window resizes.
      const cx = (v.vw / 2 - v.x) / v.w;
      const cy = (v.vh / 2 - v.y) / v.w;
      v.vw = vw;
      v.vh = vh;
      // The first touch puts the game in fullscreen, which shifts finger coordinates mid-gesture.
      pointers.current.forEach((p) => { p.rebase = true; });
      const w = Math.max(v.w, vw, vh * MAP_RATIO);
      applyView({ w, x: vw / 2 - cx * w, y: vh / 2 - cy * w });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyView, centerOn]);

  // Screen point -> viewport-local point. .auto-landscape is rotated 90deg clockwise:
  // local +x points down the screen, local +y points to the left.
  const toLocal = (clientX, clientY) => {
    const el = viewportRef.current;
    const r = el.getBoundingClientRect();
    return el.closest('.auto-landscape')
      ? { x: clientY - r.top, y: r.right - clientX }
      : { x: clientX - r.left, y: clientY - r.top };
  };

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      e.preventDefault();
      const p = toLocal(e.clientX, e.clientY);
      const px = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
      zoomAt(Math.exp(-Math.max(-240, Math.min(240, px)) * 0.0016), p.x, p.y);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  // --- Selecting levels ---
  const showHint = useCallback((text) => {
    clearTimeout(hintTimer.current);
    setHint(text);
    hintTimer.current = setTimeout(() => setHint(''), 1900);
  }, []);
  useEffect(() => () => clearTimeout(hintTimer.current), []);

  const activateNode = (id) => {
    setMenuOpen(false);
    if (!unlocked.has(id)) {
      sfx.error();
      showHint(
        LEVEL_BY_ID.has(id)
          ? `🔒 Level ${id} is locked. Win a level next to it first!`
          : `🔒 Level ${id} is coming soon!`
      );
      return;
    }
    sfx.click();
    setHint('');
    swallowGhostTaps();
    setSelectedId(id);
  };

  const closePopover = useCallback(() => setSelectedId(null), []);

  // Taps are resolved on pointerup, so small slips and long presses still count. The browser's
  // follow-up click is ignored; keyboard and assistive-tech clicks go through.
  const onNodeClick = (e, id) => {
    if (e.detail !== 0 && performance.now() - lastPointerUp.current < 700) return;
    activateNode(id);
  };

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const map = pointers.current;
    if (map.size === 0) {
      const btn = e.target.closest?.('.map-node');
      gesture.current = { moved: false, nodeId: btn ? Number(btn.dataset.levelId) : null };
    } else {
      gesture.current.moved = true; // a second finger is a pinch, never a tap
    }
    map.set(e.pointerId, { sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY });
  };

  const onPointerMove = (e) => {
    const map = pointers.current;
    const p = map.get(e.pointerId);
    if (!p) return;
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      map.delete(e.pointerId); // released outside the window
      return;
    }
    if (p.rebase) {
      // Screen resized under the finger: carry on from here instead of jumping
      p.sx += e.clientX - p.x;
      p.sy += e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      p.rebase = false;
      return;
    }
    const g = gesture.current;
    if (!g.moved) {
      if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) <= DRAG_THRESHOLD) return;
      g.moved = true;
    }
    const el = viewportRef.current;
    if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    const v = view.current;

    if (map.size === 1) {
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      const rotated = Boolean(el.closest('.auto-landscape'));
      p.x = e.clientX;
      p.y = e.clientY;
      applyView({ w: v.w, x: v.x + (rotated ? dy : dx), y: v.y + (rotated ? -dx : dy) });
      return;
    }

    // Two-finger pinch: zoom around, and pan with, the midpoint
    const pair = [...map.values()].slice(0, 2);
    const read = () => ({
      d: Math.hypot(pair[0].x - pair[1].x, pair[0].y - pair[1].y) || 1,
      m: toLocal((pair[0].x + pair[1].x) / 2, (pair[0].y + pair[1].y) / 2),
    });
    const before = read();
    p.x = e.clientX;
    p.y = e.clientY;
    const after = read();
    applyView({ w: v.w, x: v.x + after.m.x - before.m.x, y: v.y + after.m.y - before.m.y });
    zoomAt(after.d / before.d, after.m.x, after.m.y);
  };

  const onPointerEnd = (e) => {
    const map = pointers.current;
    if (!map.delete(e.pointerId)) return;
    lastPointerUp.current = performance.now();
    const g = gesture.current;
    if (map.size > 0 || g.moved || e.type === 'pointercancel') return;
    if (g.nodeId !== null) activateNode(g.nodeId);
    else setMenuOpen(false);
  };

  // --- Buttons ---
  const zoomBy = (factor) => {
    const v = view.current;
    zoomAt(factor, v.vw / 2, v.vh / 2, true);
  };

  const openOther = (fn) => {
    setMenuOpen(false);
    swallowGhostTaps();
    fn();
  };

  const play = (level) => {
    if (startedRef.current) return;
    startedRef.current = true;
    setTimeout(() => { startedRef.current = false; }, 800);
    openOther(() => onStartLevel(level));
  };

  const toggleUnlockAll = () => {
    const next = !unlockAll;
    sfx.click();
    swallowGhostTaps();
    setUnlockAll(next);
    try {
      localStorage.setItem(UNLOCK_ALL_KEY, next ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (selectedId !== null) setSelectedId(null);
      else setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId]);

  const selectedLevel = selectedId !== null ? LEVEL_BY_ID.get(selectedId) : null;

  return (
    <div className="village-map-screen">
      <div
        ref={viewportRef}
        className="village-map-viewport"
        // clip (not hidden): focusing an off-screen node must never scroll the map natively
        style={{ touchAction: 'none', overflow: 'clip' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onScroll={(e) => {
          // Focusing an off-screen node must not scroll the clipped viewport; we pan instead.
          e.currentTarget.scrollLeft = 0;
          e.currentTarget.scrollTop = 0;
        }}
      >
        <div
          ref={canvasRef}
          className="village-map-canvas"
          style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', transformOrigin: '0 0' }}
        >
          <img
            className="village-map-img"
            src="/assets/environment/village-map-bg.jpg"
            alt="Village map"
            draggable={false}
          />

          <svg className="village-map-roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {ROADS.map(({ key, a, b }) => {
              const open = unlocked.has(a.id) && unlocked.has(b.id);
              return (
                <line
                  key={key}
                  className={`map-road ${open ? 'is-open' : 'is-closed'}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  vectorEffect="non-scaling-stroke"
                  stroke={open ? '#fff3a6' : '#5b3a1a'}
                  strokeOpacity={open ? 0.95 : 0.3}
                  strokeWidth={open ? 5 : 3.5}
                  strokeLinecap="round"
                  strokeDasharray="0.1 11"
                />
              );
            })}
          </svg>

          {NODES.map((node) => {
            const lvl = LEVEL_BY_ID.get(node.id);
            const isOpen = unlocked.has(node.id);
            const medal = isOpen ? results[node.id]?.medal : null;
            const isCurrent = node.id === currentId;
            const cls = [
              'map-node',
              !isOpen ? 'is-locked' : medal ? `is-${medal}` : 'is-available',
              isCurrent && 'is-current',
              node.id === selectedId && 'is-selected',
            ].filter(Boolean).join(' ');
            const status = !isOpen ? 'locked' : medal ? `${medal} medal` : 'ready to play';
            return (
              <button
                key={node.id}
                type="button"
                className={cls}
                data-level-id={node.id}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                // aria-disabled, not disabled: a disabled button would swallow drags that start on it
                aria-disabled={!isOpen}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Level ${node.id}${lvl ? `, ${lvl.name}` : ''}, ${status}`}
                onClick={(e) => onNodeClick(e, node.id)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible') && pointers.current.size === 0 && selectedId === null) {
                    centerOn(node.id);
                  }
                }}
              >
                <span className="map-node-num">{node.id}</span>
                {medal && <span className="map-node-medal" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="map-hud-top">
        <div className="map-brand-pill">
          <AnimalSprite type="chicken" size={28} />
          <span>FARM FRENCY 2</span>
        </div>
        <div className="map-star-pill" aria-label={`${stars} stars`}>
          <StarIcon size={18} /> {stars}
        </div>
      </div>

      <div className="map-corner-left">
        <button type="button" className="btn-blue map-corner-btn" aria-label="Open upgrades shop" onClick={() => openOther(onOpenShop)}>
          Shop
        </button>
      </div>

      <div className="map-corner-right">
        <div className="map-zoom-controls" role="group" aria-label="Map zoom">
          <button type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / ZOOM_STEP)}>−</button>
          <button type="button" aria-label="Center on current level" onClick={() => centerOn(currentId)}>⊕</button>
          <button type="button" aria-label="Zoom in" onClick={() => zoomBy(ZOOM_STEP)}>+</button>
        </div>
        <button
          type="button"
          className="btn-blue map-corner-btn"
          aria-label="Map menu"
          aria-expanded={menuOpen}
          onClick={() => {
            sfx.click();
            swallowGhostTaps();
            setMenuOpen((o) => !o);
          }}
        >
          Menu
        </button>
        {menuOpen && (
          <div className="map-menu-popover" role="group" aria-label="Map menu">
            <button type="button" onClick={() => openOther(onOpenBlueprint)}>📐 Chains</button>
            <button type="button" onClick={() => play(ENDLESS_LEVEL)}>∞ Endless Meadow</button>
            <button type="button" aria-pressed={unlockAll} onClick={toggleUnlockAll}>
              🔓 Unlock All: {unlockAll ? 'ON' : 'OFF'}
            </button>
            {/* App.jsx asks for confirmation before anything is erased */}
            <button type="button" onClick={() => openOther(onResetProgress)}>Reset Save</button>
          </div>
        )}
      </div>

      <div
        className="map-hint"
        role="status"
        style={{
          position: 'absolute',
          left: '50%',
          top: 64,
          transform: 'translateX(-50%)',
          zIndex: 30,
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          padding: hint ? '8px 16px' : 0,
          borderRadius: 99,
          background: 'rgba(46, 26, 10, 0.9)',
          color: '#fff3cf',
          fontWeight: 800,
          fontSize: 14,
        }}
      >
        {hint}
      </div>

      {selectedLevel && (
        <LevelPopover
          level={selectedLevel}
          info={results[selectedLevel.id]}
          onPlay={() => play(selectedLevel)}
          onClose={closePopover}
        />
      )}
    </div>
  );
}
