// Faithful port of melon.studio's "fx-px" client burn
// (their modules 21804 pixel engine, 24843 pixel field, 39524 patterns,
// 42657 pointer wiring), recoloured to the Stasher purple palette.

export type Point = { x: number; y: number };
export type Rgb = [number, number, number];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (from: number, to: number, v: number) => {
  const t = clamp01((v - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const luminance = (r: number, g: number, b: number) =>
  (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const sineInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const power2Out = (t: number) => 1 - (1 - t) * (1 - t);

// --- palette ---------------------------------------------------------------
// melon's ramp stops are [black, deep, red, hot, pale]; these are the
// Stasher equivalents.
export const THEME = { black: "#0d0018", red: "#551ed7" };
export const PALETTE = { deep: "#2a0a4a", hot: "#8b5cf6", pale: "#e9d5ff" };

let parseCtx: CanvasRenderingContext2D | null = null;
export function parseColor(color: string): Rgb {
  parseCtx ??= Object.assign(document.createElement("canvas"), {
    width: 1,
    height: 1,
  }).getContext("2d", { willReadFrequently: true });
  if (!parseCtx) return [255, 255, 255];
  parseCtx.fillStyle = "#000";
  parseCtx.fillStyle = color;
  parseCtx.clearRect(0, 0, 1, 1);
  parseCtx.fillRect(0, 0, 1, 1);
  const d = parseCtx.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2]];
}

// --- noise -----------------------------------------------------------------
const hash = (x: number, y: number, seed: number) => {
  const v =
    43758.5453 *
    Math.sin(
      (((x % seed) + seed) % seed) * 127.1 +
        (((y % seed) + seed) % seed) * 311.7
    );
  return v - Math.floor(v);
};

const valueNoise = (x: number, y: number, seed: number) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  let fx = x - xi;
  let fy = y - yi;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi, seed);
  const b = hash(xi + 1, yi, seed);
  const c = hash(xi, yi + 1, seed);
  const top = a + (b - a) * fx;
  const bottom = c + (hash(xi + 1, yi + 1, seed) - c) * fx;
  return top + (bottom - top) * fy;
};

let noiseTexture: Float32Array | null = null;
let noiseRows = 0;

function buildNoise(rows: number) {
  noiseTexture ??= new Float32Array(65536);
  for (; noiseRows < rows; noiseRows++) {
    const row = noiseRows;
    for (let x = 0; x < 256; x++) {
      const n =
        0.5 * valueNoise((x / 256) * 8, (row / 256) * 8, 8) +
        0.25 * valueNoise((x / 256) * 16, (row / 256) * 16, 16) +
        0.125 * valueNoise((x / 256) * 32, (row / 256) * 32, 32);
      noiseTexture[256 * row + x] = n / 0.875;
    }
  }
}

function getNoise() {
  if (!noiseTexture || noiseRows < 256) buildNoise(256);
  return noiseTexture as Float32Array;
}

const sampleNoise = (tex: Float32Array, x: number, y: number, scale = 1) =>
  tex[((y * scale) & 255) * 256 + ((x * scale) & 255)];

const randomTable = new Float32Array(65536).map(() => Math.random());
const randomAt = (a: number, b: number) => randomTable[(a + b) & 65535];

// --- colour ramp -----------------------------------------------------------
let rampCache: Uint8Array | null = null;

function getRamp() {
  if (rampCache) return rampCache;
  const stops = [THEME.black, PALETTE.deep, THEME.red, PALETTE.hot, PALETTE.pale]
    .map((c) => parseColor(c))
    .map((c) => c.map((v) => (v / 255) * 255));
  const out = new Uint8Array(768);
  const mix = (a: number[], b: number[], t: number) =>
    a.map((v, i) => v + (b[i] - v) * t);

  for (let i = 0; i < 256; i++) {
    const h = (i / 255) * 1.05;
    let c = mix(stops[0], stops[1], smooth(0, 0.4, h));
    c = mix(c, stops[2], smooth(0.3, 0.72, h));
    c = mix(c, stops[3], smooth(0.72, 0.92, h));
    c = mix(c, stops[4], smooth(0.93, 1.02, h));
    out.set(c, 3 * i);
  }
  rampCache = out;
  return out;
}

