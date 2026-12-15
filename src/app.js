'use strict';
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const el = (tag, at = {}, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; return e; };
const fmt = n => n.toLocaleString('en-IN'), byId = Object.fromEntries(DATA.states.map(s => [s.id, s])), layerOf = Object.fromEntries(DATA.layers.map(l => [l.id, l]));
const gColor = g => `var(--${g.split(' ')[0]})`;
const icon = l => `<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="${gColor(l.group)}"/><path d="${l.icon}" transform="translate(4.4 4.400) scale(.7)" fill="#fff" fill-rule="evenodd"/></svg>`;
const CENSUS = 'Census of India 2011';
const STATS = [
  { k: 'area', n: 'Area', u: ' km²', src: 'Survey of India and Census of India' },
  { k: 'pop', n: 'Population', u: '', src: CENSUS },
  { k: 'density', n: 'Density', u: ' per km²', src: CENSUS },
  { k: 'lit', n: 'Literacy', u: '%', src: CENSUS + ', final figures' },
  { k: 'litM', n: 'Male literacy', u: '%', src: CENSUS, card: 0 },
  { k: 'litF', n: 'Female literacy', u: '%', src: CENSUS, card: 0 },
  { k: 'sexRatio', n: 'Sex ratio', u: ' females per 1,000 males', short: '', src: CENSUS },
  { k: 'ls', n: 'Lok Sabha seats', u: '', src: 'Election Commission of India' },
  { k: 'rs', n: 'Rajya Sabha seats', u: '', src: 'Parliament of India' },
  { k: 'as', n: 'Assembly seats', u: '', src: 'Election Commission of India' },
];
const statOf = Object.fromEntries(STATS.map(s => [s.k, s]));
const show = (s, st) => s[st.k] == null ? 'Not available' : (st.k === 'lit' && s.litApprox ? 'about ' : '') + (String(st.k).startsWith('lit') ? s[st.k].toFixed(s.litApprox ? 1 : 2) : fmt(s[st.k])) + (st.short ?? st.u);
const rank = (s, k) => DATA.states.filter(o => o[k] > s[k]).length + 1;

// ---------- state
const S = { mode: 'explore', sel: null, place: null, colour: 'political', board: '', on: new Set(), quiz: null };
const V = { k: 1, x: 0, y: 0 }; // screen = world * k + (x, y)
const svg = $('map'), world = $('world'), over = $('over');
let W = 800, H = 800;
const store = { get() { try { return JSON.parse(localStorage.getItem('india-map') || '{}'); } catch { return {}; } }, set(v) { try { localStorage.setItem('india-map', JSON.stringify(v)); } catch { /* private mode: scores last for this visit only */ } } };
const visible = p => !S.board || p.boards.includes(S.board) || (S.board === 'c' && p.boards.includes('C'));
const ABROAD = { PK: 'Pakistan', BD: 'Bangladesh', NP: 'Nepal' }, quizPlaces = () => DATA.places.filter(p => visible(p) && byId[p.st]); // no outline to aim at outside India

// ---------- shapes
for (const s of DATA.states) {
  s.el = el('path', { d: s.d, transform: 'scale(.1)', tabindex: 0, role: 'button', 'aria-label': s.name });
  s.el.onfocus = () => { if (S.mode !== 'quiz') tipAt(s.name, toScreen(s.c)); };
  s.el.onblur = hideTip;
  $('gStates').append(s.el);
}
$('march').setAttribute('d', 'M' + DATA.march.map(p => p.join()).join('L'));
const INDIA = DATA.states.reduce((b, s) => [Math.min(b[0], s.b[0]), Math.min(b[1], s.b[1]), Math.max(b[2], s.b[2]), Math.max(b[3], s.b[3])], [1e9, 1e9, -1e9, -1e9]);

