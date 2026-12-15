// Raw boundary files -> build/geo.json (projected, simplified SVG paths; 1 unit = 1 km).
// Usage: node build/geo.mjs <INDIA_STATES.geojson> <INDIA_DISTRICTS.geojson>
// Source: github.com/datta07/INDIAN-SHAPEFILES (MIT)
import { readFileSync, writeFileSync } from 'node:fs';
import { project } from './project.mjs';
import { DISTRICT_FIX, MERGE, STATE_BY_CODE, STATE_BY_NAME } from './names.mjs';

const load = p => JSON.parse(readFileSync(p, 'utf8')).features;
const polys = g => g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
const K = 100; // grid: 10 m
const key = p => p[0] + ',' + p[1];

function simplifyLine(pts, tol) { // Douglas-Peucker, iterative
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]], t2 = (tol * K) ** 2;
  while (stack.length) {
    const [a, b] = stack.pop(); let best = 0, at = -1;
    const [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, L = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i][0] - ax, py = pts[i][1] - ay;
      const t = L ? Math.max(0, Math.min(1, (px * dx + py * dy) / L)) : 0;
      const d = (px - t * dx) ** 2 + (py - t * dy) ** 2;
      if (d > best) { best = d; at = i; }
    }
    if (best > t2) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

// Shared borders are cut where three outlines meet and simplified once, so neighbours stay joined.
function simplifyAll(feats, tol, minArea) {
  const rings = [];
  feats.forEach(f => f.polys.forEach(poly => poly.forEach((r, h) => {
    const q = [];
    for (const c of r) { const p = project(c[0], c[1]).map(v => Math.round(v * K)); if (!q.length || key(q.at(-1)) !== key(p)) q.push(p); }
    if (q.length > 1 && key(q[0]) === key(q.at(-1))) q.pop();
    if (q.length > 2) rings.push({ f, q, hole: h > 0 });
  })));
  const nb = new Map(), junction = new Set();
  for (const { q } of rings) q.forEach((p, i) => {
    const k = key(p), s = nb.get(k) || new Set();
    s.add(key(q[(i + 1) % q.length])).add(key(q[(i || q.length) - 1])); nb.set(k, s);
    if (s.size > 2) junction.add(k);
  });
  const cache = new Map();
  const arc = pts => {
    const fwd = key(pts[0]) + '|' + key(pts[1]) < key(pts.at(-1)) + '|' + key(pts.at(-2));
    const c = fwd ? pts : [...pts].reverse(), k = key(c[0]) + '|' + key(c[1]) + '|' + key(c.at(-1));
    if (!cache.has(k)) cache.set(k, simplifyLine(c, tol));
    const s = cache.get(k); return fwd ? s : [...s].reverse();
  };
  for (const { f, q, hole } of rings) {
    let cuts = q.flatMap((p, i) => junction.has(key(p)) ? [i] : []);
    if (cuts.length < 2) { // island or enclave: cut at two fixed extremes so both sides agree
      let lo = 0, hi = 0;
      q.forEach((p, i) => { const a = q[lo], b = q[hi]; if (p[0] < a[0] || (p[0] === a[0] && p[1] < a[1])) lo = i; if (p[0] > b[0] || (p[0] === b[0] && p[1] > b[1])) hi = i; });
      cuts = [...new Set([...cuts, lo, hi])].sort((a, b) => a - b);
    }
    const out = [];
    cuts.forEach((c, i) => {
      const e = cuts[(i + 1) % cuts.length], seg = [];
      for (let j = c; ; j = (j + 1) % q.length) { seg.push(q[j]); if (j === e && seg.length > 1) break; }
      out.push(...arc(seg).slice(0, -1));
    });
    let a = 0; out.forEach((p, i) => { const n = out[(i + 1) % out.length]; a += p[0] * n[1] - n[0] * p[1]; });
    a = Math.abs(a / 2) / K / K;
    (f.out ||= []).push({ pts: out, area: a, hole });
  }
  for (const f of feats) {
    const big = Math.max(...f.out.map(r => r.area));
    // Small islands are kept as dots of land when they are all a region has (Lakshadweep).
    f.out = f.out.filter(r => r.pts.length > 2 && (r.area >= minArea || r.area === big || f.keepAll));
  }
}