const colorIndex = (v: number) =>
  3 * Math.max(0, Math.min(255, Math.floor((v / 1.05) * 255)));

// --- canvas records --------------------------------------------------------
const CANVAS = { budget: 3e4, scaleMax: 1.5 };

type CanvasRecord = {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  img: ImageData;
  w: number;
  h: number;
  k: number;
  cw: number;
  ch: number;
};

const canvases = new WeakMap<HTMLElement, CanvasRecord>();

function ensureCanvas(host: HTMLElement): CanvasRecord | null {
  const existing = canvases.get(host);
  if (existing?.canvas.isConnected) return existing;

  const cw = host.clientWidth;
  const ch = host.clientHeight;
  if (!cw || !ch) return null;

  const scale = Math.min(CANVAS.scaleMax, Math.sqrt(CANVAS.budget / (cw * ch)));
  const w = Math.max(1, Math.round(cw * scale));
  const h = Math.max(1, Math.round(ch * scale));
  const canvas = Object.assign(document.createElement("canvas"), {
    width: w,
    height: h,
  });
  canvas.className = "fx-px";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  host.append(canvas);

  const record = {
    host,
    canvas,
    ctx,
    img: ctx.createImageData(w, h),
    w,
    h,
    k: cw / w,
    cw,
    ch,
  };
  canvases.set(host, record);
  return record;
}

function releaseCanvas(record: CanvasRecord) {
  running.delete(record);
  record.canvas.remove();
  canvases.delete(record.host);
}

const maxDistance = (record: CanvasRecord, p: Point) =>
  Math.hypot(
    Math.max(p.x, record.cw - p.x),
    Math.max(p.y, record.ch - p.y)
  );

// --- paint loop ------------------------------------------------------------
type Paint = (record: CanvasRecord, now: number, seed: number) => boolean;
const running = new Map<CanvasRecord, { paint: Paint; done?: () => void }>();
let frame = 0;
let seed = 0;

function loop(now: number) {
  frame = 0;
  seed = (seed + 7919) & 65535;
  for (const [record, entry] of running) {
    if (!record.canvas.isConnected) {
      running.delete(record);
      continue;
    }
    const more = entry.paint(record, now, seed);
    record.ctx.putImageData(record.img, 0, 0);
    if (!more) {
      running.delete(record);
      entry.done?.();
    }
  }
  if (running.size) frame = requestAnimationFrame(loop);
}

function register(record: CanvasRecord, paint: Paint, done?: () => void) {
  running.set(record, { paint, done });
  if (!frame) frame = requestAnimationFrame(loop);
}

// --- pixel field -----------------------------------------------------------
const BURN = {
  rim: 0.18,
  band: 0.05,
  core: 2.4,
  spray: 0.06,
  warp: 0.24,
  lead: 0.08,
  ash: 0.22,
  ring: 9,
};
export const DURATIONS = {
  chipIn: 1,
  chipOut: 0.8,
  fill: 0.68,
  drain: 0.65,
  press: 0.9,
};
const EMBER = [70, 60, 58];
const CHAR = [16, 9, 8];

type Transition = {
  to: number;
  look: number;
  a: number;
  b: number;
  t0: number;
  dur: number;
  o: Point;
  seed: number;
};
type Press = { t0: number; dur: number; o: Point; seed: number };

export type PixelField = {
  fill: (value: number, at: Point, duration: number) => boolean;
  press: (at: Point, duration: number) => void;
  destroy: () => void;
};

