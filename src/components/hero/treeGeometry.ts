/**
 * Geometry for the hero tree, worked out once when the module loads.
 * Everything is in the 660 × 570 stage. Roots and branches are drawn as filled, tapering
 * ribbons around a curved centre line, so they thin out the way real ones do.
 */

export type Pt = { x: number; y: number };
type Curve = [Pt, Pt, Pt, Pt];

export const W = 660;
export const H = 570;
export const TRUNK_X = 330;
export const GROUND = 212;
export const CROWN: Pt = { x: TRUNK_X, y: 96 };

const cubic = ([a, b, c, d]: Curve, t: number): Pt => {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
};

const sample = (c: Curve, steps = 28) => Array.from({ length: steps + 1 }, (_, k) => cubic(c, k / steps));

const f = (n: number) => n.toFixed(1);

/** A filled ribbon along the curve, `w0` wide at its start and `w1` at its end. */
function ribbon(c: Curve, w0: number, w1: number) {
  const pts = sample(c);
  const left: Pt[] = [];
  const right: Pt[] = [];
  pts.forEach((p, k) => {
    const a = pts[Math.max(0, k - 1)];
    const b = pts[Math.min(pts.length - 1, k + 1)];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / len;
    const ny = (b.x - a.x) / len;
    const w = (w0 + (w1 - w0) * (k / (pts.length - 1))) / 2;
    left.push({ x: p.x + nx * w, y: p.y + ny * w });
    right.push({ x: p.x - nx * w, y: p.y - ny * w });
  });
  const ring = [...left, ...right.reverse()];
  return ring.map((p, k) => `${k ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join(" ") + " Z";
}

const line = (pts: Pt[]) => pts.map((p, k) => `${k ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join(" ");

/* ---------------------------------------------------------------- roots */

type RootSpec = {
  service?: string; // a root that ends in a service tag; bare rootlets have none
  side?: "l" | "r";
  parent?: number; // a sub-root starts on another root's line...
  at?: number; // ...this far along it
  curve: Curve; // for a sub-root, its first point is replaced by the point on the parent
  w: [number, number];
};

const B = (dx: number): Pt => ({ x: TRUNK_X + dx, y: GROUND + 2 });

const SPECS: RootSpec[] = [
  // 0–3: the main roots
  { service: "Business consulting", side: "l", curve: [B(-5), { x: 320, y: 244 }, { x: 282, y: 252 }, { x: 232, y: 262 }], w: [9, 1.6] },
  { service: "Brand and strategy", side: "l", curve: [B(-3), { x: 318, y: 318 }, { x: 304, y: 426 }, { x: 264, y: 444 }], w: [9, 1.6] },
  { service: "Design, photo and video", side: "r", curve: [B(5), { x: 346, y: 238 }, { x: 372, y: 250 }, { x: 412, y: 252 }], w: [9, 1.6] },
  { service: "Search · SEO, AEO, GEO", side: "r", curve: [B(3), { x: 344, y: 312 }, { x: 372, y: 414 }, { x: 430, y: 422 }], w: [9, 1.6] },
  // 4–7: roots that fork off them
  { service: "Digital marketing", side: "l", parent: 0, at: 0.5, curve: [B(0), { x: 268, y: 290 }, { x: 236, y: 344 }, { x: 196, y: 354 }], w: [4, 1.2] },
  { service: "Content", side: "l", parent: 1, at: 0.62, curve: [B(0), { x: 286, y: 486 }, { x: 196, y: 514 }, { x: 130, y: 512 }], w: [4.5, 1.2] },
  { service: "Social media", side: "r", parent: 2, at: 0.55, curve: [B(0), { x: 404, y: 290 }, { x: 462, y: 330 }, { x: 502, y: 332 }], w: [4, 1.2] },
  { service: "Website", side: "r", parent: 3, at: 0.66, curve: [B(0), { x: 380, y: 480 }, { x: 470, y: 506 }, { x: 522, y: 502 }], w: [4.5, 1.2] },
  // bare rootlets, so the system reads as roots, not wiring
  { parent: 1, at: 0.35, curve: [B(0), { x: 300, y: 330 }, { x: 288, y: 372 }, { x: 292, y: 396 }], w: [2.2, 0.5] },
  { parent: 3, at: 0.32, curve: [B(0), { x: 364, y: 324 }, { x: 382, y: 360 }, { x: 378, y: 384 }], w: [2.2, 0.5] },
  { parent: 5, at: 0.55, curve: [B(0), { x: 226, y: 540 }, { x: 214, y: 556 }, { x: 206, y: 566 }], w: [1.6, 0.4] },
  { parent: 7, at: 0.5, curve: [B(0), { x: 448, y: 532 }, { x: 456, y: 552 }, { x: 452, y: 566 }], w: [1.6, 0.4] },
  { parent: 4, at: 0.45, curve: [B(0), { x: 214, y: 330 }, { x: 186, y: 316 }, { x: 170, y: 300 }], w: [1.6, 0.4] },
  { parent: 6, at: 0.45, curve: [B(0), { x: 460, y: 310 }, { x: 488, y: 296 }, { x: 498, y: 280 }], w: [1.6, 0.4] },
  { curve: [B(0), { x: 332, y: 300 }, { x: 328, y: 360 }, { x: 334, y: 412 }], w: [3, 0.5] },
];

// resolve sub-roots onto their parents, in order (parents always come first)
const resolved: { curve: Curve; spec: RootSpec; line: Pt[]; parentLine?: Pt[]; at?: number }[] = [];
SPECS.forEach((spec) => {
  let curve = spec.curve;
  if (spec.parent !== undefined) {
    const parent = resolved[spec.parent];
    curve = [cubic(parent.curve, spec.at ?? 0.5), curve[1], curve[2], curve[3]];
  }
  resolved.push({ curve, spec, line: sample(curve) });
});

const TRUNK_TOP: Pt = { x: TRUNK_X + 2, y: CROWN.y + 36 };
const TRUNK_CURVE: Curve = [{ x: TRUNK_X, y: GROUND + 4 }, { x: TRUNK_X - 8, y: GROUND - 36 }, { x: TRUNK_X + 8, y: CROWN.y + 76 }, TRUNK_TOP];

/** Every root as a ribbon, and for each service root: its tip, its side, and the path its light takes home. */
export const ROOT_SHAPES = resolved.map((r) => ({ d: ribbon(r.curve, r.spec.w[0], r.spec.w[1]), bare: !r.spec.service }));

export const SERVICE_ROOTS = resolved
  .map((r, i) => ({ r, i }))
  .filter(({ r }) => r.spec.service)
  .map(({ r }) => {
    // the light's way: up this root, on up its parent if it has one, then up the trunk
    let route = [...r.line].reverse();
    if (r.spec.parent !== undefined) {
      const parent = resolved[r.spec.parent];
      const k = Math.round((r.spec.at ?? 0.5) * (parent.line.length - 1));
      route = route.concat(parent.line.slice(0, k + 1).reverse());
    }
    route = route.concat(sample(TRUNK_CURVE));
    const tip = r.line[r.line.length - 1];
    return { service: r.spec.service as string, side: r.spec.side as "l" | "r", tip, flow: line(route) };
  });

/* ---------------------------------------------------------------- tree */

export const TRUNK = ribbon(TRUNK_CURVE, 26, 9);
/** The flare where the trunk meets the ground. */
export const FLARE = `M${TRUNK_X - 30} ${GROUND + 2} Q${TRUNK_X - 12} ${GROUND - 4} ${TRUNK_X - 11} ${GROUND - 26} L${TRUNK_X + 11} ${GROUND - 26} Q${TRUNK_X + 12} ${GROUND - 4} ${TRUNK_X + 30} ${GROUND + 2} Z`;

export const BRANCHES = [
  ribbon([{ x: TRUNK_X, y: CROWN.y + 70 }, { x: TRUNK_X - 30, y: CROWN.y + 60 }, { x: TRUNK_X - 66, y: CROWN.y + 40 }, { x: TRUNK_X - 92, y: CROWN.y + 6 }], 7, 1.5),
  ribbon([{ x: TRUNK_X + 1, y: CROWN.y + 62 }, { x: TRUNK_X + 34, y: CROWN.y + 54 }, { x: TRUNK_X + 70, y: CROWN.y + 30 }, { x: TRUNK_X + 96, y: CROWN.y - 4 }], 7, 1.5),
  ribbon([{ x: TRUNK_X - 46, y: CROWN.y + 52 }, { x: TRUNK_X - 62, y: CROWN.y + 30 }, { x: TRUNK_X - 64, y: CROWN.y }, { x: TRUNK_X - 56, y: CROWN.y - 34 }], 4, 1),
  ribbon([{ x: TRUNK_X + 48, y: CROWN.y + 44 }, { x: TRUNK_X + 62, y: CROWN.y + 22 }, { x: TRUNK_X + 66, y: CROWN.y - 8 }, { x: TRUNK_X + 58, y: CROWN.y - 40 }], 4, 1),
];

// integer-only hash, so the server and every browser place the leaves identically
const hash = (n: number) => {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};

/** The crown: small squares, the logo's own mark, filling an oval round the brand. */
export const LEAVES = (() => {
  const out: { x: number; y: number; s: number; o: number; accent: boolean; d: number }[] = [];
  for (let i = 0; out.length < 78 && i < 600; i++) {
    const a = hash(i * 3) * Math.PI * 2;
    const r = Math.sqrt(hash(i * 3 + 1));
    const x = CROWN.x + Math.cos(a) * r * 138;
    const y = CROWN.y - 6 + Math.sin(a) * r * 86;
    if (Math.abs(x - CROWN.x) < 50 && Math.abs(y - CROWN.y) < 50) continue; // leave the tile clear
    const s = Math.round(5 + hash(i * 3 + 2) * 11);
    out.push({
      x: Math.round(x),
      y: Math.round(y),
      s,
      o: Math.round((0.35 + (1 - r) * 0.55) * 100) / 100,
      accent: hash(i * 7) > 0.72,
      d: Math.round(hash(i * 11) * 60) / 100,
    });
  }
  return out;
})();
