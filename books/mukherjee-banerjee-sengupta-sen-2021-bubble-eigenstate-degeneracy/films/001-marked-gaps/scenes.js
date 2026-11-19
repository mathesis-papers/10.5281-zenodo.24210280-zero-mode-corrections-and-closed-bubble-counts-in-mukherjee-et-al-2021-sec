/* 以编号圆环为舞台：每帧只由脚本时间决定。共用已安装的影片引擎。 */
'use strict';
FILM.hud = false;
function choose(n, k) {
  if (k < 0 || k > n || n < 0) return 0;
  k = Math.min(k, n - k);
  let v = 1;
  for (let j = 1; j <= k; j++) v = v * (n - k + j) / j;
  return Math.round(v);
}
function placements(L, n) { return L * choose(L - 4 * n - 1, n - 1) / n; }
function countAt(L, E) {
  let v = E === 0 ? 1 : 0;
  for (let n = 1; n <= Math.floor(L / 5); n++)
    if (Math.abs(E) <= n && (n + E) % 2 === 0) v += placements(L, n) * choose(n, (n + E) / 2);
  return v;
}
function textLine(s, x, y, a = 1, size = 34, colour = C.white, align = 'left') {
  txt(s, x, y, {size, fam: F.math, c: colour, a, align});
}
function heading(en, zh, y = 220) {
  txt(en, 125, y, {size: 44, fam: F.disp, w: 700, c: C.white});
  txt(zh, 125, y + 55, {size: 30, fam: F.zh, c: C.cyan});
}
function credit() {
  txt('Haobo Ma · Wenlin Zhang | version 3', 125, 825, {size: 22, fam: F.mono, c: C.dim});
}
function ring(L, centres, labels = [], marked = -1, cx = 475, cy = 550, r = 200, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = C.dim; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
  for (let i = 1; i <= L; i++) {
    const th = -Math.PI / 2 + TAU * (i - 1) / L;
    const x = cx + r * Math.cos(th), y = cy + r * Math.sin(th);
    const index = centres.indexOf(i), active = index >= 0;
    ctx.beginPath(); ctx.arc(x, y, active ? 20 : 9, 0, TAU);
    ctx.fillStyle = i === marked ? C.now : active ? C.cyan : C.dim; ctx.fill();
    txt(String(i), cx + (r + 39) * Math.cos(th), cy + (r + 39) * Math.sin(th) + 8,
      {size: L > 12 ? 23 : 28, fam: F.mono, align: 'center', c: C.white, a});
    if (active && labels[index])
      txt(labels[index], x, y + 9, {size: 24, fam: F.mono, w: 700, align: 'center', c: C.bg, a});
    if (i === marked) {
      ctx.strokeStyle = C.now; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 29, 0, TAU); ctx.stroke();
    }
  }
  ctx.restore();
}
function gapArc(L, start, gap, label, cx = 475, cy = 550, r = 155, a = 1) {
  const s = -Math.PI / 2 + TAU * (start - 1) / L;
  const e = s + TAU * gap / L;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.mag; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, r, s + .04, e - .04); ctx.stroke();ctx.restore();
  textLine(label, cx + (r - 32) * Math.cos((s + e) / 2), cy + (r - 32) * Math.sin((s + e) / 2) + 10, a, 31, C.mag, 'center');
}
SCENES.question = S => {
  heading('HOW MANY ZERO-ENERGY ARRANGEMENTS?', '十个位置，零能量有多少种？');
  const p = Math.min(4, Math.floor(at(S, 2, 8) * 5));
  ring(10, [p + 1, p + 6], at(S, 1, .6) ? ['X','Y'] : []);
  panel(900, 320, 850, 430, 1, C.cyan, 'NUMBERED SITES');
  textLine('gap ≥ 5', 980, 400, at(S, 0, .8), 48);
  textLine('X : +1       Y : −1', 980, 480, at(S, 1, .8), 39);
  textLine('5 position sets × 2 labels', 980, 575, at(S, 2, .8), 38);
  textLine('D₁₀(0) = 1 + 5 × 2 = ' + countAt(10,0), 980, 660, at(S, 2, 1, 3), 38, C.cyan);
  credit(); badge(at(S, 2, .6), 'computed');
};
SCENES.mark = S => {
  heading('COUNT MARKED ARRANGEMENTS FIRST', '先标记，再消去标记');
  const mark = at(S, 1, 5) > .5 ? 6 : 1;
  ring(10, [1,6], [], mark);
  gapArc(10, 1, 5, '5'); gapArc(10, 6, 5, '5');
  panel(900, 320, 850, 440, 1, C.cyan, 'START + ORDERED GAPS');
  textLine('a = ' + mark + '       gaps = (5, 5)', 960, 410, at(S, 0, .8), 37);
  textLine('10 starts × 1 gap list', 960, 510, at(S, 1, .8), 40);
  textLine('2 marks for each centre set', 960, 600, at(S, 1, .8, 3), 36);
  textLine('A₁₀,₂ = 10 ÷ 2 = ' + placements(10,2), 960, 690, at(S, 2, .8), 42, C.cyan);
  credit();badge(at(S, 1, .6), 'computed');
};
SCENES.gaps = S => {
  heading('SUBTRACT FOUR FROM EVERY GAP', '间距减四，变成正整数拆分');
  ring(16, [1,6,11], [], 1);
  gapArc(16,1,5,'5');gapArc(16,6,5,'5');gapArc(16,11,6,'6');
  panel(900, 300, 850, 475, 1, C.cyan, 'L = 16, n = 3');
  textLine('(5, 5, 6)  →  (1, 1, 2)', 955, 390, at(S,0,.8), 41);
  textLine('r₁ + r₂ + r₃ = 16 − 4 × 3 = 4', 955, 465, at(S,1,.8), 33);
  textLine('●  |  ●  |  ●  ●', 1010, 555, at(S,2,.8), 49, C.mag);
  textLine('Choose 2 cuts among 3 spaces', 955, 625, at(S,2,.8,2), 33);
  textLine('A₁₆,₃ = 16 × ' + choose(3,2) + ' ÷ 3 = ' + placements(16,3), 955, 710, at(S,2,.8,5), 38, C.cyan);
  credit();badge(at(S,2,.5), 'computed');
};
SCENES.labels = S => {
  heading('RESTORE THE POSITIVE AND NEGATIVE LABELS', '位置组数乘上标签数');
  const swap = at(S,1,6) > .5;
  ring(10, [1,6], swap ? ['Y','X'] : ['X','Y']);
  panel(900, 310, 850, 455, 1, C.cyan, 'ENERGY SELECTS THE LABEL COUNT');
  textLine('k positive + (n − k) negative', 955, 400, at(S,0,.8), 34);
  textLine('E = 2k − n', 955, 480, at(S,0,.8,3), 48);
  textLine('k = (n + E) / 2', 955, 570, at(S,1,.8), 44);
  textLine('n = 2, E = 0  →  XY or YX', 955, 650, at(S,1,.8,4), 36);
  textLine('Forbidden parity or range → 0', 955, 720, at(S,2,.8), 33, C.mag);
  credit();badge(at(S,1,.5), 'computed');
};
SCENES.formula = S => {
  heading('ADD EVERY POSSIBLE CENTRE NUMBER', '对所有可容纳中心数求和');
  panel(170, 300, 1580, 340, 1, C.cyan, 'EXACT ENUMERATION');
  textLine('D_L(E) = [E = 0] + Σₙ A_L,n bₙ(E)', 960, 395, at(S,0,.8), 52, C.white, 'center');
  textLine('A_L,n = L × C(L − 4n − 1, n − 1) / n', 960, 490, at(S,0,.8,3), 42, C.white, 'center');
  textLine('C(a,b): choose b of a     1 ≤ n ≤ floor(L/5)', 960, 550, at(S,0,.8,5), 30, C.cyan, 'center');
  textLine('bₙ(E) = C(n, (n + E)/2), if allowed; otherwise 0', 960, 610, at(S,0,.8,7), 32, C.cyan, 'center');
  textLine('Lean: finite centre sets and X-labelled subsets', 960, 705, at(S,1,.8), 35, C.lean, 'center');
  textLine('Earlier enumerator: Hoshino; Brown–Hoshino', 960, 770, at(S,2,.8), 32, C.dim, 'center');
  credit();badge(at(S,1,.6), 'lean');
};
SCENES.boundary = S => {
  heading('KEEP THE COUNT AND ITS BOUNDARY TOGETHER', '公式有用，也有明确边界');
  const bubble = countAt(14,2);
  panel(170, 300, 1580, 470, 1, C.argued, 'L = 14, E = +2');
  textLine('BUBBLE SPACE', 260, 385, at(S,0,.8), 38);
  ctx.save();ctx.fillStyle=C.cyan;ctx.globalAlpha=at(S,0,1);ctx.fillRect(260,420,1000*bubble/36,55);ctx.restore();
  textLine(String(bubble), 1310, 463, at(S,0,.8), 48, C.cyan);
  textLine('FULL SPECTRUM: ADD AN ORTHOGONAL STATE', 260, 550, at(S,1,.8), 34);
  ctx.save();ctx.globalAlpha=at(S,1,1);ctx.fillStyle=C.cyan;ctx.fillRect(260,585,1000*bubble/36,55);ctx.fillStyle=C.argued;ctx.fillRect(260+1000*bubble/36,585,1000/36,55);ctx.restore();
  textLine('≥ ' + (bubble+1), 1310, 630, at(S,1,.8), 48, C.argued);
  textLine('More in the reading: balanced kernels and resonant fields', 260, 725, at(S,2,.8), 31, C.dim);
  credit();badge(at(S,1,.6), 'argued');
};
FILM.poster = () => {
  ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
  heading('MARK ONE BUBBLE ON THE RING', '在圆环上标记一个泡', 165);
  ring(10,[1,6],['X','Y'],1,475,535,230);
  gapArc(10,1,5,'5',475,535,177);gapArc(10,6,5,'5',475,535,177);
  panel(920,330,820,410,1,C.cyan,'GAPS → PLACEMENTS → LABELS');
  textLine('One mark makes the circle countable.',970,430,1,32);
  textLine('5 positions × 2 labels + vacuum',970,535,1,34);
  textLine('D₁₀(0) = ' + countAt(10,0),970,650,1,65,C.cyan);
  txt('Haobo Ma · Wenlin Zhang',125,875,{size:30,fam:F.disp,c:C.white});
  txt('Counting bubble states, with the physical boundary in view.',125,935,{size:28,fam:F.disp,c:C.dim});
};
