// Synthesized Web Audio sound effects (zero external assets required).

const MUTE_KEY = 'farmfrency_muted';
let audioCtx = null;
let muted = (() => {
  try {
    return typeof window !== 'undefined' && window.localStorage?.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
})();

function getCtx() {
  if (muted) return null;
  if (!audioCtx && typeof window !== 'undefined') {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state !== 'running') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setMuted(val) {
  muted = Boolean(val);
  try {
    window.localStorage?.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore storage quota/privacy errors
  }
}

export function isMuted() {
  return muted;
}

function tone(freq, duration, type = 'sine', gainVal = 0.08, endFreq = null, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  splash() {
    tone(520, 0.14, 'triangle', 0.09, 240);
    tone(780, 0.11, 'sine', 0.05, 420, 0.04);
  },
  wellRefill() {
    tone(260, 0.16, 'sine', 0.08, 420);
    tone(420, 0.16, 'sine', 0.07, 620, 0.09);
  },
  collect() {
    tone(660, 0.08, 'sine', 0.08, 990);
    tone(990, 0.12, 'triangle', 0.06, 1320, 0.05);
  },
  kick() {
    tone(250, 0.075, 'triangle', 0.095, 560);
    tone(420, 0.09, 'sine', 0.06, 190, 0.03);
  },
  buy() {
    tone(440, 0.08, 'triangle', 0.08, 620);
    tone(660, 0.12, 'triangle', 0.07, 880, 0.06);
  },
  pop(species) {
    if (species === 'chicken') {
      tone(700, 0.07, 'square', 0.03, 980);
      tone(820, 0.06, 'square', 0.025, 580, 0.07);
    } else if (species === 'pig') {
      tone(220, 0.11, 'sawtooth', 0.035, 310);
    } else if (species === 'cow') {
      tone(145, 0.28, 'sawtooth', 0.04, 120);
    } else if (species === 'ostrich') {
      tone(520, 0.1, 'triangle', 0.04, 880);
    } else {
      tone(520, 0.09, 'sine', 0.05, 680);
    }
  },
  factoryStart() {
    tone(190, 0.12, 'sawtooth', 0.045, 290);
    tone(320, 0.1, 'triangle', 0.04, 420, 0.06);
  },
  factoryDone() {
    tone(523, 0.11, 'triangle', 0.08, 523);
    tone(659, 0.11, 'triangle', 0.08, 659, 0.08);
    tone(784, 0.18, 'triangle', 0.08, 784, 0.16);
  },
  upgrade() {
    tone(392, 0.1, 'triangle', 0.09);
    tone(523, 0.1, 'triangle', 0.09, null, 0.07);
    tone(659, 0.1, 'triangle', 0.09, null, 0.14);
    tone(784, 0.22, 'triangle', 0.1, null, 0.21);
  },
  bearDrop() {
    tone(130, 0.22, 'sawtooth', 0.09, 62);
    tone(95, 0.28, 'square', 0.05, 48, 0.04);
  },
  cageHit() {
    tone(300, 0.06, 'square', 0.06, 180);
    tone(1200, 0.05, 'triangle', 0.04, 800, 0.02);
  },
  bearCaged() {
    tone(420, 0.08, 'triangle', 0.09, 640);
    tone(680, 0.14, 'triangle', 0.08, 920, 0.07);
  },
  truck() {
    tone(180, 0.14, 'sawtooth', 0.055, 170);
    tone(220, 0.18, 'sawtooth', 0.055, 210, 0.12);
  },
  plane() {
    tone(240, 0.22, 'sawtooth', 0.035, 340);
    tone(340, 0.2, 'triangle', 0.03, 210, 0.18);
  },
  cash() {
    tone(987, 0.08, 'triangle', 0.09);
    tone(1318, 0.2, 'sine', 0.09, null, 0.07);
  },
  error() {
    tone(180, 0.12, 'sawtooth', 0.06, 130);
    tone(140, 0.14, 'sawtooth', 0.05, 100, 0.08);
  },
  win() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.09, f, i * 0.11));
  },
  lose() {
    [392, 349, 311, 261].forEach((f, i) => tone(f, 0.26, 'sawtooth', 0.06, f * 0.96, i * 0.15));
  },
  click() {
    tone(560, 0.04, 'sine', 0.04, 700);
  },
};