// ---------- view
const toScreen = ([x, y]) => [x * V.k + V.x, y * V.k + V.y];
const toWorld = ([x, y]) => [(x - V.x) / V.k, (y - V.y) / V.k];
const fitK = () => Math.min((W - 24) / (INDIA[2] - INDIA[0]), (H - 24) / (INDIA[3] - INDIA[1]));
let raf = 0, anim = 0;
function apply() {
  const f = fitK(); V.k = Math.max(f * .3, Math.min(f * 60, V.k));
  const c = toWorld([W / 2, H / 2]), my = innerWidth <= 800 ? H * .4 / V.k : 0, cx = Math.max(INDIA[0], Math.min(INDIA[2], c[0])), cy = Math.max(INDIA[1], Math.min(INDIA[3] + my, c[1]));
  V.x = W / 2 - cx * V.k; V.y = H / 2 - cy * V.k;
  world.setAttribute('transform', `translate(${V.x} ${V.y}) scale(${V.k})`);
  cancelAnimationFrame(raf); raf = requestAnimationFrame(drawOver);
}
function fly(b, pad = 40) {
  const sheet = innerWidth <= 800 ? Math.max($('left').offsetHeight, $('right').offsetHeight) : 0, h1 = H - Math.min(sheet, H * .65); // on phones, fit above the open panel
  const w = Math.max(30, b[2] - b[0]), h = Math.max(30, b[3] - b[1]), k = Math.min((W - pad * 2) / w, (h1 - pad * 2) / h, fitK() * 60);
  const to = { k, x: W / 2 - (b[0] + b[2]) / 2 * k, y: h1 / 2 - (b[1] + b[3]) / 2 * k }, from = { ...V }, t0 = performance.now();
  cancelAnimationFrame(anim);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { Object.assign(V, to); return apply(); }
  const step = t => {
    const q = Math.min(1, (t - t0) / 380), e = 1 - (1 - q) ** 3;
    V.k = from.k * (to.k / from.k) ** e;
    const m = Math.abs(to.k / from.k - 1) < 1e-3 ? e : (V.k - from.k) / (to.k - from.k); // linear in k keeps the target steady while zooming
    V.x = from.x + (to.x - from.x) * m; V.y = from.y + (to.y - from.y) * m;
    apply(); if (q < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}
const home = () => fly(S.quiz ? [INDIA[0], INDIA[1] - 260, INDIA[2], INDIA[3]] : INDIA, 12); // quiz: leave room for the question
function zoomAt(f, at = [W / 2, H / 2]) { cancelAnimationFrame(anim); const w = toWorld(at), lim = fitK(); V.k = Math.max(lim * .8, Math.min(lim * 60, V.k * f)); V.x = at[0] - w[0] * V.k; V.y = at[1] - w[1] * V.k; apply(); }

// ---------- colours and legend
const QN = 5;
function fillOf(s) {
  if (S.mode === 'quiz' || S.colour === 'political') return `var(--t${s.tint})`;
  const pr = DATA.producers.find(p => p.id === S.colour);
  if (pr) { const i = pr.list.findIndex(x => x[0] === s.id); return i < 0 ? 'var(--none)' : `var(--q${[4, 2, 0][i]})`; }
  const v = s[S.colour]; return v == null || (v === 0 && S.colour !== 'area') ? 'var(--none)' : `var(--q${bins(S.colour).findIndex(b => v <= b[1])})`;
}
const binCache = {};
function bins(k) { // equal-count classes, since a few huge values (Delhi's density, UP's seats) would flatten even steps
  if (binCache[k]) return binCache[k];
  const v = DATA.states.map(s => s[k]).filter(x => x).sort((a, b) => a - b), out = []; let from = 0;
  for (let i = 1; i <= QN; i++) { const end = Math.ceil(v.length * i / QN) - 1, hi = v[end]; if (end < from || (out.length && hi <= out.at(-1)[1])) continue; out.push([v.find(x => !out.length || x > out.at(-1)[1]), hi]); from = end + 1; }
  return binCache[k] = out;
}
function paint() {
  for (const s of DATA.states) s.el.style.setProperty('--f', fillOf(s));
  const L = $('legend'), pr = DATA.producers.find(p => p.id === S.colour), st = statOf[S.colour]; L.innerHTML = '';
  if (S.colour === 'political') { L.innerHTML = '<p class="note">Colours only separate neighbouring states. They have no other meaning.</p>'; return; }
  if (pr) L.innerHTML = pr.list.map(([id, v], i) => `<div><i style="background:var(--q${[4, 2, 0][i]})"></i>${i + 1}. ${byId[id].name}${v == null ? '' : ` (${v.toFixed(1).replace('.0', '')}%)`}</div>`).join('') + `<p class="note">${pr.list.some(x => x[1] != null) ? "Share of India's production. " : ''}${pr.note}</p><p class="note">Source: ${pr.src}.</p>`;
  else L.innerHTML = bins(S.colour).map(([a, b], i) => `<div><i style="background:var(--q${i})"></i>${a === b ? fmt(a) : fmt(a) + ' to ' + fmt(b)}</div>`).join('') + `<p class="note">${st.n}${st.u ? ' (' + st.u.trim() + ')' : ''}. Each shade holds about the same number of states.${['ls', 'rs', 'as'].includes(st.k) ? ' Grey means no seats.' : ''}</p><p class="note">Source: ${st.src}.</p>`;
}

// ---------- labels and markers, kept at a constant size on screen
const mctx = document.createElement('canvas').getContext('2d');
const wCache = {}; const textW = (t, px) => { const k = px + t; if (!wCache[k]) { mctx.font = `600 ${px}px system-ui, "Segoe UI", sans-serif`; wCache[k] = mctx.measureText(t).width * 1.05; } return wCache[k]; };
let boxes = [];
const free = b => b[0] > 2 && b[2] < W - 2 && b[1] > 2 && b[3] < H - 2 && !boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
function label(lines, x, y, cls, px, must) {
  const w = Math.max(...lines.map(l => textW(l, px))) / 2 + 2, h = lines.length * px * 1.15, b = [x - w, y - h / 2, x + w, y + h / 2];
  if (!must && !free(b)) return false; boxes.push(b);
  const t = el('text', { x, y, class: cls }); lines.forEach((l, i) => t.append(el('tspan', { x, y: y - h / 2 + px * (.95 + i * 1.15) }, l))); over.append(t); return true;
}
const split = n => { const w = n.split(' '); if (w.length < 2) return [n]; let best = [n], m = 1e9; for (let i = 1; i < w.length; i++) { const c = [w.slice(0, i).join(' '), w.slice(i).join(' ')], l = Math.max(c[0].length, c[1].length); if (l < m) { m = l; best = c; } } return best; };
function shownPlaces() {
  const Q = S.quiz;
  if (S.mode === 'quiz') return Q && Q.q && (Q.type === 'identify' || (Q.type === 'locate' && Q.done)) ? [Q.q] : [];
  return DATA.places.filter(p => (S.on.has(p.layer) && visible(p)) || p === S.place);
}
function drawOver() {
  over.textContent = ''; boxes = [];
  const quiz = S.mode === 'quiz', Q = S.quiz, sel = S.sel && byId[S.sel];
  $('march').style.display = !quiz && shownPlaces().some(p => p.name === 'Dandi') ? '' : 'none';
  // tap rings for regions too small to hit
  for (const s of DATA.states) {
    const big = Math.max(s.b[2] - s.b[0], s.b[3] - s.b[1]) * V.k;
    if ((s.area < 700 ? V.k * 25 : big) < 22 && !(sel && sel.id === s.id)) { const [x, y] = toScreen(s.area < 700 ? s.p : s.c), c = el('circle', { cx: x, cy: y, r: 8, class: 'ut' }); c.dataset.s = s.id; over.append(c); if (s.id !== 'CH' && s.id !== 'DL') boxes.push([x - 8, y - 8, x + 8, y + 8]); }
  }
  // markers; ones that would overlap are fanned out with a line to the true spot
  const list = shownPlaces().map(p => ({ p, s: toScreen(p.p) })).filter(m => m.s[0] > -20 && m.s[0] < W + 20 && m.s[1] > -20 && m.s[1] < H + 20), groups = [];
  for (const m of list) { const g = groups.find(g => Math.hypot(g[0].s[0] - m.s[0], g[0].s[1] - m.s[1]) < 17); g ? g.push(m) : groups.push([m]); }
  for (const g of groups) g.forEach((m, i) => {
    let [x, y] = m.s;
    if (g.length > 1) { const r = Math.max(13, g.length * 21 / (2 * Math.PI)), a = i / g.length * 2 * Math.PI - Math.PI / 2; x = g[0].s[0] + r * Math.cos(a); y = g[0].s[1] + r * Math.sin(a); over.append(el('line', { x1: m.s[0], y1: m.s[1], x2: x, y2: y, class: 'leader' })); }
    const l = layerOf[m.p.layer], n = el('g', { class: 'mk' + (m.p === S.place ? ' on' : ''), transform: `translate(${x} ${y})` });
    n.append(el('circle', { r: 9.5, style: `fill:${gColor(l.group)}` }), el('path', { d: l.icon, transform: 'translate(-5.600 -5.600) scale(.7)' })); n.dataset.p = m.p.i; over.append(n);
    boxes.push([x - 10, y - 10, x + 10, y + 10]); m.at = [x, y];
  });
  if (quiz) return drawQuiz(Q);
  const caps = S.on.has('capital') ? DATA.states.filter(s => !sel || sel.id === s.id) : [];
  for (const s of caps) { const [x, y] = toScreen(s.p); over.append(el('circle', { cx: x, cy: y, r: 3.2, class: 'cap' })); boxes.push([x - 4, y - 4, x + 4, y + 4]); }
  if (S.place) { const m = list.find(m => m.p === S.place); if (m) label([S.place.name], m.at[0], m.at[1] + 19, 'pl', 11.5, true); }
  if (sel) {
    for (const d of DATA.districts) if (d.s === sel.id) { const [x, y] = toScreen(d.c); label(split(d.n), x, y, 'd', 10.5); }
  } else for (const s of [...DATA.states].sort((a, b) => b.area - a.area)) {
    const [x, y] = toScreen(s.c), w = (s.b[2] - s.b[0]) * V.k;
    if (s.area < 700 || w < 22) { const [a, b] = toScreen(s.area < 700 ? s.p : s.c); for (const t of [[s.name], split(s.name), [s.code]]) { const tw = Math.max(...t.map(q => textW(q, 11.5))) / 2; if (label(t, a + tw + 12, b, 's', 11.5) || label(t, a - tw - 12, b, 's', 11.5)) break; } continue; }
    const two = split(s.name), fits = t => Math.max(...t.map(q => textW(q, 11.5))) < w * 1.05, near = t => [[0, 0], [0, -13], [0, 13], [26, -8], [-26, 0], [0, -24], [0, 24]].some(([p, q]) => label(t, x + p, y + q, 's', 11.5));
    if (s.id === 'AN' && label(['Andaman and', 'Nicobar Islands'], x - 62, y, 's', 11.5)) continue;
    if (fits([s.name]) && s.name.length < 12 ? near([s.name]) : fits(two) && near(two)) continue;
    near([s.code]);
  }
  for (const m of list) if (m.p !== S.place) { const n = m.p.name.replace(/ \((city|software park|cotton textiles)\)/, ''), w = textW(n, 11.5) / 2; label([n], m.at[0] + w + 13, m.at[1], 'pl', 11.5) || label([n], m.at[0] - w - 13, m.at[1], 'pl', 11.5) || label([n], m.at[0], m.at[1] + 18, 'pl', 11.5); }
  for (const s of caps) {
    const [x, y] = toScreen(s.p);
    const n = s.capital.split(/;| \(/)[0], w = textW(n, 11) / 2; if (s.id === 'PB' || s.id === 'HR') continue;
    label([n], x + w + 6, y, 'c', 11) || label([n], x - w - 6, y, 'c', 11) || label([n], x, y - 11, 'c', 11) || label([n], x, y + 11, 'c', 11);
  }
  if (!sel) for (const n of DATA.neighbours) { const [x, y] = toScreen(n.p); label([n.n], x, y, 'n', 14) || label([n.n], x, y, 'n small', 9); }
}

// ---------- selecting
function select(id, move = true) {
  S.sel = id; S.place = S.place && S.place.st === id ? S.place : null;
  const s = byId[id], G = $('gDistricts'); G.textContent = '';
  $('gStates').classList.toggle('dim', !!id); for (const o of DATA.states) o.el.classList.toggle('sel', o.id === id);
  card(); if (id) openSheet('right'); else closeSheets();
  $('back').hidden = !id; $('outline').setAttribute('d', ''); hideTip();
  if (s) {
    DATA.districts.filter(d => d.s === id).forEach(d => { const p = el('path', { d: d.d, transform: 'scale(.1)' }); p.style.fill = fillOf(s); p.dataset.d = d.n; G.append(p); });
    $('outline').setAttribute('d', s.d); $('outline').setAttribute('transform', 'scale(.1)');
    if (move) fly(s.b);
  } else if (move) home();
  drawOver();
}
function pickPlace(p, move) {
  if (move && S.sel && S.sel !== p.st) select(null, false);
  S.place = p; card(); openSheet('right'); if (move) { $('back').hidden = false; const r = 260; fly([p.p[0] - r, p.p[1] - r, p.p[0] + r, p.p[1] + r]); }
  drawOver();
}

// ---------- details panel
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tags = p => [['C', 'CBSE map list'], ['c', 'CBSE'], ['I', 'ICSE'], ['S', 'State Board']].filter(([c]) => p.boards.includes(c)).map(([, n]) => n).concat(p.cls ? 'Class ' + p.cls : []).map(n => `<span class="tag">${n}</span>`).join('');
const placeList = ps => `<ul class="places">${ps.map(p => `<li><button data-place="${p.i}">${icon(layerOf[p.layer])}<span>${esc(p.name)}</span></button></li>`).join('')}</ul>`;
function card() {
  if (S.mode !== 'explore') return;
  const P = $('panel'), p = S.place, s = byId[S.sel]; let h = '';
  if (p) h += `<h2>${esc(p.name)}</h2><p class="note">${layerOf[p.layer].name}, ${p.off ? 'offshore, west of ' : ''}${byId[p.st]?.name || 'now in ' + ABROAD[p.st]}</p><p>${esc(p.fact)}</p><p>${tags(p)}</p>${s ? '<hr>' : !byId[p.st] ? '' : `<button data-state="${p.st}">Open ${byId[p.st].name}</button>`}`;
  if (s) {
    const here = DATA.places.filter(q => q.st === s.id && visible(q)), ds = DATA.districts.filter(d => d.s === s.id), lead = DATA.producers.flatMap(pr => { const i = pr.list.findIndex(x => x[0] === s.id); return i < 0 ? [] : [`${pr.name} (${['1st', '2nd', '3rd'][i]})`]; });
    h += `<h2>${s.name}${s.alias && s.id === 'KL' ? ' (Kerala)' : ''}</h2><p class="note">${s.type === 'UT' ? 'Union territory' : 'State'}</p>
    <dl class="text"><dt>Capital</dt><dd><b>${s.capital}</b></dd><dt>Formed</dt><dd>${s.formed}</dd><dt>Official language</dt><dd>${s.lang}</dd></dl>
    <dl>${STATS.filter(t => t.card !== 0).map(t => `<dt>${t.n}</dt><dd>${['rs', 'as'].includes(t.k) && !s[t.k] ? 'None' : show(s, t)}${['ls', 'rs', 'as'].includes(t.k) ? '' : ` <small>rank ${rank(s, t.k)} of 36</small>`}</dd>`).join('')}
    <dt>Male / female literacy</dt><dd>${s.litM == null ? 'Not available' : s.litM.toFixed(2) + '% / ' + s.litF.toFixed(2) + '%'}</dd></dl>
    <p class="note">Sex ratio is females per 1,000 males. Population, density, literacy and sex ratio: Census 2011, the latest completed census.</p>
    <dl class="text"><dt>Main soil</dt><dd>${s.soil}</dd><dt>Crops</dt><dd>${s.crops}</dd><dt>Minerals</dt><dd>${s.minerals}</dd><dt>Industries</dt><dd>${s.industries}</dd>${lead.length ? `<dt>Top three in India</dt><dd>${lead.join(', ')}</dd>` : ''}</dl>
    ${s.note ? `<p>${s.note}</p>` : ''}${here.length ? `<h3>Syllabus places here</h3>${placeList(here)}` : ''}
    <h3>Districts on this map: ${ds.length}</h3><p class="note">${ds.map(d => d.n).join(', ')}.</p><p class="note">${s.dnote} States create new districts often, so check the official count for exams.</p>`;
  }
  if (!h) h = `<h2>India</h2><p>Choose a state on the map to see its districts, statistics and syllabus places.</p>
    <dl><dt>States</dt><dd>28</dd><dt>Union territories</dt><dd>8</dd><dt>Area</dt><dd>32,87,263 km²</dd><dt>Population</dt><dd>${fmt(1210854977)}</dd><dt>Density</dt><dd>382 per km²</dd><dt>Literacy</dt><dd>73.0%</dd><dt>Male / female literacy</dt><dd>80.9% / 64.6%</dd><dt>Sex ratio</dt><dd>943</dd><dt>Lok Sabha seats</dt><dd>543</dd><dt>Rajya Sabha seats</dt><dd>245</dd></dl>
    <p class="note">People figures are from Census 2011, the latest completed census. The next count is due to finish in early 2027. Many textbooks print the earlier provisional literacy figure of 74.04%.</p>
    <p class="note">Rajya Sabha: 233 elected members and 12 nominated by the President. In December 2026 Parliament passed a bill to add Lok Sabha seats. The House keeps 543 until new constituencies are drawn.</p>
    <h3>Largest and smallest</h3><dl class="text"><dt>Area</dt><dd>Rajasthan is the largest state, Goa the smallest.</dd><dt>People</dt><dd>Uttar Pradesh has the most, Sikkim the fewest of any state.</dd><dt>Density</dt><dd>Bihar is the most crowded state, Arunachal Pradesh the least.</dd><dt>Literacy</dt><dd>Keralam is highest, Bihar lowest.</dd></dl>
    <p class="note">Boundary data: INDIAN-SHAPEFILES by datta07 (MIT licence), simplified. For study only, not for legal or navigation use.</p>`;
  P.innerHTML = h; $('right').scrollTop = 0;
}
$('panel').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.place) pickPlace(DATA.places[b.dataset.place], true); else if (b.dataset.state) select(b.dataset.state);
});