const D = 10; // output: 100 m
const path = rings => rings.map(({ pts }) => {
  let x = 0, y = 0, s = '';
  pts.forEach((p, i) => { const X = Math.round(p[0] * D / K), Y = Math.round(p[1] * D / K); if (i && X === x && Y === y) return; s += i ? `${X - x},${Y - y} ` : `M${X},${Y}l`; x = X; y = Y; });
  return s.trim() + 'z';
}).join('');

function centre(rings) { // centroid of the largest piece
  const { pts } = rings.reduce((a, b) => b.area > a.area ? b : a); let a = 0, x = 0, y = 0;
  pts.forEach((p, i) => { const n = pts[(i + 1) % pts.length], c = p[0] * n[1] - n[0] * p[1]; a += c; x += (p[0] + n[0]) * c; y += (p[1] + n[1]) * c; });
  return [x / (3 * a) / K, y / (3 * a) / K].map(v => +v.toFixed(1));
}
const bbox = rings => rings.reduce((b, r) => r.pts.reduce((b, [x, y]) => [Math.min(b[0], x / K), Math.min(b[1], y / K), Math.max(b[2], x / K), Math.max(b[3], y / K)], b), [1e9, 1e9, -1e9, -1e9]).map(v => Math.round(v));

// ---- states
const [statesFile, districtsFile] = process.argv.slice(2);
const S = new Map();
for (const f of load(statesFile)) {
  const id = STATE_BY_NAME[f.properties.STNAME]; if (!id) throw Error('Unknown state ' + f.properties.STNAME);
  if (!S.has(id)) S.set(id, { id, polys: [], keepAll: id === 'LD' || id === 'AN' });
  S.get(id).polys.push(...polys(f.geometry));
}
const states = [...S.values()];
simplifyAll(states, 0.8, 4);

// ---- districts
const dist = [], skipped = [];
for (const f of load(districtsFile)) {
  const p = f.properties, raw = p.district;
  const st = raw === 'YANAM' ? 'PY' : STATE_BY_CODE[p.statecode]; // the source files Yanam under Andhra Pradesh
  if (!raw || !st) { skipped.push(p.objectid); continue; }
  const d = { st, raw, oid: p.objectid, polys: polys(f.geometry), keepAll: st === 'LD' || st === 'AN' };
  // Two damaged Karnataka names are both cut to "H": Haveri lies north of Hassan.
  if (st === 'KA' && raw.startsWith('H')) d.name = d.polys[0][0][0][1] > 14 ? 'Haveri' : 'Hassan';
  else d.name = DISTRICT_FIX[p.objectid] || DISTRICT_FIX[raw] || raw.toLowerCase().replace(/(^|[\s\-(.&])([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/ And /g, ' and ');
  dist.push(d);
}
simplifyAll(dist, 0.5, 2);
const districts = new Map();
for (const d of dist) {
  const name = MERGE[d.st + ':' + d.name] || d.name, k = d.st + ':' + name;
  if (!districts.has(k)) districts.set(k, { st: d.st, name, out: [] });
  districts.get(k).out.push(...d.out);
}

const geo = {
  states: Object.fromEntries(states.map(s => [s.id, { d: path(s.out), c: centre(s.out), b: bbox(s.out), km2: Math.round(s.out.reduce((a, r) => a + (r.hole ? -r.area : r.area), 0)) }])),
  districts: [...districts.values()].map(d => ({ s: d.st, n: d.name, c: centre(d.out), d: path(d.out) })).sort((a, b) => a.s.localeCompare(b.s) || a.n.localeCompare(b.n)),
};
writeFileSync(new URL('./geo.json', import.meta.url), JSON.stringify(geo));
const odd = geo.districts.filter(d => /[^A-Za-z .&()'\-]/.test(d.n) || d.n.length < 3);
console.log('states', states.length, '| districts', geo.districts.length, '| unnamed shapes skipped', skipped.length, '| KB', Math.round(JSON.stringify(geo).length / 1024));
console.log('names still damaged:', odd.map(d => d.s + ':' + d.n).join('; ') || 'none');
console.log('areas:', Object.entries(geo.states).map(([k, v]) => k + ' ' + v.km2).join(', '));
