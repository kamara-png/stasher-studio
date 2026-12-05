// Shared scroll velocity for all shader canvases, ported from the GSAP
// velocity proxy in Jan Kohlbach's distortion example: the strongest recent
// velocity wins, then eases back to zero over 0.8s.

export type VelocityState = { v: number; s: number };

export const velocityState: VelocityState = { v: 0, s: 0 };

const clamp = (value: number) => Math.max(-2000, Math.min(2000, value));
const sineInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const DECAY_MS = 800;

let subscribers = 0;
let raf = 0;
let lastY = 0;
let lastT = 0;
let from = { v: 0, s: 0 };
let t0 = 0;
let decaying = false;

const tick = (now: number) => {
  raf = 0;
  const y = window.scrollY;
  const dt = Math.max(16, now - lastT);
  const raw = clamp(((y - lastY) / dt) * 1000);
  lastY = y;
  lastT = now;

  const norm = raw / 1000;
  const strength = Math.min(1, Math.abs(norm));

  if (strength > velocityState.s) {
    velocityState.v = norm;
    velocityState.s = strength;
    from = { ...velocityState };
    t0 = now;
    decaying = true;
  } else if (decaying) {
    const p = Math.min(1, (now - t0) / DECAY_MS);
    const eased = sineInOut(p);
    velocityState.v = from.v * (1 - eased);
    velocityState.s = from.s * (1 - eased);
    if (p >= 1) {
      decaying = false;
      velocityState.v = 0;
      velocityState.s = 0;
    }
  }

  if (subscribers) raf = requestAnimationFrame(tick);
};

export const subscribeVelocity = () => {
  subscribers++;
  if (subscribers === 1) {
    lastY = window.scrollY;
    lastT = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return () => {
    subscribers--;
    if (!subscribers && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
};