// ---------- compare
const C = ['MH', 'UP'];
function compare() {
  const opt = v => [...DATA.states].sort((a, b) => a.name.localeCompare(b.name)).map(s => `<option value="${s.id}"${s.id === v ? ' selected' : ''}>${s.name}</option>`).join(''), [a, b] = C.map(i => byId[i]);
  const txt = [['Capital', 'capital'], ['Formed', 'formed'], ['Main soil', 'soil'], ['Crops', 'crops'], ['Minerals', 'minerals'], ['Industries', 'industries']];
  $('panel').innerHTML = `<h2>Compare two states</h2><p class="note">Pick from the lists, or click two states on the map.</p>
    <label class="field stack">First<select data-c="0">${opt(C[0])}</select></label><label class="field stack" style="margin-top:8px">Second<select data-c="1">${opt(C[1])}</select></label>
    <table style="margin-top:12px"><tr><th scope="col"><span class="vh">Statistic</span></th><th scope="col"><b>${a.code}</b></th><th scope="col"><b>${b.code}</b></th></tr>
    ${STATS.map(t => { const x = a[t.k], y = b[t.k], T = { ...t, short: t.u === '%' ? '%' : '' }; return `<tr><th scope="row">${t.n}</th><td class="${x > y && y != null ? 'win' : ''}">${x > y && y != null ? '▲ ' : ''}${show(a, T)}</td><td class="${y > x && x != null ? 'win' : ''}">${y > x && x != null ? '▲ ' : ''}${show(b, T)}</td></tr>`; }).join('')}</table>
    <p class="note">▲ marks the higher value. Area in km², density per km², sex ratio as females per 1,000 males.</p>
    ${txt.map(([n, k]) => `<h3>${n}</h3><p><b>${a.code}</b> ${a[k]}</p><p><b>${b.code}</b> ${b[k]}</p>`).join('')}`;
  for (const s of DATA.states) s.el.classList.toggle('sel', C.includes(s.id)); $('gStates').classList.add('dim');
}
let nextC = 0;
$('panel').addEventListener('change', e => { if (e.target.dataset.c) { C[e.target.dataset.c] = e.target.value; compare(); } });

