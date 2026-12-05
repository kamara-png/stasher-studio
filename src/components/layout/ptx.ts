// Port of melon.studio's page-transition burn: an fbm-warped distance field,
// sampled on an 8px grid and converted to an SVG path with marching squares.

export type Origin = { x: number; y: number };

export type BurnField = {
  f: Float32Array;
  gx: number;
  gy: number;
  cell: number;
  min: number;
  max: number;
  origin: Origin;
  width: number;
  height: number;
};

const fract = (x: number) => x - Math.floor(x);

const h21 = (x: number, y: number) => {
  let px = fract(x * 0.1031);
  let py = fract(y * 0.1031);
  let pz = fract(x * 0.1031);
  const d = px * (py + 33.33) + py * (pz + 33.33) + pz * (px + 33.33);
  px += d;
  py += d;
  pz += d;
  return fract((px + py) * pz);
};

const vnoise = (x: number, y: number) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let fx = x - ix;
  let fy = y - iy;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);

  const a = h21(ix, iy);
  const b = h21(ix + 1, iy);
  const c = h21(ix, iy + 1);
  const d = h21(ix + 1, iy + 1);
  return a + (b - a) * fx + (c + (d - c) * fx - (a + (b - a) * fx)) * fy;
};

const fbm = (x: number, y: number) => {
  let s = 0.5 * vnoise(x, y);
  let nx = 1.6 * x - 1.2 * y;
  let ny = 1.2 * x + 1.6 * y;
  s += 0.25 * vnoise(nx, ny);
  nx = 1.6 * nx - 1.2 * ny;
  ny = 1.2 * nx + 1.6 * ny;
  s += 0.125 * vnoise(nx, ny);
  return s / 0.875;
};

const smoothstep = (x: number) => {
  const t = Math.min(1, Math.max(0, x / 0.35));
  return t * t * (3 - 2 * t);
};

export const easeSineInOut = (p: number) => (1 - Math.cos(Math.PI * p)) / 2;

export const buildField = (
  width: number,
  height: number,
  cell: number,
  origin: Origin
): BurnField => {
  const gx = Math.ceil(width / cell) + 3;
  const gy = Math.ceil(height / cell) + 3;
  const f = new Float32Array(gx * gy);

  const ox = origin.x * (width / height);
  const oy = 1 - origin.y;
  const shorter = Math.min(width, height);
  let min = Infinity;
  let max = -Infinity;

  for (let y = 0; y < gy; y++) {
    for (let x = 0; x < gx; x++) {
      const index = y * gx + x;
      if (x === 0 || y === 0 || x === gx - 1 || y === gy - 1) {
        f[index] = 4;
        continue;
      }

      const px = (x - 1) * cell;
      const py = (y - 1) * cell;
      const vx = px / height;
      const vy = (height - py) / height;
      const nx = px / shorter;
      const ny = (height - py) / shorter;

      let d = Math.hypot(vx - ox, vy - oy);
      const warp =
        (fbm(1.15 * nx + 3.1 * ox, 1.15 * ny + 3.1 * oy) - 0.5) * 2.4;
      const fine = vnoise(6 * nx - 5 * ox, 6 * ny - 5 * oy) - 0.5;
      d += (warp * 0.34 + 0.03 * fine) * smoothstep(d);

      f[index] = d;
      if (d < min) min = d;
      if (d > max) max = d;
    }
  }

  return { f, gx, gy, cell, min, max, origin, width, height };
};

export const radiusAt = (field: BurnField, progress: number) => {
  const start = field.min - 0.06 - 0.01;
  const end = field.max + 0.01;
  return start + (end - start) * progress;
};

export const levelField = (field: BurnField, radius: number) => {
  const out = new Float32Array(field.f.length);
  for (let i = 0; i < field.f.length; i++) out[i] = radius - field.f[i];
  return out;
};

const LOOKUP: Array<Array<[number, number]> | null> = [
  [],
  [[3, 0]],
  [[0, 1]],
  [[3, 1]],
  [[1, 2]],
  null,
  [[0, 2]],
  [[3, 2]],
  [[2, 3]],
  [[0, 2]],
  null,
  [[1, 2]],
  [[3, 1]],
  [[0, 1]],
  [[3, 0]],
  [],
];

export const contourPath = (
  values: Float32Array,
  gx: number,
  gy: number,
  cell: number
) => {
  const points = new Map<number, [number, number]>();
  const edges = new Map<number, number[]>();

  const point = (x: number, y: number, top: boolean) => {
    const key = (y * gx + x) * 2 + (top ? 0 : 1);
    if (!points.has(key)) {
      const a = values[y * gx + x];
      const b = top ? values[y * gx + x + 1] : values[(y + 1) * gx + x];
      const u = a / (a - b);
      points.set(
        key,
        top
          ? [(x - 1 + u) * cell, (y - 1) * cell]
          : [(x - 1) * cell, (y - 1 + u) * cell]
      );
    }
    return key;
  };

  const connect = (a: number, b: number) => {
    const listA = edges.get(a);
    if (listA) listA.push(b);
    else edges.set(a, [b]);
    const listB = edges.get(b);
    if (listB) listB.push(a);
    else edges.set(b, [a]);
  };

  for (let y = 0; y < gy - 1; y++) {
    for (let x = 0; x < gx - 1; x++) {
      const tl = values[y * gx + x];
      const tr = values[y * gx + x + 1];
      const br = values[(y + 1) * gx + x + 1];
      const bl = values[(y + 1) * gx + x];
      const state =
        (tl > 0 ? 1 : 0) |
        (tr > 0 ? 2 : 0) |
        (br > 0 ? 4 : 0) |
        (bl > 0 ? 8 : 0);
      if (state === 0 || state === 15) continue;

      const corners = [
        () => point(x, y, true),
        () => point(x + 1, y, false),
        () => point(x, y + 1, true),
        () => point(x, y, false),
      ];
      const saddle = tl + tr + br + bl > 0;
      const pairs =
        LOOKUP[state] ??
        (state === 5
          ? saddle
            ? [[0, 1], [2, 3]]
            : [[3, 0], [1, 2]]
          : saddle
            ? [[3, 0], [1, 2]]
            : [[0, 1], [2, 3]]);

      for (const [a, b] of pairs) connect(corners[a](), corners[b]());
    }
  }

  let path = "";
  const seen = new Set<number>();
  for (const start of edges.keys()) {
    if (seen.has(start)) continue;
    let previous = -1;
    let current = start;
    let first = true;
    do {
      seen.add(current);
      const p = points.get(current);
      if (!p) break;
      path += `${first ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
      first = false;
      const list = edges.get(current) ?? [];
      const next = list[0] !== previous ? list[0] : list[1];
      previous = current;
      current = next;
    } while (current !== start && current !== undefined && !seen.has(current));
    path += "Z";
  }
  return path;
};
