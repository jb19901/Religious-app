const pink = { base: '#E79AAA', edge: '#FDF0F1', stroke: '#B8667A', deep: '#C9637B' };
const blush = { base: '#F1BFC3', edge: '#FFF8F4', stroke: '#C58C8F', deep: '#D78F98' };
const peach = { base: '#F2B98A', edge: '#FFF6E6', stroke: '#C98A5A', deep: '#E0955E' };
const butter = { base: '#F1D27E', edge: '#FFFBEA', stroke: '#C9A247', deep: '#E2B24E' };
const cream = { base: '#EED9BD', edge: '#FFFDF8', stroke: '#BFA37E', deep: '#E1C29A' };

function crossShape(cx, top, bot, armY, half, armL, armR, gold, pr = 2.1, sp = 8) {
  const pathD = `M${cx - half} ${top} H${cx + half} V${armY - half} H${armR} V${armY + half} H${cx + half} V${bot} H${cx - half} V${armY + half} H${armL} V${armY - half} H${cx - half} Z`;
  let s = `<path d="${pathD}" fill="${gold}" stroke="#8B6524" stroke-width="1.2"/>`;
  const i = half * .45;
  const inner = `M${cx - i} ${top + 10} H${cx + i} V${armY - i} H${armR - 10} V${armY + i} H${cx + i} V${bot - 10} H${cx - i} V${armY + i} H${armL + 10} V${armY - i} H${cx - i} Z`;
  s += `<path d="${inner}" fill="${lin([[0, '#FFF8E2'], [.5, '#F0DCA6'], [1, '#D9B76D']], 0, 0, 1, 1)}" stroke="#A47B33" stroke-width=".8"/>`;
  // pearls along the bevel
  const pearl = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="${pr}" fill="${rad([[0, '#FFFFFF'], [.6, '#F4EEE4'], [1, '#CDBFA8']], .35, .35, .7)}"/>`;
  let p = '';
  for (let y = top + 14; y < bot - 10; y += sp) if (Math.abs(y - armY) > half + 2) { p += pearl(cx - half + pr * 1.9, y) + pearl(cx + half - pr * 1.9, y); }
  for (let x = armL + 14; x < armR - 10; x += sp) if (Math.abs(x - cx) > half + 2) { p += pearl(x, armY - half + pr * 1.9) + pearl(x, armY + half - pr * 1.9); }
  s += p;
  return s;
}
function trefoil(x, y, dir, gold) {
  const v = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir], p = [-v[1], v[0]];
  const c = (dx, dy, r) => `<circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${r}" fill="${gold}" stroke="#8B6524" stroke-width="1"/><circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${r * .45}" fill="${rad([[0, '#E9FBFA'], [.6, '#A8D8D8'], [1, '#5E9FA6']], .35, .35, .7)}" stroke="#A47B33" stroke-width=".6"/>`;
  return c(v[0] * 20, v[1] * 20, 13) + c(p[0] * 17 + v[0] * 4, p[1] * 17 + v[1] * 4, 10.5) + c(-p[0] * 17 + v[0] * 4, -p[1] * 17 + v[1] * 4, 10.5);
}
function gem(x, y, r) {
  let s = `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="${GOLD()}" stroke="#8B6524" stroke-width="1"/>`;
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; s += `<circle cx="${f(x + Math.cos(a) * (r + 5))}" cy="${f(y + Math.sin(a) * (r + 5))}" r="1.9" fill="#FFFDF6" stroke="#C9B48A" stroke-width=".3"/>`; }
  const n = 8, pts = [...Array(n)].map((_, i) => [x + Math.cos(i / n * Math.PI * 2 + Math.PI / 8) * r, y + Math.sin(i / n * Math.PI * 2 + Math.PI / 8) * r]);
  const tones = ['#BFE7E8', '#8CCBD0', '#6FB5BD', '#A6DCDD', '#D7F3F1', '#7EC0C7', '#5FA6B0', '#9FD6D9'];
  pts.forEach((pt, i) => { const q = pts[(i + 1) % n]; s += `<path d="M${x} ${y} L${f(pt[0])} ${f(pt[1])} L${f(q[0])} ${f(q[1])}Z" fill="${tones[i]}" stroke="#E9FFFF" stroke-width=".5"/>`; });
  s += `<polygon points="${pts.map(([a, b]) => `${f(x + (a - x) * .5)},${f(y + (b - y) * .5)}`).join(' ')}" fill="#DDF7F6" opacity=".75" stroke="#ffffff" stroke-width=".6"/>`;
  s += `<path d="M${x - r * .3} ${y - r * .25} l${r * .25} ${-r * .12}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  return s;
}

function catholicHero() {
  seed = 11; DEFS = [];
  const gold = GOLD();
  let s = '';
  s += `<ellipse cx="200" cy="190" rx="150" ry="160" filter="url(#blur)" fill="${rad([[0, '#FFF3D0', .9], [.35, '#FFF6DA', .55], [.7, '#FFF8E6', .15], [1, '#FFF8E6', 0]])}"/>`;
  // rays
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; s += `<line x1="${f(200 + Math.cos(a) * 60)}" y1="${f(167 + Math.sin(a) * 60)}" x2="${f(200 + Math.cos(a) * (i % 2 ? 140 : 170))}" y2="${f(167 + Math.sin(a) * (i % 2 ? 140 : 170))}" stroke="#E8CF8E" stroke-opacity="${i % 2 ? .18 : .3}" stroke-width="${i % 2 ? .6 : 1}"/>`; }
  // back foliage and sprays
  s += stem('M150 70 C120 60 104 40 110 14', '#8AAE7A', 1.2) + stem('M250 70 C280 60 296 40 290 14', '#8AAE7A', 1.2);
  s += leaf(118, 38, 22, -70, { W: .28 }) + leaf(112, 24, 18, -110, { W: .28 }) + leaf(282, 38, 22, 70, { W: .28 }) + leaf(288, 24, 18, 110, { W: .28 });
  s += forget(110, 14, 6) + forget(122, 8, 4.5) + forget(290, 14, 6) + forget(278, 8, 4.5);
  s += scroll(176, 64, .9, -10, -1, gold) + scroll(224, 64, .9, 10, 1, gold);
  // cross
  s += g(crossShape(200, 52, 400, 167, 17, 88, 312, gold) + trefoil(200, 52, 'up', gold) + trefoil(200, 400, 'down', gold) + trefoil(88, 167, 'left', gold) + trefoil(312, 167, 'right', gold), '', 'filter="url(#gild)"');
  s += g(gem(200, 167, 15), '', 'filter="url(#softer)"');
  // leaves behind flowers
  s += leaf(150, 240, 70, -120, {}) + leaf(140, 255, 60, -150, { c1: '#6C9563' }) + leaf(160, 270, 50, -200, { c1: '#8DB07A' });
  s += leaf(255, 270, 72, 115, {}) + leaf(268, 285, 58, 150, { c1: '#6C9563' }) + leaf(250, 300, 48, 200);
  s += leaf(200, 400, 40, -140, { c1: '#6C9563' }) + leaf(200, 400, 40, 140) + leaf(178, 395, 30, -100) + leaf(222, 395, 30, 100);
  // sprays of small flowers
  s += stem('M135 250 C110 270 96 290 90 320') + stem('M270 280 C300 300 312 320 316 345');
  [[92, 318], [100, 300], [84, 300], [108, 285]].forEach(([x, y], i) => s += forget(x, y, 6 + (i % 2), '#A7C2E6', i * 20));
  [[316, 345], [306, 330], [322, 328], [296, 315]].forEach(([x, y], i) => s += forget(x, y, 6 + (i % 2), '#A7C2E6', i * 30));
  s += bud(120, 290, 22, -150, pink) + bud(296, 248, 20, 55, peach) + bud(170, 300, 16, -170, blush);
  // main blooms
  s += peony(150, 222, 54, blush, 10);
  s += rose(258, 248, 46, peach, 0);
  s += rose(205, 300, 30, pink, 20);
  s += peony(238, 200, 22, butter, 0);
  s += rose(200, 402, 26, blush, 0);
  s += forget(186, 260, 7, '#A7C2E6') + forget(175, 282, 6, '#A7C2E6') + forget(232, 286, 6.5, '#A7C2E6');
  // falling petals
  [[70, 380, 30], [330, 410, 140], [110, 440, 210]].forEach(([x, y, r]) => s += g(petal(14, 9, { ruffle: .05, base: '#F1BFC3', edge: '#FFF8F4', stroke: '#C58C8F' }), `translate(${x},${y}) rotate(${r})`, 'opacity=".8" filter="url(#soft)"'));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" width="800" height="920"><defs>${FILTERS}${DEFS.join('')}</defs><g filter="url(#wash)">${s}</g></svg>`;
}

function catholicCorner() {
  seed = 21; DEFS = [];
  const gold = GOLD();
  let s = '';
  s += g(crossShape(140, 30, 150, 70, 9, 100, 180, gold, 1, 4.5), '', 'filter="url(#gild)"');
  s += leaf(110, 120, 46, -110) + leaf(112, 130, 40, -150, { c1: '#6C9563' }) + leaf(170, 140, 42, 120) + leaf(150, 160, 30, 170, { c1: '#6C9563' });
  s += stem('M100 130 C80 140 70 150 62 168');
  s += forget(62, 168, 6) + forget(72, 156, 5.5) + forget(56, 152, 5);
  s += peony(112, 110, 32, blush, 0) + rose(160, 132, 26, peach, 10) + bud(186, 112, 14, 50, pink) + forget(136, 150, 6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 10 170 170" width="680" height="680"><defs>${FILTERS}${DEFS.join('')}</defs><g>${s}</g></svg>`;
}