// ---------- table
let sortK = 'area', sortD = -1;
function table() {
  const cols = [['name', 'State or UT'], ['capital', 'Capital'], ...STATS.map(s => [s.k, s.n + ({ area: ' (km²)', density: ' (per km²)', lit: ' (%)', litM: ' (%)', litF: ' (%)' }[s.k] || '')])];
  const list = [...DATA.states].sort((a, b) => { const x = a[sortK], y = b[sortK]; return x == null ? 1 : y == null ? -1 : (typeof x === 'string' ? x.localeCompare(y) : x - y) * sortD; });
  $('tableView').innerHTML = `<table><thead><tr>${cols.map(([k, n]) => `<th scope="col" aria-sort="${k === sortK ? (sortD > 0 ? 'ascending' : 'descending') : 'none'}"><button data-k="${k}">${n}${k === sortK ? (sortD > 0 ? ' ▲' : ' ▼') : ''}</button></th>`).join('')}</tr></thead><tbody>
  ${list.map(s => `<tr><th scope="row">${s.name}${s.type === 'UT' ? ' (UT)' : ''}</th><td>${s.capital}</td>${STATS.map(t => `<td>${show(s, { ...t, short: '' })}</td>`).join('')}</tr>`).join('')}</tbody>
  <tfoot><tr><th scope="row">India</th><td>New Delhi</td><td>32,87,263</td><td>${fmt(1210854977)}</td><td>382</td><td>73.0</td><td>80.9</td><td>64.6</td><td>943</td><td>543</td><td>233 + 12 nominated</td><td>4,123</td></tr></tfoot></table>
  <p class="note">Select a heading to sort. Population, density, literacy and sex ratio are from Census 2011. "About" marks literacy worked out for union territories created after 2011.</p>`;
}
$('tableView').addEventListener('click', e => { const k = e.target.closest('button')?.dataset.k; if (k) { sortD = k === sortK ? -sortD : (k === 'name' || k === 'capital' ? 1 : -1); sortK = k; table(); } });