export function createPixelField(
  host: HTMLElement,
  options: {
    fill: Rgb;
    rest?: number;
    onCover?: (rows: Float32Array | null, scale: number) => void;
  }
): PixelField {
  const noise = getNoise();
  const ramp = getRamp();
  const fillColor = options.fill;
  const fillLum = luminance(fillColor[0], fillColor[1], fillColor[2]);

  let record: CanvasRecord | null = null;
  let transition: Transition | null = null;
  let pressState: Press | null = null;
  let rowBuffer: Float32Array | null = null;
  let restCover = options.rest ?? 0;

  const progressOf = (t: { t0: number; dur: number }, now: number) =>
    clamp01((now - t.t0) / (1000 * t.dur));

  const easedOf = (t: Transition, p: number) =>
    t.a + (t.b - t.a) * (t.look && t.b > t.a ? power2Out(p) : sineInOut(p));

  const brightness = (v: number, n: number, rnd: number) =>
    0.84 +
    0.2 *
      ((1 - smooth(0, BURN.core * (0.6 + n), Math.abs(v))) *
        (rnd < 0.35 + 0.65 * n ? 1 : 0)) *
      (0.45 + 0.55 * n) +
    (rnd - 0.5) * 0.32;

  const paint: Paint = (rec, now, frameSeed) => {
    const data = rec.img.data;
    let p = 1;
    let eased = 1;
    let look = !!restCover;

    if (transition) {
      p = progressOf(transition, now);
      eased = easedOf(transition, p);
      look = !!transition.look;
    }

    const origin = transition?.o ?? { x: rec.cw / 2, y: rec.ch / 2 };
    const reach = maxDistance(rec, origin);
    const pressP = pressState ? progressOf(pressState, now) : 1;
    const pressEased = power2Out(pressP);
    const pressReach = pressState ? maxDistance(rec, pressState.o) : 0;
    const front = look
      ? BURN.lead * Math.min(1, 30 * eased) +
        eased * (1 + BURN.rim - BURN.lead)
      : eased * (1 + BURN.ash);
    const noiseScale = 64 / rec.ch;
    const noiseShift = (transition?.seed ?? 0) * 37 + front * rec.ch * 2.5;
    const pressShift = (pressState?.seed ?? 0) * 37 + pressP * rec.ch * 4;

    let cr = 0;
    let cg = 0;
    let cb = 0;
    let ca = 0;
    const add = (color: ArrayLike<number>, offset: number, amount: number) => {
      if (amount <= 0) return;
      const inv = 1 - amount;
      cr = color[offset] * amount + cr * inv;
      cg = color[offset + 1] * amount + cg * inv;
      cb = color[offset + 2] * amount + cb * inv;
      ca = amount + ca * inv;
    };

    if (transition) {
      rowBuffer =
        rowBuffer?.length === rec.w ? rowBuffer.fill(0) : new Float32Array(rec.w);
    }
    const bandStart = Math.floor(0.35 * rec.h);
    const bandEnd = Math.max(bandStart + 1, Math.ceil(0.65 * rec.h));
    let index = 0;

    for (let y = 0; y < rec.h; y++) {
      const inBand = !!transition && y >= bandStart && y < bandEnd;
      const cy = (y + 0.5) * rec.k;
      for (let x = 0; x < rec.w; x++, index += 4) {
        const cx = (x + 0.5) * rec.k;
        const n = sampleNoise(noise, cx, cy, 1.1);
        const rnd = randomAt(index >> 2, frameSeed);
        cr = cg = cb = ca = 0;

        if (transition) {
          const dist = Math.hypot(cx - origin.x, cy - origin.y) / reach;
          const coverage = look
            ? front - (dist * (1 - BURN.warp) + n * BURN.warp)
            : front - (0.7 * dist + 0.3 * n);
          const edge = look ? BURN.rim : BURN.ash;

          if (coverage >= -BURN.spray && coverage < edge) {
            const idx = colorIndex(
              brightness(
                coverage * reach,
                smooth(
                  0.35,
                  0.75,
                  sampleNoise(
                    noise,
                    cx + noiseShift,
                    cy + 0.6 * noiseShift,
                    noiseScale
                  )
                ),
                randomAt((index >> 2) + 32768, frameSeed)
              )
            );

            if (coverage >= 0) {
              if (look) {
                add(fillColor, 0, 1);
              } else {
                const e = coverage / BURN.ash;
                if (rnd > 0.9 * e) {
                  add(fillColor, 0, 1 - smooth(0, 0.35, e));
                  add(EMBER, 0, smooth(0.25, 0.6, e) * (1 - e));
                }
              }
              add(
                ramp,
                idx,
                Math.exp(-coverage / BURN.band) *
                  (1 - smooth(0.6 * edge, edge, coverage))
              );
            } else {
              if (!look) add(fillColor, 0, 1);
              const r = 1 + coverage / BURN.spray;
              if (rnd < r * r) add(ramp, idx, 1);
              else if (look && rnd < r * r * 1.15) add(CHAR, 0, 0.85);
            }
          } else if (look ? coverage >= edge : coverage < 0) {
            add(fillColor, 0, 1);
          }
        } else if (restCover) {
          add(fillColor, 0, 1);
        }

        if (inBand && ca > 0.003 && rowBuffer) {
          rowBuffer[x] +=
            (ca *
              ca *
              clamp01(
                1 -
                  2 *
                    Math.abs(
                      luminance(cr / ca, cg / ca, cb / ca) - fillLum
                    )
              )) /
            (bandEnd - bandStart);
        }

        if (pressState) {
          const d =
            Math.hypot(cx - pressState.o.x, cy - pressState.o.y) + (n - 0.5) * 18;
          const target = pressEased * pressReach * 1.1;
          const ring = BURN.ring * (1 + pressP);
          const off = target - d;
          if (off > ring) {
            add(CHAR, 0, 0.32 * (1 - pressP) * (1 - off / (pressReach + 1)));
          }
          if (off > -0.6 * ring && off < 2 * ring) {
            const idx = colorIndex(
              brightness(
                off,
                smooth(
                  0.35,
                  0.75,
                  sampleNoise(
                    noise,
                    cx + pressShift,
                    cy + 0.6 * pressShift,
                    noiseScale
                  )
                ),
                randomAt((index >> 2) + 32768, frameSeed)
              ) *
                (1 - 0.45 * pressP)
            );
            const fade = 1 - pressP * pressP;
            if (off >= 0) {
              add(
                ramp,
                idx,
                Math.exp(-off / (0.45 * ring)) *
                  (1 - smooth(ring, 2 * ring, off)) *
                  fade
              );
            } else {
              const r = 1 + off / (0.6 * ring);
              if (rnd < r * r) add(ramp, idx, fade);
            }
          }
        }

        if (ca > 0.003) {
          data[index] = cr / ca;
          data[index + 1] = cg / ca;
          data[index + 2] = cb / ca;
          data[index + 3] = 255 * ca;
        } else {
          data[index + 3] = 0;
        }
      }
    }

    if (transition) options.onCover?.(rowBuffer, rec.k);
    if (transition && p >= 1) {
      restCover = transition.to;
      transition = null;
      options.onCover?.(null, rec.k);
    }
    if (pressState && pressP >= 1) pressState = null;
    return !!(transition || pressState);
  };

  const done = () => {
    if (record && !restCover) {
      releaseCanvas(record);
      record = null;
    }
  };

  const start = () => {
    record ??= ensureCanvas(host);
    if (!record) return false;
    register(record, paint, done);
    return true;
  };

  return {
    fill(value, at, duration) {
      const current = transition ? transition.to : restCover;
      if (current === value) return false;

      const now = performance.now();
      if (transition) {
        const currentEased = easedOf(transition, progressOf(transition, now));
        const look = +(value === transition.look);
        transition = {
          ...transition,
          to: value,
          a: currentEased,
          b: look,
          t0: now,
          dur: Math.max(0.12, duration * Math.abs(look - currentEased)),
        };
        return true;
      }

      transition = {
        to: value,
        look: value,
        a: 0,
        b: 1,
        t0: now,
        dur: duration,
        o: at,
        seed: 100 * Math.random(),
      };
      if (start()) return true;
      restCover = value;
      transition = null;
      return false;
    },

    press(at, duration) {
      pressState = { t0: performance.now(), dur: duration, o: at, seed: 100 * Math.random() };
      start();
    },

    destroy() {
      if (record) releaseCanvas(record);
      record = null;
    },
  };
}
