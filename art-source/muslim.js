const EM = '#2F5E50', EM2 = '#3F7A66', SAGE = '#7FA487', CORAL = '#E07A66', VERM = '#C9503F', BLUSH = '#F6C9B8', LAPIS = '#2C4F86', CREAM = '#FBF4E4';

function archPath(i, B = 505) {
  const L = 40 + i, Rr = 360 - i;
  return `M${L} ${B - i} V205 C${L} ${128 + i * .3} ${140 + i * .3} ${92 + i * .5} ${200} ${42 + i} C${260 - i * .3} ${92 + i * .5} ${Rr} ${128 + i * .3} ${Rr} 205 V${B - i} Z`;
}
function along(d, n) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
  const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.appendChild(p); document.body.appendChild(sv);
  const len = p.getTotalLength(), out = [];
  for (let k = 0; k < n; k++) { const q = p.getPointAtLength(len * k / n), r = p.getPointAtLength(Math.min(len, len * k / n + 1)); out.push([q.x, q.y, Math.atan2(r.y - q.y, r.x - q.x) * 180 / Math.PI]); }
  sv.remove(); return out;
}
function rosette(x, y, r, cols = [VERM, CORAL, BLUSH], center = LAPIS) {
  let s = '';
  [[12, 1], [10, .72], [8, .48]].forEach(([n, k], j) => {
    for (let i = 0; i < n; i++) s += g(petal(r * k, r * k * .42, { ruffle: .02, freq: 2, tip: .75, base: mix(cols[j], '#5a1a10', .1), edge: mix(cols[j], '#ffffff', .35), stroke: mix(cols[j], '#401008', .5), veins: 3 }), `rotate(${i * 360 / n + j * 12})`);
  });
  s += `<circle r="${f(r * .22)}" fill="${rad([[0, '#6F93C9'], [1, center]], .35, .35, .7)}" stroke="#E6C77E" stroke-width="1"/>`;
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += `<circle cx="${f(Math.cos(a) * r * .13)}" cy="${f(Math.sin(a) * r * .13)}" r="${f(r * .035)}" fill="#F3DC9C"/>`; }
  return g(s, `translate(${x},${y})`, 'filter="url(#soft)"');
}
function tulip(x, y, s, rot, c1 = CORAL, c2 = VERM) {
  const fillS = lin([[0, c2], [.6, c1], [1, mix(c1, '#ffffff', .45)]], 0, 1, 0, 0);
  const fillC = lin([[0, mix(c2, '#300000', .15)], [.7, c2], [1, mix(c1, '#ffffff', .3)]], 0, 1, 0, 0);
  let t = '';
  // side petals with needle tips curving outward
  t += `<path d="M0 0 C-14 -4 -20 -22 -14 -42 C-12 -50 -16 -58 -24 -64 C-10 -62 -2 -50 -2 -36 Z" fill="${fillS}" stroke="${mix(c2, '#300000', .4)}" stroke-width=".6"/>`;
  t += `<path d="M0 0 C14 -4 20 -22 14 -42 C12 -50 16 -58 24 -64 C10 -62 2 -50 2 -36 Z" fill="${fillS}" stroke="${mix(c2, '#300000', .4)}" stroke-width=".6"/>`;
  t += `<path d="M0 2 C-11 -8 -11 -34 -6 -50 C-4 -58 -2 -66 0 -72 C2 -66 4 -58 6 -50 C11 -34 11 -8 0 2 Z" fill="${fillC}" stroke="${mix(c2, '#300000', .4)}" stroke-width=".6"/>`;
  for (const k of [-1, 1]) for (const j of [0, 1, 2]) t += `<path d="M${k * (2 + j * 3)} -6 Q${k * (6 + j * 4)} -30 ${k * (5 + j * 2)} -${48 - j * 6}" stroke="#FFE7D8" stroke-opacity=".55" stroke-width=".7" fill="none"/>`;
  t += `<path d="M0 -4 V-60" stroke="#FFF1E6" stroke-opacity=".7" stroke-width="1"/>`;
  t += `<path d="M-7 2 Q0 10 7 2 L4 8 Q0 12 -4 8Z" fill="${SAGE}"/>`;
  return g(t, `translate(${x},${y}) rotate(${rot}) scale(${s})`, 'filter="url(#soft)"');
}
function carnation(x, y, s, rot) {
  let t = '';
  // calyx
  t += `<path d="M-6 0 C-7 -10 -9 -20 -12 -26 L12 -26 C9 -20 7 -10 6 0Z" fill="${lin([[0, EM], [1, SAGE]], 0, 1, 0, 0)}" stroke="${EM}" stroke-width=".5"/>`;
  t += `<path d="M-4 -2 L-6 -24 M0 -1 L0 -25 M4 -2 L6 -24" stroke="#CFE3C9" stroke-opacity=".6" stroke-width=".5"/>`;
  // fan layers
  const layer = (rad0, rad1, n, col, edge, off) => {
    let pts = [[-rad0 * .35, -26]];
    for (let i = 0; i <= n * 2; i++) { const a = Math.PI + Math.PI * i / (n * 2); const rr = i % 2 ? rad1 : rad1 * .86; pts.push([Math.cos(a) * rr * 1.05, -26 + Math.sin(a) * rr * .8 - off]); }
    pts.push([rad0 * .35, -26]);
    const d = 'M' + pts.map(([a, b]) => `${f(a)} ${f(b)}`).join(' L') + 'Z';
    let o = `<path d="${d}" fill="${lin([[0, col], [1, edge]], 0, 1, 0, 0)}" stroke="${mix(col, '#300000', .4)}" stroke-width=".55"/>`;
    for (let i = 0; i < n; i++) { const a = Math.PI + Math.PI * (i + .5) / n; o += `<path d="M0 -28 L${f(Math.cos(a) * rad1 * .9)} ${f(-26 + Math.sin(a) * rad1 * .72 - off)}" stroke="#FFE9DE" stroke-opacity=".45" stroke-width=".6"/>`; }
    return o;
  };
  t += layer(20, 30, 11, VERM, CORAL, 0);
  t += layer(16, 23, 9, CORAL, BLUSH, 3);
  t += layer(12, 15, 7, mix(VERM, '#ffffff', .2), '#FFF0E8', 6);
  return g(t, `translate(${x},${y}) rotate(${rot}) scale(${s})`, 'filter="url(#soft)"');
}
function pomegranate(x, y, r) {
  let t = `<circle r="${r}" fill="${rad([[0, '#F08C76'], [.6, VERM], [1, '#8E2E24']], .35, .3, .8)}" stroke="#6E2018" stroke-width=".6"/>`;
  t += `<path d="M${-r * .32} ${-r * .9} L${-r * .45} ${-r * 1.35} L${-r * .15} ${-r * 1.12} L0 ${-r * 1.42} L${r * .15} ${-r * 1.12} L${r * .45} ${-r * 1.35} L${r * .32} ${-r * .9}Z" fill="${lin([[0, '#9E3A2C'], [1, '#D4644F']], 0, 1, 0, 0)}" stroke="#6E2018" stroke-width=".5"/>`;
  // cut window with seeds
  t += `<path d="M${-r * .55} ${-r * .1} Q0 ${-r * .7} ${r * .55} ${-r * .1} Q${r * .5} ${r * .62} 0 ${r * .7} Q${-r * .5} ${r * .62} ${-r * .55} ${-r * .1}Z" fill="#FBE3D6" stroke="#E9B7A2" stroke-width=".8"/>`;
  for (let i = 0; i < 26; i++) { const a = R(0, Math.PI * 2), q = Math.sqrt(rnd()) * r * .44; const X = Math.cos(a) * q, Y = Math.sin(a) * q * 1.05 + r * .18; t += `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r * .09)}" ry="${f(r * .12)}" fill="${rad([[0, '#FFC2B4'], [.5, '#E0503E'], [1, '#9C2418']], .35, .3, .7)}" transform="rotate(${f(R(-30, 30))} ${f(X)} ${f(Y)})"/>`; }
  t += `<path d="M${-r * .7} ${-r * .3} Q${-r * .8} ${-r * .7} ${-r * .4} ${-r * .8}" stroke="#ffffff" stroke-opacity=".35" stroke-width="${r * .12}" stroke-linecap="round" fill="none"/>`;
  return g(t, `translate(${x},${y})`, 'filter="url(#soft)"');
}
function blossom(x, y, r) {
  let s = '';
  for (let i = 0; i < 5; i++) s += g(petal(r, r * .7, { ruffle: .03, freq: 2, tip: .7, base: '#F4D9D0', edge: '#FFFFFF', stroke: '#C79A8C', veins: 3 }), `rotate(${i * 72})`);
  s += `<circle r="${r * .25}" fill="#E8C46C"/>`;
  return g(s, `translate(${x},${y})`, 'filter="url(#soft)"');
}
function saz(x, y, L, rot, flip = 1) {
  return leaf(x, y, L, rot, { W: .16, curl: .32 * flip, c1: EM, c2: '#A9C9A6' });
}
function vase(x, y) {
  const body = `M-22 0 C-36 -10 -38 -40 -18 -54 C-12 -58 -10 -64 -12 -72 L12 -72 C10 -64 12 -58 18 -54 C38 -40 36 -10 22 0 Z`;
  let s = `<path d="${body}" fill="${lin([[0, '#1E3A66'], [.45, '#4E78B8'], [.6, '#3A62A0'], [1, '#1B355E']], 0, 0, 1, 0)}" stroke="#B88E3E" stroke-width="1.4"/>`;
  s += `<path d="M-30 -30 H30" stroke="#E6C77E" stroke-width="2"/><path d="M-26 -18 H26 M-34 -40 H34" stroke="#E6C77E" stroke-width=".8"/>`;
  for (let i = -3; i <= 3; i++) s += `<circle cx="${i * 8}" cy="-24" r="1.6" fill="#F6E3A8"/>`;
  s += rosette(0, -44, 6, [CORAL, BLUSH, '#FFF1E6'], '#E6C77E');
  s += `<path d="M-16 -72 H16 L14 -78 H-14Z" fill="${GOLD()}" stroke="#8B6524" stroke-width=".6"/><path d="M-20 0 H20 L24 6 H-24Z" fill="${GOLD()}" stroke="#8B6524" stroke-width=".6"/>`;
  s += `<path d="M-14 -50 Q-22 -30 -14 -10" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return g(s, `translate(${x},${y})`, 'filter="url(#softer)"');
}
function halfTree() {
  seed = 5;
  let s = '';
  s += stem('M200 430 C170 432 140 420 116 400', EM, 2) + stem('M200 382 C168 380 132 356 108 330', EM, 2) + stem('M200 322 C176 312 146 288 128 258', EM, 2) + stem('M200 268 C186 254 166 226 150 206', EM, 1.8) + stem('M200 210 C190 196 176 176 164 150', EM, 1.6);
  s += saz(198, 428, 92, -62, 1) + saz(198, 300, 70, -40, 1) + saz(196, 360, 52, -105, -1);
  s += leaf(150, 420, 22, -140, { c1: EM2, W: .25 }) + leaf(140, 360, 20, -20, { c1: EM2, W: .25 }) + leaf(160, 290, 18, -150, { c1: EM2, W: .25 }) + leaf(176, 240, 16, -20, { c1: EM2, W: .25 }) + leaf(182, 190, 14, -150, { c1: EM2, W: .25 });
  s += pomegranate(112, 394, 15);
  s += carnation(104, 330, .95, -42);
  s += tulip(128, 258, .82, -24);
  s += rosette(150, 204, 13);
  s += tulip(164, 152, .6, -12, '#F09A86', CORAL);
  s += blossom(84, 266, 6) + blossom(92, 452, 5.5) + blossom(80, 196, 5) + blossom(146, 116, 4.5) + blossom(166, 470, 5);
  return s;
}
function spandrel() {
  let s = '';
  s += scroll(70, 64, .7, -20, 1, GOLD()) + scroll(100, 46, .55, 30, 1, GOLD());
  s += rosette(62, 52, 7, [CORAL, BLUSH, '#FFF1E6'], LAPIS);
  return s;
}
function muslimHero() {
  DEFS = []; seed = 3;
  const gold = GOLD();
  let s = '';
  // panel
  s += `<rect x="24" y="26" width="352" height="492" rx="6" fill="${lin([[0, EM2], [1, EM]], 0, 0, 0, 1)}"/>`;
  s += `<rect x="24" y="26" width="352" height="492" rx="6" fill="none" stroke="${gold}" stroke-width="3" filter="url(#gild)"/>`;
  s += `<rect x="31" y="33" width="338" height="478" rx="4" fill="none" stroke="#E6C77E" stroke-width=".8"/>`;
  // spandrel ornaments
  s += spandrel() + g(spandrel(), 'translate(400,0) scale(-1,1)');
  // arch band
  s += `<path d="${archPath(0)}" fill="${EM}"/>`;
  along(archPath(8), 70).forEach(([x, y], k) => { s += k % 2 ? `<circle cx="${f(x)}" cy="${f(y)}" r="1.6" fill="#F3DC9C"/>` : g(`<path d="M0 -4 L3 0 L0 4 L-3 0Z" fill="${CORAL}" stroke="#F3DC9C" stroke-width=".5"/>`, `translate(${f(x)},${f(y)})`); });
  s += `<path d="${archPath(0)}" fill="none" stroke="${gold}" stroke-width="2.6" filter="url(#gild)"/>`;
  s += `<path d="${archPath(16)}" fill="${rad([[0, '#FFFBF1'], [.7, CREAM], [1, '#F1E5CB']], .5, .45, .75)}" stroke="${gold}" stroke-width="3" filter="url(#gild)"/>`;
  s += `<path d="${archPath(22)}" fill="none" stroke="#D8B66E" stroke-width=".7" stroke-dasharray="1 3"/>`;
  // apex finial
  s += rosette(200, 26, 9, [CORAL, BLUSH, '#FFF1E6'], LAPIS);
  // tree
  s += stem('M200 432 V92', EM, 2.6);
  const half = halfTree();
  s += half + g(half, 'translate(400,0) scale(-1,1)');
  seed = 77;
  s += rosette(200, 232, 19);
  s += carnation(200, 175, .7, 0);
  s += tulip(200, 108, 1.15, 0);
  s += vase(200, 488);
  s += `<path d="M120 490 H280" stroke="${gold}" stroke-width="1.4"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 10 380 520" width="760" height="1040"><defs>${FILTERS}${DEFS.join('')}</defs><g>${s}</g></svg>`;
}
function muslimCorner() {
  DEFS = []; seed = 9;
  let s = '';
  s += stem('M100 190 V70', EM, 2) + stem('M100 160 C80 150 64 132 56 112', EM, 1.6) + stem('M100 160 C120 150 136 132 144 112', EM, 1.6);
  s += saz(100, 186, 60, -50, 1) + saz(100, 186, 60, 50, -1);
  s += carnation(56, 112, .62, -35) + pomegranate(146, 108, 11) + tulip(100, 80, .85, 0);
  s += blossom(70, 70, 5) + blossom(132, 66, 4.5) + rosette(100, 140, 8);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="26 10 148 186" width="680" height="855"><defs>${FILTERS}${DEFS.join('')}</defs><g>${s}</g></svg>`;
}