// ---------- quiz
const TYPES = { find: ['Find the state', 'You get a name. Click the state on the map.'], capital: ['Name the capital', 'A state lights up. Choose its capital.'], locate: ['Map pointing', 'You get a place. Tap where it is, as in the board exam.'], identify: ['Identify the place', 'A symbol is marked. Choose its name.'] };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qKey = (t, q) => t + ':' + (q.id || q.name), capName = s => s.capital.split(/;| \(/)[0];
function quizMenu() {
  S.quiz = null; $('prompt').hidden = true; svg.classList.remove('pick'); $('cross').setAttribute('hidden', ''); $('outline').setAttribute('d', ''); const best = store.get().best || {}, n = quizPlaces().length;
  $('panel').innerHTML = `<h2>Quiz</h2><p>Ten questions a round. Places come from the board chosen at the top (${n} places now). Ones you miss come back more often.</p><div class="opts">${Object.entries(TYPES).map(([k, [a, b]]) => `<button data-q="${k}"><b>${a}</b><br><span class="note">${b}${best[k + S.board] != null ? ` Best: ${best[k + S.board]} out of 10.` : ''}</span></button>`).join('')}</div>`;
  paint(); drawOver();
}
function startQuiz(type) {
  const missed = store.get().missed || {}, pool = type === 'find' ? DATA.states : type === 'capital' ? DATA.states.filter(s => s.id !== 'CH' && s.id !== 'PY') : quizPlaces();
  const items = pool.map(q => [Math.random() ** (1 / (1 + 3 * (missed[qKey(type, q)] || 0))), q]).sort((a, b) => b[0] - a[0]).slice(0, 10).map(x => x[1]);
  S.quiz = { type, items: shuffle(items), i: 0, score: 0, wrong: [] }; if (innerWidth <= 800) closeSheets(); ask();
}
function ask() {
  const Q = S.quiz, q = Q.q = Q.items[Q.i]; Q.done = false; Q.tap = null; Q.picked = null; $('outline').setAttribute('d', ''); hideTip();
  const say = { find: `Find ${q.name}`, capital: `What is the capital of ${q.name}?`, locate: `Locate: ${q.name}`, identify: `Identify this: ${q.layer ? layerOf[q.layer].name.toLowerCase() : ''}` }[Q.type];
  $('prompt').hidden = false; $('prompt').textContent = say; svg.classList.toggle('pick', Q.type === 'locate' || Q.type === 'find');
  Q.type === 'locate' ? $('cross').removeAttribute('hidden') : $('cross').setAttribute('hidden', '');
  if (Q.type === 'capital') { $('outline').setAttribute('d', q.d); $('outline').setAttribute('transform', 'scale(.1)'); }
  Q.opts = null;
  if (Q.type === 'capital') Q.opts = shuffle([capName(q), ...shuffle([...new Set(DATA.states.map(capName))].filter(c => c !== capName(q))).slice(0, 3)]);
  if (Q.type === 'identify') { // same kind of place first, and never a second right answer at nearly the same spot
    const ok = quizPlaces().filter(p => p !== q && Math.hypot(p.p[0] - q.p[0], p.p[1] - q.p[1]) > 40);
    Q.opts = shuffle([q.name, ...[...shuffle(ok.filter(p => p.layer === q.layer)), ...shuffle(ok.filter(p => p.layer !== q.layer))].slice(0, 3).map(p => p.name)]);
  }
  home(); quizPanel(); if (Q.opts) openSheet('right');
}
function answer(good, msg, part = 0) {
  const Q = S.quiz; if (!Q || Q.done) return; Q.done = true; Q.score += good ? 1 : part; Q.msg = msg; Q.good = good; Q.part = part;
  const st = store.get(), m = st.missed ||= {}, k = qKey(Q.type, Q.q); if (good) { m[k] = Math.max(0, (m[k] || 0) - 1); if (!m[k]) delete m[k]; } else { m[k] = Math.min(5, (m[k] || 0) + 1); Q.wrong.push(Q.q); } store.set(st);
  $('prompt').textContent = (good ? 'Correct. ' : part ? 'Close. ' : 'Not quite. ') + msg; $('cross').setAttribute('hidden', '');
  quizPanel(); drawOver(); openSheet('right'); if (innerWidth <= 800) home(); $('panel').querySelector('[data-next]')?.focus({ preventScroll: true });
}
function quizPanel() {
  const Q = S.quiz, right = Q.type === 'capital' ? capName(Q.q) : Q.q.name;
  $('panel').innerHTML = `<h2>${TYPES[Q.type][0]}</h2><p class="note">Question ${Q.i + 1} of ${Q.items.length}. Score ${Q.score}.</p><p><b>${$('prompt').textContent}</b></p>
    ${Q.opts ? `<div class="opts">${Q.opts.map(o => `<button data-a="${esc(o)}"${Q.done ? ' disabled' : ''} class="${Q.done ? (o === right ? 'right' : o === Q.picked ? 'wrong' : '') : ''}">${Q.done && o === right ? '✓ ' : Q.done && o === Q.picked ? '✗ ' : ''}${esc(o)}</button>`).join('')}</div>` : Q.done ? '' : `<p class="note">${Q.type === 'locate' ? 'Tap the map. Within 75 km scores 1, within 200 km scores half. With a keyboard, move the map under the cross and press Enter.' : 'Click the state on the map.'}</p>`}
    ${Q.done && Q.q.fact ? `<p>${esc(Q.q.fact)}</p>` : ''}${Q.done ? `<button class="main" data-next>${Q.i + 1 < Q.items.length ? 'Next question' : 'See result'}</button> ` : ''}<button data-quit>End quiz</button>`;
}
function result() {
  const Q = S.quiz, st = store.get(), b = st.best ||= {}, k = Q.type + S.board; b[k] = Math.max(b[k] || 0, Q.score); store.set(st);
  $('prompt').hidden = true; $('outline').setAttribute('d', ''); svg.classList.remove('pick'); const t = Q.type, wrong = Q.wrong; S.quiz = null; drawOver();
  $('panel').innerHTML = `<h2>You scored ${Q.score} out of ${Q.items.length}</h2>${wrong.length ? `<h3>Revise these</h3><ul>${wrong.map(q => `<li>${esc(q.name)}${t === 'capital' ? ': ' + capName(q) : q.st ? ', ' + byId[q.st].name : ''}</li>`).join('')}</ul>` : '<p>Every answer was right.</p>'}<button class="main" data-q="${t}">Play again</button> <button data-quit>Other quizzes</button>`;
}
$('panel').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || S.mode !== 'quiz') return; const Q = S.quiz;
  if (b.dataset.q) startQuiz(b.dataset.q); else if ('quit' in b.dataset) quizMenu();
  else if ('next' in b.dataset) { if (++Q.i < Q.items.length) { if (innerWidth <= 800) closeSheets(); ask(); } else result(); }
  else if (b.dataset.a && !Q.done) { Q.picked = b.dataset.a; const r = Q.type === 'capital' ? capName(Q.q) : Q.q.name; answer(Q.picked === r, Q.type === 'capital' ? `The capital of ${Q.q.name} is ${Q.q.capital}.` : `This is ${r}.`); }
});
function drawQuiz(Q) {
  if (!Q) return;
  if (Q.type === 'find' && Q.done) { const [x, y] = toScreen(Q.q.area < 700 ? Q.q.p : Q.q.c); label([Q.q.name], x, y, 's', 11.5, true); }
  if (Q.type === 'locate' && Q.tap) { const a = toScreen(Q.tap), b = toScreen(Q.q.p); over.append(el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'miss' }), el('circle', { cx: a[0], cy: a[1], r: 6, class: 'pin' + (Q.good ? ' ok' : '') })); label([Q.q.name], b[0], b[1] + 20, 'pl', 11.5, true); }
}
function quizTap(at, stateId) {
  const Q = S.quiz; if (!Q || Q.done) return;
  if (Q.type === 'find' && stateId) { $('outline').setAttribute('d', Q.q.d); $('outline').setAttribute('transform', 'scale(.1)'); answer(stateId === Q.q.id, stateId === Q.q.id ? `That is ${Q.q.name}.` : `You chose ${byId[stateId].name}. ${Q.q.name} is outlined.`); }
  if (Q.type === 'locate') { Q.tap = toWorld(at); const km = Math.round(Math.hypot(Q.tap[0] - Q.q.p[0], Q.tap[1] - Q.q.p[1])); answer(km <= 75, `You were about ${km} km away.`, km <= 200 ? .5 : 0); }
}

