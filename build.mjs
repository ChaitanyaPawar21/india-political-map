// node build.mjs  ->  checks the data, then writes india-political-map.html (self-contained)
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { project } from './build/project.mjs';
import { states, producers } from './src/states.mjs';
import { layers, places, dandiMarch, neighbours } from './src/places.mjs';

const geo = JSON.parse(readFileSync('build/geo.json', 'utf8'));
const xy = ([lat, lon]) => project(lon, lat).map(v => +v.toFixed(1));
const sum = (k, f = () => true) => states.filter(f).reduce((a, s) => a + s[k], 0);

// ---- totals against published national figures
assert.equal(states.filter(s => s.type === 'State').length, 28);
assert.equal(states.filter(s => s.type === 'UT').length, 8);
assert.equal(sum('pop'), 1210854977, 'Census 2011 population');
assert.equal(sum('m'), 623270258, 'Census 2011 males');
assert.equal(sum('ls'), 543, 'Lok Sabha');
assert.equal(sum('rs'), 233, 'Rajya Sabha (elected)');
assert.equal(sum('as'), 4123, 'Assembly seats');
assert.ok(Math.abs(sum('area') - 3287263) < 1500, 'area ' + sum('area'));

// ---- every place and capital lies in its state
const rings = Object.fromEntries(Object.entries(geo.states).map(([id, s]) => [id, s.d.split('z').filter(Boolean).map(r => {
  const n = r.slice(1).replace('l', ' ').split(/[ ,]+/).filter(Boolean).map(Number); let x = 0, y = 0; const out = [];
  for (let i = 0; i < n.length; i += 2) out.push([x += n[i], y += n[i + 1]].map(v => v / 10)); return out;
})]));
const inside = ([x, y], rs) => rs.reduce((c, r) => { r.forEach(([ax, ay], i) => { const [bx, by] = r[(i + 1) % r.length]; if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) c = !c; }); return c; }, false);
const edge = ([x, y], rs) => Math.min(...rs.flatMap(r => r.map(([ax, ay], i) => { const [bx, by] = r[(i + 1) % r.length], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - ax - t * dx, y - ay - t * dy); })));
const where = p => Object.keys(rings).find(id => inside(p, rings[id])) || 'sea/outside';
const problems = [];
const test = (label, st, ll, tol) => { const p = xy(ll); if (!inside(p, rings[st]) && edge(p, rings[st]) > tol) problems.push(`${label}: expected ${st}, is in ${where(p)}, ${edge(p, rings[st]).toFixed(1)} km away`); };
places.filter(p => !p.off && geo.states[p.st]).forEach(p => test(p.name, p.st, p.ll, 6)); // coast and border places may sit just past a simplified line
states.filter(s => !['HR', 'PB'].includes(s.id)).forEach(s => test('capital ' + s.capital, s.id, s.ll, 4));
places.filter(p => !geo.states[p.st]).forEach(p => { assert.ok(['PK', 'BD', 'NP'].includes(p.st), p.name); if (where(xy(p.ll)) !== 'sea/outside') problems.push(p.name + ' should be outside India'); });
assert.deepEqual(problems, [], problems.join('\n'));

// ---- drawn area agrees with the official area (catches a swapped or missing shape)
for (const s of states) if (s.area > 1000) assert.ok(Math.abs(geo.states[s.id].km2 / s.area - 1) < (s.id === 'AN' ? 0.15 : 0.1), `${s.name} drawn ${geo.states[s.id].km2}, official ${s.area}`);

// ---- official CBSE map list, counted per layer: congress 3, satyagraha 5, dam 8, ...
const want = { congress: 3, satyagraha: 5, dam: 8, iron: 5, coal: 4, oil: 6, thermal: 3, nuclear: 4, cotton: 5, steel: 6, it: 8, port: 10, airport: 6 };
for (const [k, n] of Object.entries(want)) assert.equal(places.filter(p => p.layer === k && p.boards.includes('C')).length, n, 'CBSE ' + k);
assert.equal(places.filter(p => p.layer === 'city').length, 8);
places.forEach(p => { assert.ok(layers.some(l => l.id === p.layer) && /^[CcIS]+$/.test(p.boards) && p.fact, p.name); if (layers.find(l => l.id === p.layer).group === 'History') assert.ok([9, 10].includes(p.cls), p.name); });
assert.equal(new Set(places.map(p => p.name)).size, places.length, 'place names must be unique for the quiz');
producers.forEach(p => p.list.forEach(([id]) => assert.ok(geo.states[id], id)));

// ---- political colours: neighbours never share one
const ids = states.map(s => s.id), near = {};
const pts = Object.fromEntries(ids.map(id => [id, rings[id].flat()]));
for (const a of ids) near[a] = ids.filter(b => { if (b === a) return false; const A = geo.states[a].b, B = geo.states[b].b; if (A[0] > B[2] + 9 || B[0] > A[2] + 9 || A[1] > B[3] + 9 || B[1] > A[3] + 9) return false; return pts[a].some(p => pts[b].some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 4)); });
const tint = {}, used = [0, 0, 0, 0, 0, 0];
for (const a of [...ids].sort((p, q) => near[q].length - near[p].length)) { const no = new Set(near[a].map(b => tint[b])); tint[a] = [0, 1, 2, 3, 4, 5].filter(c => !no.has(c)).sort((x, y) => used[x] - used[y])[0]; assert.ok(tint[a] !== undefined, 'colour ' + a); used[tint[a]]++; }

const data = {
  states: states.map(s => ({ ...s, ...geo.states[s.id], p: xy(s.ll), tint: tint[s.id] })),
  districts: geo.districts, producers, layers,
  places: places.map(p => ({ ...p, p: xy(p.ll) })),
  march: dandiMarch.map(xy), neighbours: neighbours.map(([n, la, lo]) => ({ n, p: xy([la, lo]) })),
};
const html = readFileSync('src/template.html', 'utf8')
  .replace('/*CSS*/', () => readFileSync('src/style.css', 'utf8'))
  .replace('/*DATA*/', () => 'const DATA=' + JSON.stringify(data).replace(/</g, '\\u003c') + ';')
  .replace('/*APP*/', () => readFileSync('src/app.js', 'utf8'));
writeFileSync('india-political-map.html', html);
console.log('All checks passed. india-political-map.html', Math.round(html.length / 1024), 'KB;', places.length, 'places;', geo.districts.length, 'districts');
