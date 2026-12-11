// ---------- helpers ----------
let seed = 7;
function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const R = (a, b) => a + (b - a) * rnd();
const f = (n) => n.toFixed(2);
let uid = 0; const id = (p) => `${p}${uid++}`;
let DEFS = [];
function smooth(pts, closed = true) {
  const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
function lin(stops, x1 = 0, y1 = 1, x2 = 0, y2 = 0, units = 'objectBoundingBox') {
  const i = id('g');
  DEFS.push(`<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="${units}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);
  return `url(#${i})`;
}
function rad(stops, cx = .5, cy = .5, r = .5) {
  const i = id('r');
  DEFS.push(`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);
  return `url(#${i})`;
}
const g = (inner, tr = '', extra = '') => `<g transform="${tr}" ${extra}>${inner}</g>`;
function mix(a, b, t) {
  const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = h(a), B = h(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const FILTERS = `
<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.6" flood-color="#5a3a2a" flood-opacity=".22"/></filter>
<filter id="softer" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#6b4a2a" flood-opacity=".18"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .3  0 0 0 .06 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter>
<filter id="wash" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter>
<filter id="gild" x="-10%" y="-10%" width="120%" height="120%">
  <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/>
  <feSpecularLighting in="b" surfaceScale="3" specularConstant=".9" specularExponent="22" lighting-color="#fff6dc" result="s"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
  <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
  <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".75" k4="0" result="lit"/>
  <feDropShadow in="lit" dx="0" dy="1.5" stdDeviation="1.5" flood-color="#5b4216" flood-opacity=".35"/>
</filter>`;
const GOLD = () => lin([[0, '#FFF3CF'], [.22, '#E6C982'], [.45, '#B98E3E'], [.62, '#F1DC9E'], [.8, '#C49A4A'], [1, '#8E6A2A']], 0, 0, 1, 1);

// ---------- petal ----------
function petal(L, W, opt = {}) {
  const { ruffle = .06, freq = 5, tip = .8, base = '#E58FA0', edge = '#FCE9EC', stroke = '#C46A7C', veins = 6, cup = 0 } = opt;
  const pts = [];
  const N = 10;
  const wv = (v) => W * Math.pow(Math.sin(Math.PI * Math.min(1, v / tip * .5 + .0001)), .75);
  for (let i = 1; i <= N; i++) { const v = (i / N) * tip; pts.push([-wv(v), -L * v]); }
  const Wt = wv(tip), M = 14, ph = R(0, 6);
  for (let j = 1; j < M; j++) {
    const t = -1 + (2 * j) / M;
    const x = t * Wt;
    const y = -L * (tip + (1 - tip) * Math.cos(t * Math.PI / 2)) + L * ruffle * Math.sin(freq * t * Math.PI + ph) * (1 - .4 * Math.abs(t));
    pts.push([x, y]);
  }
  for (let i = N; i >= 1; i--) { const v = (i / N) * tip; pts.push([wv(v), -L * v]); }
  pts.push([0, 0]);
  const d = smooth(pts);
  const fill = lin([[0, base], [.55, mix(base, edge, .55)], [1, edge]], 0, 1, 0, 0);
  let out = `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-opacity=".45" stroke-width=".5"/>`;
  // veins
  let v = '';
  for (let k = 0; k < veins; k++) {
    const t = -0.8 + 1.6 * (k / (veins - 1 || 1));
    v += `<path d="M0 ${-L * .05} Q${f(t * W * .35)} ${f(-L * .45)} ${f(t * Wt * .7)} ${f(-L * tip * .95)}" stroke="${stroke}" stroke-opacity=".18" stroke-width=".45" fill="none"/>`;
  }
  // highlight
  out += v + `<path d="M${f(-W * .15)} ${f(-L * .2)} Q${f(-W * .35)} ${f(-L * .55)} ${f(-W * .1)} ${f(-L * .85)}" stroke="#fff" stroke-opacity=".35" stroke-width="${f(W * .12)}" stroke-linecap="round" fill="none"/>`;
  if (cup) out += `<path d="M${f(-Wt * .8)} ${f(-L * tip)} Q0 ${f(-L * (tip - cup))} ${f(Wt * .8)} ${f(-L * tip)}" stroke="${stroke}" stroke-opacity=".3" stroke-width=".7" fill="none"/>`;
  return out;
}

// ---------- rose ----------
function rose(x, y, r, pal, rot = 0) {
  const { base, edge, stroke, deep } = pal;
  let s = '';
  const rings = [[8, 1, .62, .08], [7, .86, .6, .07], [6, .7, .6, .06], [5, .54, .62, .05]];
  rings.forEach(([n, l, w, ru], k) => {
    const off = R(0, 360);
    let ring = '';
    for (let i = 0; i < n; i++) {
      const a = off + i * 360 / n + R(-8, 8);
      ring += g(petal(r * l * R(.92, 1.05), r * w * l * R(.9, 1.1), { ruffle: ru, freq: R(2, 4), tip: .78, base: mix(base, deep, k * .12), edge, stroke, veins: 5, cup: .05 }), `rotate(${f(a)})`);
    }
    s += g(ring, '', 'filter="url(#soft)"');
  });
  // cupped inner petals as arcs
  for (let k = 0; k < 7; k++) {
    const rr = r * (.42 - k * .05), a0 = R(0, 360), span = R(160, 260);
    const a1 = a0 * Math.PI / 180, a2 = (a0 + span) * Math.PI / 180;
    const p = (a, q) => [Math.cos(a) * q, Math.sin(a) * q];
    const A = p(a1, rr), B = p(a2, rr), C = p((a1 + a2) / 2, rr * 1.25), D = p((a1 + a2) / 2, rr * .55);
    const fill = lin([[0, mix(base, deep, .45)], [1, edge]], .5, 1, .5, 0);
    s += `<path d="M${f(A[0])} ${f(A[1])} Q${f(C[0])} ${f(C[1])} ${f(B[0])} ${f(B[1])} Q${f(D[0])} ${f(D[1])} ${f(A[0])} ${f(A[1])}Z" fill="${fill}" stroke="${stroke}" stroke-opacity=".5" stroke-width=".5" filter="url(#soft)"/>`;
  }
  s += `<circle r="${f(r * .1)}" fill="${mix(deep, '#000000', .1)}" opacity=".55"/>`;
  return g(s, `translate(${x},${y}) rotate(${rot})`);
}
// ---------- peony ----------
function peony(x, y, r, pal, rot = 0) {
  const { base, edge, stroke, deep } = pal;
  let s = '';
  const rings = [[9, 1, .62, .05], [9, .86, .62, .05], [8, .7, .64, .045], [7, .56, .66, .04], [6, .42, .66, .04]];
  rings.forEach(([n, l, w, ru], k) => {
    const off = R(0, 360); let ring = '';
    for (let i = 0; i < n; i++) {
      const a = off + i * 360 / n + R(-10, 10);
      ring += g(petal(r * l * R(.85, 1.08), r * w * l * R(.85, 1.15), { ruffle: ru, freq: R(3, 5), tip: .76, base: mix(base, deep, k * .1), edge, stroke, veins: 7 }), `rotate(${f(a)})`);
    }
    s += g(ring, '', 'filter="url(#soft)"');
  });
  // stamens
  let st = '';
  for (let i = 0; i < 60; i++) {
    const a = R(0, Math.PI * 2), q = Math.sqrt(rnd()) * r * .2;
    const X = Math.cos(a) * q, Y = Math.sin(a) * q;
    st += `<line x1="0" y1="0" x2="${f(X)}" y2="${f(Y)}" stroke="#D9A94A" stroke-width=".4" opacity=".6"/><circle cx="${f(X)}" cy="${f(Y)}" r="${f(R(.8, 1.5))}" fill="${rnd() > .5 ? '#F2C960' : '#DDA13A'}"/>`;
  }
  s += `<circle r="${f(r * .1)}" fill="#E7D28A"/>` + st;
  return g(s, `translate(${x},${y}) rotate(${rot})`);
}
// ---------- small flowers ----------
function forget(x, y, r, col = '#9DBBE3', rot = 0) {
  let s = '';
  for (let i = 0; i < 5; i++) s += g(petal(r, r * .62, { ruffle: .02, freq: 2, tip: .7, base: mix(col, '#ffffff', .1), edge: mix(col, '#ffffff', .6), stroke: mix(col, '#203060', .4), veins: 3 }), `rotate(${i * 72})`);
  s += `<circle r="${f(r * .28)}" fill="#F6E7A8"/><circle r="${f(r * .12)}" fill="#E1A93E"/>`;
  return g(s, `translate(${x},${y}) rotate(${rot})`, 'filter="url(#soft)"');
}
function bud(x, y, L, rot, pal) {
  const fill = lin([[0, pal.deep], [1, pal.edge]], 0, 1, 0, 0);
  const s = `<path d="M0 0 C${-L * .45} ${-L * .3} ${-L * .3} ${-L * .9} 0 ${-L} C${L * .3} ${-L * .9} ${L * .45} ${-L * .3} 0 0Z" fill="${fill}" stroke="${pal.stroke}" stroke-opacity=".5" stroke-width=".5"/>` +
    `<path d="M0 ${-L * .1} C${-L * .2} ${-L * .4} ${-L * .05} ${-L * .8} ${L * .12} ${-L * .95}" stroke="${pal.stroke}" stroke-opacity=".4" stroke-width=".6" fill="none"/>` +
    [-1, 0, 1].map((k) => `<path d="M0 ${L * .05} Q${f(k * L * .3)} ${f(-L * .25)} ${f(k * L * .2)} ${f(-L * .55)}" stroke="#6E9A63" stroke-width="${f(L * .07)}" stroke-linecap="round" fill="none"/>`).join('');
  return g(s, `translate(${x},${y}) rotate(${rot})`, 'filter="url(#soft)"');
}
// ---------- leaves ----------
function leaf(x, y, L, rot, opt = {}) {
  const { c1 = '#7FA66F', c2 = '#C9DDB3', serr = 1, W = .3, curl = .12 } = opt;
  const N = 22, left = [], right = [];
  for (let i = 0; i <= N; i++) {
    const v = i / N, w = L * W * Math.pow(Math.sin(Math.PI * v), .85) * (1 - .25 * v);
    const z = serr && i % 2 ? L * .012 : 0;
    const bend = L * curl * Math.sin(Math.PI * v * .9);
    left.push([-w - z + bend, -L * v]); right.push([w + z + bend, -L * v]);
  }
  const d = smooth([...left, ...right.reverse()]);
  const fill = lin([[0, c1], [.5, mix(c1, c2, .4)], [1, c2]], 0, 0, 1, 1);
  let s = `<path d="${d}" fill="${fill}" stroke="${mix(c1, '#203018', .4)}" stroke-opacity=".5" stroke-width=".6"/>`;
  s += `<path d="${smooth([[0, 0], [L * curl * .5, -L * .4], [L * curl * .9, -L * .7], [L * curl * .3, -L * .98]], false)}" stroke="#F4F7E8" stroke-opacity=".7" stroke-width="${f(L * .012 + .4)}" fill="none"/>`;
  for (let k = 1; k < 8; k++) {
    const v = k / 9, bx = L * curl * Math.sin(Math.PI * v * .9), w = L * W * Math.pow(Math.sin(Math.PI * v), .85) * .8;
    s += `<path d="M${f(bx)} ${f(-L * v)} q${f(-w * .5)} ${f(-L * .03)} ${f(-w)} ${f(-L * .09)}M${f(bx)} ${f(-L * v)} q${f(w * .5)} ${f(-L * .03)} ${f(w)} ${f(-L * .09)}" stroke="#F4F7E8" stroke-opacity=".45" stroke-width=".5" fill="none"/>`;
  }
  s += `<path d="${smooth(left.slice(2, 16).map(([a, b]) => [a * .55, b]), false)}" stroke="#ffffff" stroke-opacity=".25" stroke-width="${f(L * .05)}" fill="none" stroke-linecap="round"/>`;
  return g(s, `translate(${x},${y}) rotate(${rot})`, 'filter="url(#soft)"');
}
function stem(d, c = '#7C9F6B', w = 1.4) { return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; }
function scroll(x, y, s, rot, flip = 1, col) {
  // gilded C-scroll with curl
  const d = `M0 0 C${20 * flip} -6 ${34 * flip} -24 ${26 * flip} -38 C${20 * flip} -48 ${6 * flip} -44 ${8 * flip} -34 C${10 * flip} -27 ${18 * flip} -28 ${18 * flip} -34`;
  return g(`<path d="${d}" stroke="${col}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#FFF3CF" stroke-opacity=".7" stroke-width="1" fill="none" stroke-linecap="round" transform="translate(-.6,-.6)"/>`, `translate(${x},${y}) rotate(${rot}) scale(${s})`, 'filter="url(#gild)"');
}