// ---------- pointer, wheel, keyboard
const ptr = new Map(); let moved = 0, pinch = 0;
const local = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
svg.addEventListener('pointerdown', e => { cancelAnimationFrame(anim); if (!ptr.size) moved = 0; ptr.set(e.pointerId, local(e)); pinch = 0; });
addEventListener('pointermove', e => {
  if (!ptr.has(e.pointerId)) return; const p = local(e), o = ptr.get(e.pointerId); ptr.set(e.pointerId, p);
  if (ptr.size === 1) { moved += Math.hypot(p[0] - o[0], p[1] - o[1]); if (moved > 5) { svg.classList.add('drag'); hideTip(); V.x += p[0] - o[0]; V.y += p[1] - o[1]; apply(); } }
  else { moved = 99; const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomAt(d / pinch, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); pinch = d; }
});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { ptr.delete(e.pointerId); pinch = 0; svg.classList.remove('drag'); });
svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016)), local(e)); }, { passive: false });
const stateAt = t => t.dataset?.s || DATA.states.find(s => s.el === t)?.id;
svg.addEventListener('click', e => {
  if (moved > 5) return; const mk = e.target.closest('.mk'), id = stateAt(e.target) || (e.target.dataset.d && S.sel);
  if (S.mode === 'quiz') return quizTap(local(e), id);
  if (S.mode === 'compare') { if (id) { C[nextC] = id; nextC ^= 1; compare(); } return; }
  if (mk) return pickPlace(DATA.places[mk.dataset.p]);
  if (e.target.dataset.d) return tipAt(e.target.dataset.d, local(e));
  if (id && id !== S.sel) { S.place = null; select(id); } else if (!id && S.place) { S.place = null; card(); drawOver(); }
});
svg.addEventListener('pointerover', e => {
  if (ptr.size || e.pointerType === 'touch' || S.mode === 'quiz') return; const mk = e.target.closest('.mk'), id = stateAt(e.target);
  const t = mk ? DATA.places[mk.dataset.p].name : e.target.dataset.d || (id && byId[id].name + (statOf[S.colour] ? ': ' + show(byId[id], { ...statOf[S.colour], short: undefined }) : '')); t ? tipAt(t, local(e)) : hideTip();
});
svg.addEventListener('pointermove', e => { if (!$('tip').hidden && e.pointerType !== 'touch') place(local(e)); });
svg.addEventListener('pointerleave', hideTip);
svg.addEventListener('keydown', e => {
  const pan = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
  if (pan) { V.x += pan[0]; V.y += pan[1]; apply(); } else if (e.key === '+' || e.key === '=') zoomAt(1.4); else if (e.key === '-') zoomAt(1 / 1.4);
  else if (e.key === 'Enter' || e.key === ' ') { const id = stateAt(e.target); if (S.mode === 'quiz') quizTap([W / 2, H / 2], id); else if (S.mode === 'compare') { if (id) { C[nextC] = id; nextC ^= 1; compare(); } } else if (id) select(id); } else return;
  e.preventDefault();
});
addEventListener('keydown', e => { if (e.key === 'Escape' && S.mode === 'explore' && (S.sel || S.place)) { S.place = null; select(null); } });
function place([x, y]) { const t = $('tip'); t.style.left = Math.min(x + 14, W - t.offsetWidth - 6) + 'px'; t.style.top = Math.max(6, y - 34) + 'px'; }
function tipAt(text, at) { $('tip').textContent = text; $('tip').hidden = false; place(at); }
function hideTip() { $('tip').hidden = true; }

// ---------- controls
const closeSheets = () => { $('left').classList.remove('open'); $('right').classList.remove('open'); };
function openSheet(id) { closeSheets(); $(id).classList.add('open'); }
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openSheet(b.dataset.open));
document.querySelectorAll('[data-close]').forEach(b => b.onclick = closeSheets);
document.querySelectorAll('[data-z]').forEach(b => b.onclick = () => zoomAt(+b.dataset.z));
$('back').onclick = () => { S.place = null; select(null); };
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
function setMode(m) {
  S.mode = m; document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  $('tableView').hidden = m !== 'table'; $('stage').hidden = $('right').hidden = m === 'table'; $('left').hidden = m === 'table' || m === 'quiz'; document.querySelector('main').classList.toggle('two', m === 'quiz'); $('search').value = '';
  document.querySelector('[data-open=left]').hidden = m === 'quiz'; $('prompt').hidden = true; S.quiz = null; S.place = null; $('cross').setAttribute('hidden', ''); svg.classList.remove('pick');
  DATA.states.forEach((s, i) => s.el.setAttribute('aria-label', m === 'quiz' ? 'Region ' + (i + 1) : s.name));
  if (m === 'table') return table();
  measure(); select(null); paint(); closeSheets(); if (m === 'compare') { compare(); openSheet('right'); } if (m === 'quiz') { quizMenu(); openSheet('right'); }
}
$('colour').innerHTML = `<option value="political">States (political)</option><optgroup label="Statistics">${STATS.map(s => `<option value="${s.k}">${s.n}</option>`).join('')}</optgroup>${['Crop', 'Mineral'].map(g => `<optgroup label="Leading ${g.toLowerCase()} producers">${DATA.producers.filter(p => p.group === g).map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</optgroup>`).join('')}`;
$('colour').onchange = e => { S.colour = e.target.value; paint(); if (S.sel) document.querySelectorAll('#gDistricts path').forEach(p => p.style.fill = fillOf(byId[S.sel])); };
function buildLayers() {
  const groups = [...new Set(DATA.layers.map(l => l.group))];
  $('layers').innerHTML = `<label class="layer"><input type="checkbox" value="capital"${S.on.has('capital') ? ' checked' : ''}><svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="currentColor"/></svg><span>State capitals</span></label>` + groups.map(g => {
    const ls = DATA.layers.filter(l => l.group === g).map(l => [l, DATA.places.filter(p => p.layer === l.id && visible(p)).length]).filter(x => x[1]);
    return ls.length ? `<h3>${g}</h3>` + ls.map(([l, n]) => `<label class="layer"><input type="checkbox" value="${l.id}"${S.on.has(l.id) ? ' checked' : ''}>${icon(l)}<span>${l.name}</span><small>${n}</small></label>`).join('') : '';
  }).join('');
  $('toggleAll').textContent = S.on.size > 1 ? 'Hide all' : 'Show all';
  $('boardNote').textContent = { '': '', C: 'Only the places on the official CBSE 2026-27 map list.', c: 'The CBSE map list, plus places for the Class 9 and 10 history topics. Choose "CBSE map list only" to practise for the map question.', I: 'History places are for learning the story; the ICSE map question is in Geography. The ICSE map list is mostly physical features (mountains, rivers, plains, winds). Those are not on this political map, so revise them separately.', S: 'A common core for all state boards. Check your own board\'s syllabus for its exact list.' }[S.board];
}
$('layers').onchange = e => { e.target.checked ? S.on.add(e.target.value) : S.on.delete(e.target.value); $('toggleAll').textContent = S.on.size > 1 ? 'Hide all' : 'Show all'; drawOver(); };
$('toggleAll').onclick = () => { const all = S.on.size <= 1; S.on = new Set(all ? ['capital', ...DATA.layers.map(l => l.id)] : []); buildLayers(); drawOver(); };
$('board').onchange = e => { S.board = e.target.value; buildLayers(); if (S.mode === 'quiz') quizMenu(); else if (S.mode === 'explore') card(); drawOver(); };
// search: plain list of names, the browser does the matching
const index = new Map(), add = (k, f) => { if (!index.has(k.toLowerCase())) { index.set(k.toLowerCase(), f); $('names').append(new Option('', k)); } };
for (const s of DATA.states) { const go = () => select(s.id); add(s.name, go); if (s.alias) add(s.alias, go); }
for (const p of DATA.places) add(p.name, () => { pickPlace(p, true); });
for (const s of DATA.states) s.capital.split('; ').forEach(c => add(c.replace(/ \((summer|winter)\)/, ''), () => { S.on.add('capital'); buildLayers(); select(s.id); }));
for (const d of DATA.districts) add(`${d.n} district, ${byId[d.s].code}`, () => { select(d.s, false); fly([d.c[0] - 90, d.c[1] - 90, d.c[0] + 90, d.c[1] + 90]); });
function search() { const q = $('search').value.trim().toLowerCase(); if (!q) return; const k = index.has(q) ? q : [...index.keys()].find(n => n.startsWith(q)) || [...index.keys()].find(n => n.includes(q)); if (!k) { $('search').setCustomValidity('No match. Try another spelling.'); $('search').reportValidity(); return; } if (S.mode !== 'explore') setMode('explore'); S.place = null; index.get(k)(); $('search').value = ''; }
$('search').addEventListener('input', e => { $('search').setCustomValidity(''); if (e.inputType === 'insertReplacementText' || !e.inputType) search(); });
$('search').addEventListener('keydown', e => { if (e.key === 'Enter') search(); });

function measure() { const r = $('stage').getBoundingClientRect(); if (!r.width) return; W = r.width; H = r.height; $('cross').setAttribute('transform', `translate(${W / 2} ${H / 2})`); }
let first = true;
new ResizeObserver(() => { const c = toWorld([W / 2, H / 2]); measure(); if ($('stage').hidden) return; if (first) { first = false; V.k = fitK(); V.x = W / 2 - (INDIA[0] + INDIA[2]) / 2 * V.k; V.y = H / 2 - (INDIA[1] + INDIA[3]) / 2 * V.k; } else { V.x = W / 2 - c[0] * V.k; V.y = H / 2 - c[1] * V.k; } apply(); }).observe($('stage'));
S.on.add('capital'); buildLayers(); paint(); card();
