// Vyprávěcí animace pro kapitolu o kovarianční matici (přehrávač scén z assets/scenes.js):
//   formaScenes, formaDraw      kovarianční matice jako kvadratická forma: stín mraku, mísa, hlavní osy
//   metrikaScenes, metrikaDraw  kovarianční matice jako měřítko: otočení, stejné měřítko, mísa a kopec hustoty
//   import {formaScenes, formaDraw, metrikaScenes, metrikaDraw} from "../assets/scene-kovariance.js"
// Všude stejný příklad: Σ = [[5, 2], [2, 2]], vlastní čísla 6 a 1, hlavní osy ve směrech (2; 1) a (−1; 2).

import {PAL, f2, project3, vm} from "./scenes.js";

export const formaScenes = [
  {title: "Mrak bodů a jeho matice", cap: "Na diagonále jsou rozptyly: druhé mocniny polovin stínů, které elipsa vrhá na osy X a Y.", dur: 9},
  {title: "Stín v libovolném směru", cap: "Otáčíme směr c. Polovina stínu elipsy je směrodatná odchylka ve směru c, její druhá mocnina je rozptyl.", dur: 15},
  {title: "Kvadratická forma je mísa", cap: "Nad každým směrem c je výška cᵀΣc, tedy rozptyl v tomto směru. Mísa nikdy neklesne pod podlahu.", dur: 13},
  {title: "Nejvyšší a nejnižší místo mísy", cap: "Nad jednotkovou kružnicí je okraj nejvýš ve směru hlavní osy a nejníž ve směru na ni kolmém.", dur: 11}
];

export const metrikaScenes = [
  {title: "Dva stejně daleké body", cap: "Body A a B leží na stejné kružnici, stejně daleko od středu. Jeden z nich je ale mnohem neobvyklejší.", dur: 8},
  {title: "Krok 1: otočit do hlavních os", cap: "Otáčíme celý obrázek. Kovariance v matici klesá k nule a na diagonále zůstanou vlastní čísla.", dur: 10},
  {title: "Krok 2: sjednotit měřítko", cap: "Každou osu vydělíme její směrodatnou odchylkou. Z elipsy je kružnice a z matice jednotková matice.", dur: 11},
  {title: "Mísa vzdálenosti a kopec hustoty", cap: "Druhá mocnina vzdálenosti je mísa s eliptickými vrstevnicemi. Hustota je kopec se stejnými vrstevnicemi.", dur: 12}
];

// ---------- příklad ----------
const S = [[5, 2], [2, 2]], L1 = 6, L2 = 1, r5 = Math.sqrt(5);
const v1 = [2 / r5, 1 / r5], v2 = [-1 / r5, 2 / r5], PHI = Math.atan2(1, 2);
const q = (c) => S[0][0] * c[0] * c[0] + 2 * S[0][1] * c[0] * c[1] + S[1][1] * c[1] * c[1];
const dir = (a) => [Math.cos(a), Math.sin(a)];
const ringAngles = Array.from({length: 73}, (_, i) => i * Math.PI / 36);
const num = (v, d = 2) => v.toFixed(d).replace(".", ",").replace("-", "−");

// 170 pevných bodů ve standardizovaných hlavních osách; výběr je upravený tak, aby měl kovarianční matici přesně Σ
const Z = (() => {
  let s = 20261;
  const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const z = Array.from({length: 170}, () => {
    const r = Math.sqrt(-2 * Math.log(rnd())), a = 2 * Math.PI * rnd();
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  const n = z.length, m = [0, 1].map((j) => z.reduce((a, p) => a + p[j], 0) / n);
  const c = z.map((p) => [p[0] - m[0], p[1] - m[1]]);
  const cov = (i, j) => c.reduce((a, p) => a + p[i] * p[j], 0) / n;
  const l11 = Math.sqrt(cov(0, 0)), l21 = cov(0, 1) / l11, l22 = Math.sqrt(cov(1, 1) - l21 * l21);
  return c.map((p) => { const a = p[0] / l11; return [a, (p[1] - l21 * a) / l22]; });
})();
// ze standardizovaných hlavních os do původních souřadnic
const toX = (z) => { const a = z[0] * Math.sqrt(L1), b = z[1]; return [a * v1[0] + b * v2[0], a * v1[1] + b * v2[1]]; };
const X = Z.map(toX);
const ellipse = (d) => ringAngles.map((a) => toX([d * Math.cos(a), d * Math.sin(a)]));

// ---------- společné kreslení ----------
const fillDot = (K, p, r, col, alpha = 1) => {
  const c = K.ctx;
  c.save(); c.globalAlpha *= alpha; c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); c.restore();
};
const path = (K, pts, col, w, alpha = 1, dash = null) => {
  const c = K.ctx;
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.lineJoin = "round";
  c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.restore();
};
const axes2 = (K, M, lx, ly, names = ["X", "Y"], alpha = 1) => {
  const a = M([-lx, 0]), b = M([lx, 0]), c = M([0, -ly]), d = M([0, ly]);
  K.line(a[0], a[1], b[0], b[1], PAL.axis, 1.4, null, alpha);
  K.line(c[0], c[1], d[0], d[1], PAL.axis, 1.4, null, alpha);
  K.rich([names[0]], b[0] + 4, b[1] - 8, 18, PAL.mute, "left", alpha);
  K.rich([names[1]], d[0] + 8, d[1] + 12, 18, PAL.mute, "left", alpha);
};
const label = (K, s, x, y, col = PAL.mute, size = 16, alpha = 1) => K.text(s, x, y, size, col, "left", "normal", alpha);

// mísa nebo kopec: height(u) je výška nad bodem rings[i][j]; kreslí soustředné čáry a spojnice
function surface(K, cam, rings, height, col, alpha) {
  const pr = (p) => project3([p[0], p[1], height(p)], cam);
  rings.forEach((ring, i) => path(K, ring.map(pr), col, i === rings.length - 1 ? 2.4 : 1.2, alpha * (i === rings.length - 1 ? 1 : 0.6)));
  for (let j = 0; j < 72; j += 6) path(K, rings.map((ring) => pr(ring[j])), col, 1, alpha * 0.4);
}

// ---------- 1. kovarianční matice jako kvadratická forma ----------
// mísa q(c) nad jednotkovým kruhem; vodorovně je kruh zvětšený (R), svisle je měřítko hz
const R = 3, HZ = 0.62;
const bowlRings = [0, 0.2, 0.4, 0.6, 0.8, 1].map((r) => ringAngles.map((a) => [R * r * Math.cos(a), R * r * Math.sin(a)]));
const bowlH = (p) => HZ * q([p[0] / R, p[1] / R]);

function drawBowl(K, cam, alpha) {
  const floor = ringAngles.map((a) => project3([R * Math.cos(a), R * Math.sin(a), 0], cam));
  K.poly(floor, PAL.mute, 0.1 * alpha, PAL.mute, 0.9 * alpha, 1.6);
  const O = project3([0, 0, 0], cam);
  [[R * 1.35, 0, "c₁"], [0, R * 1.35, "c₂"]].forEach(([x, y, n]) => {
    const e = project3([x, y, 0], cam);
    K.line(O[0], O[1], e[0], e[1], PAL.axis, 1.3, null, alpha);
    K.rich([n], e[0] + 5, e[1] + 4, 17, PAL.mute, "left", alpha);
  });
  surface(K, cam, bowlRings, bowlH, PAL.blue, alpha);
}
// svislá výška mísy nad směrem c
function pillar(K, cam, c, alpha, txt) {
  const O = project3([0, 0, 0], cam), f = project3([R * c[0], R * c[1], 0], cam), h = project3([R * c[0], R * c[1], HZ * q(c)], cam);
  K.arrow(O, f, PAL.fg, 2.6, 1, null, alpha);
  K.line(f[0], f[1], h[0], h[1], PAL.accent, 5, null, alpha);
  fillDot(K, h, 6, PAL.accent, alpha);
  if (txt) K.text(txt, h[0] + (h[0] < O[0] ? -12 : 12), h[1] - 8, 20, PAL.accent, h[0] < O[0] ? "right" : "left", "600", alpha);
}

export function formaDraw(K, scene, t, P) {
  const {text, rich, line, arrow, matrix, rightAngle} = K;
  const k = 42, ox = 635, oy = 322, M = (p) => [ox + k * p[0], oy - k * p[1]];
  const cloud = (a) => X.forEach((p) => fillDot(K, M(p), 3, PAL.axis, a));

  if (scene <= 1) {
    axes2(K, M, 6.6, 4.6);
    cloud(scene === 0 ? 0.75 * P(0, 0.05, 0.25) : 0.5);
    path(K, ellipse(1).map(M), PAL.blue, 3.2, scene === 0 ? P(0, 0.25, 0.4) : 1);
  }

  if (scene === 0) {
    const f = P(0, 0.25, 0.4), g = P(0, 0.45, 0.6), h = P(0, 0.65, 0.8), sx = Math.sqrt(5), sy = Math.sqrt(2);
    rich(["*Σ", "~ ="], 40, 186, 24, PAL.fg, "left", f);
    matrix([["5", "2"], ["2", "2"]], 90, 148, 24, PAL.fg, f);
    label(K, "elipsa shrnuje tvar mraku", 40, 250, PAL.blue, 16, f);
    // stín na osu X (dole) a na osu Y (vlevo)
    const yb = -4.35, xb = -6.1;
    [-sx, sx].forEach((x) => { const a = M([x, x > 0 ? 2 / sx : -2 / sx]), b = M([x, yb]); line(a[0], a[1], b[0], b[1], PAL.mute, 1.4, [5, 5], g); });
    const a1 = M([-sx, yb]), a2 = M([sx, yb]);
    line(a1[0], a1[1], a2[0], a2[1], PAL.accent, 6, null, g);
    [-sy, sy].forEach((y) => { const a = M([y > 0 ? 2 / sy : -2 / sy, y]), b = M([xb, y]); line(a[0], a[1], b[0], b[1], PAL.mute, 1.4, [5, 5], h); });
    const b1 = M([xb, -sy]), b2 = M([xb, sy]);
    line(b1[0], b1[1], b2[0], b2[1], PAL.accent, 6, null, h);
    label(K, "polovina stínu na osu X: " + f2(sx), 40, 310, PAL.fg, 16, g);
    label(K, "rozptyl X = " + f2(sx) + "² = 5", 40, 334, PAL.accent, 18, g);
    label(K, "polovina stínu na osu Y: " + f2(sy), 40, 384, PAL.fg, 16, h);
    label(K, "rozptyl Y = " + f2(sy) + "² = 2", 40, 408, PAL.accent, 18, h);
  }

  if (scene === 1) {
    const a = Math.PI * P(1, 0.08, 0.95), c = dir(a), n = [-c[1], c[0]], s = Math.sqrt(q(c));
    const pt = (u, w) => M([u * c[0] + w * n[0], u * c[1] + w * n[1]]);
    const l0 = pt(-5, 0), l1 = pt(5, 0);
    line(l0[0], l0[1], l1[0], l1[1], PAL.mute, 1.4);
    // několik bodů a jejich kolmé průměty na přímku směru c
    X.filter((p) => Math.hypot(p[0], p[1]) < 4.8).slice(0, 26).forEach((p) => {
      const u = p[0] * c[0] + p[1] * c[1], A = M(p), B = pt(u, 0);
      line(A[0], A[1], B[0], B[1], PAL.axis, 1, null, 0.6);
      fillDot(K, B, 2.6, PAL.mute, 0.9);
    });
    // tečny elipsy kolmé na c: okraje stínu
    const Sc = [S[0][0] * c[0] + S[0][1] * c[1], S[1][0] * c[0] + S[1][1] * c[1]];   // bod dotyku je ±Σc / s
    [1, -1].forEach((z) => {
      const T = [z * Sc[0] / s, z * Sc[1] / s], w = T[0] * n[0] + T[1] * n[1], e = pt(z * s, w * 1.25 + Math.sign(w || 1) * 0.3), b = pt(z * s, 0);
      line(b[0], b[1], e[0], e[1], PAL.blue, 2, [6, 5]);
      fillDot(K, M(T), 4.5, PAL.blue);
    });
    const A = pt(-s, 0), B = pt(s, 0);
    line(A[0], A[1], B[0], B[1], PAL.accent, 6);
    const ce = pt(4.4, 0);
    arrow(pt(3.4, 0), ce, PAL.fg, 3);
    const cn = pt(4.2, 0.45);
    rich(["*c"], cn[0], cn[1] + 6, 22, PAL.fg, "center");
    // levý panel: součin cᵀΣc a křivka rozptylu podle směru
    rich(["*c", "~ ="], 40, 166, 20, PAL.fg);
    matrix([[c[0]], [c[1]]], 78, 134, 18, PAL.fg, 1, 2);
    rich(["*Σ", "~ ="], 170, 166, 20, PAL.fg);
    matrix([["5", "2"], ["2", "2"]], 210, 134, 18, PAL.fg);
    rich(vm("{c}ᵀ{Σ}{c} = " + num(q(c))), 40, 238, 28, PAL.accent);
    label(K, "rozptyl ve směru c", 40, 262, PAL.mute, 15);
    const gx = 58, gy = 480, gw = 210, gh = 24, G = (b) => [gx + gw * b / Math.PI, gy - gh * q(dir(b))];
    line(gx, gy, gx + gw, gy, PAL.axis, 1.3); line(gx, gy, gx, gy - 6.6 * gh, PAL.axis, 1.3);
    [1, 6].forEach((v) => { line(gx, gy - gh * v, gx + gw, gy - gh * v, PAL.grid, 1, [4, 4]); text(String(v), gx - 8, gy - gh * v + 5, 14, PAL.mute, "right"); });
    text("0", gx - 8, gy + 5, 14, PAL.mute, "right");
    text("0°", gx, gy + 20, 14, PAL.mute, "center"); text("90°", gx + gw / 2, gy + 20, 14, PAL.mute, "center"); text("180°", gx + gw, gy + 20, 14, PAL.mute, "center");
    const m = 60;
    path(K, Array.from({length: m + 1}, (_, i) => G(a * i / m)), PAL.mute, 2.2);
    fillDot(K, G(a), 6, PAL.accent);
  }

  if (scene === 2) {
    const cam = {az: -0.35 - 0.5 * t, el: 0.42, k: 62, ox: 620, oy: 410};
    drawBowl(K, cam, P(2, 0, 0.2));
    const c = dir(0.2 + 1.5 * Math.PI * P(2, 0.25, 0.98));
    pillar(K, cam, c, P(2, 0.2, 0.28), num(q(c)));
    rich(vm("q({c}) = {c}ᵀ{Σ}{c}"), 40, 160, 26, PAL.fg);
    rich(["= 5c", "_1", "² + 4c", "_1", "c", "_2", " + 2c", "_2", "²"], 40, 196, 22, PAL.fg);
    label(K, "podlaha: směr c (délka 1)", 40, 250, PAL.mute);
    label(K, "výška: rozptyl ve směru c", 40, 276, PAL.accent);
    const g = P(2, 0.6, 0.75);
    label(K, "celá mísa je nad podlahou:", 40, 440, PAL.blue, 17, g);
    label(K, "žádný směr nemá záporný rozptyl", 40, 464, PAL.blue, 17, g);
  }

  if (scene === 3) {
    const cam = {az: -0.75, el: 0.42, k: 44, ox: 235, oy: 400};
    drawBowl(K, cam, 1);
    const f = P(3, 0.1, 0.25), g = P(3, 0.4, 0.55), h = P(3, 0.68, 0.85);
    pillar(K, cam, v1, f, "6"); pillar(K, cam, v2, g, "1");
    const k2 = 44, M2 = (p) => [700 + k2 * p[0], 285 - k2 * p[1]];
    axes2(K, M2, 4.6, 3.3);
    path(K, ellipse(1).map(M2), PAL.blue, 3.2);
    const O = M2([0, 0]), a = M2([v1[0] * Math.sqrt(6), v1[1] * Math.sqrt(6)]), b = M2(v2);
    arrow(O, a, PAL.accent, 4, f);
    arrow(O, b, PAL.accent, 4, g);
    if (g > 0.95) rightAngle(O, [v1[0], -v1[1]], [v2[0], -v2[1]], 11);
    text("√6", a[0] + 10, a[1] - 6, 20, PAL.accent, "left", "600", f);
    text("√1", b[0] - 10, b[1] - 8, 20, PAL.accent, "right", "600", g);
    label(K, "hlavní osy elipsy jsou vlastní vektory matice Σ,", 510, 470, PAL.fg, 17, h);
    label(K, "rozptyly 6 a 1 jsou její vlastní čísla (6 + 1 = 5 + 2)", 510, 496, PAL.fg, 17, h);
  }
}

// ---------- 2. kovarianční matice jako měřítko ----------
const PA = [2, 1], PB = [-1, 2];       // stejná obyčejná vzdálenost √5, ve směrech hlavních os

export function metrikaDraw(K, scene, t, P) {
  const {text, rich, line, matrix} = K;

  if (scene <= 2) {
    const rot = P(1, 0.15, 0.8), sc = P(2, 0.12, 0.55), zoom = P(2, 0.6, 0.8);
    const k = 46 + 34 * zoom, ox = 620, oy = 322;
    const ca = Math.cos(-PHI * rot), sa = Math.sin(-PHI * rot), s1 = Math.pow(Math.sqrt(L1), -sc);
    const T = (p) => [(ca * p[0] - sa * p[1]) * s1, sa * p[0] + ca * p[1]];
    const M = (p) => { const u = T(p); return [ox + k * u[0], oy - k * u[1]]; };
    const ctx = K.ctx;
    // obrázek se kreslí jen vpravo od panelu a pod titulkem
    ctx.save(); ctx.beginPath(); ctx.rect(296, 108, 650, 426); ctx.clip();
    // původní čtvercová síť se otáčí a zkracuje spolu s daty
    for (let i = -12; i <= 12; i++) {
      const a = M([i, -14]), b = M([i, 14]), c = M([-14, i]), d = M([14, i]);
      line(a[0], a[1], b[0], b[1], PAL.axis, i ? 0.8 : 1.8, null, i ? 0.35 : 0.9);
      line(c[0], c[1], d[0], d[1], PAL.axis, i ? 0.8 : 1.8, null, i ? 0.35 : 0.9);
    }
    X.forEach((p) => fillDot(K, M(p), 3, PAL.axis, 0.75));
    path(K, ellipse(1).map(M), PAL.blue, 3.2);
    path(K, ellipse(2).map(M), PAL.blue, 1.8, 0.7);
    const f = scene === 0 ? P(0, 0.3, 0.5) : 1, pA = M(PA), pB = M(PB), O = M([0, 0]);
    // kružnice stejné obyčejné vzdálenosti (jen v první scéně, pak se mění spolu s obrázkem)
    const circ = ringAngles.map((a) => M([r5 * Math.cos(a), r5 * Math.sin(a)]));
    path(K, circ, PAL.fg, 1.6, f * (scene === 0 ? 1 : 1 - P(1, 0, 0.1)), [6, 5]);
    line(O[0], O[1], pA[0], pA[1], PAL.fg, 3, null, f);
    line(O[0], O[1], pB[0], pB[1], PAL.accent, 3.5, null, f);
    fillDot(K, pA, 7, PAL.fg, f); fillDot(K, pB, 7, PAL.accent, f);
    text("A", pA[0] + 12, pA[1] + 20, 20, PAL.fg, "left", "600", f);
    text("B", pB[0] + 12, pB[1] - 6, 20, PAL.accent, "left", "600", f);
    ctx.restore();
    // kovarianční matice právě zobrazených souřadnic: T Σ Tᵀ
    const e1 = T([1, 0]), e2 = T([0, 1]);
    const cv = (i, j) => S[0][0] * e1[i] * e1[j] + S[0][1] * (e1[i] * e2[j] + e2[i] * e1[j]) + S[1][1] * e2[i] * e2[j];
    const z = (v) => num(Math.abs(v) < 0.005 ? 0 : v);
    label(K, "kovarianční matice", 40, 142);
    matrix([[z(cv(0, 0)), z(cv(0, 1))], [z(cv(1, 0)), z(cv(1, 1))]], 40, 154, 24, PAL.blue);
    if (scene === 0) {
      label(K, "obyčejná vzdálenost od středu", 40, 290, PAL.mute, 16, f);
      text("A:  √5 = 2,24", 40, 322, 22, PAL.fg, "left", "normal", f);
      text("B:  √5 = 2,24", 40, 354, 22, PAL.accent, "left", "normal", f);
      const g = P(0, 0.65, 0.8);
      label(K, "A leží podél mraku,", 40, 410, PAL.fg, 17, g);
      label(K, "B napříč, až na jeho okraji", 40, 434, PAL.accent, 17, g);
    }
    if (scene === 1) {
      label(K, "vzdálenosti se otočením nemění", 40, 290, PAL.mute);
      text("A:  2,24", 40, 322, 22, PAL.fg); text("B:  2,24", 40, 354, 22, PAL.accent);
    }
    if (scene === 2) {
      const dA = Math.hypot(...T(PA)), dB = Math.hypot(...T(PB)), g = P(2, 0.8, 0.95);
      label(K, "vzdálenost v novém měřítku", 40, 290, PAL.mute);
      text("A:  " + num(dA), 40, 322, 22, PAL.fg); text("B:  " + num(dB), 40, 354, 22, PAL.accent);
      label(K, "To je Mahalanobisova", 40, 410, PAL.fg, 17, g);
      label(K, "vzdálenost: B je 2,4krát dál", 40, 434, PAL.fg, 17, g);
    }
  }

  if (scene === 3) {
    const m = P(3, 0.5, 0.75), cam = {az: -0.3 - 0.35 * t, el: 0.45, k: 50, ox: 625, oy: 400};
    const d2 = (p) => (2 * p[0] * p[0] - 4 * p[0] * p[1] + 5 * p[1] * p[1]) / 6;      // xᵀΣ⁻¹x
    const H = (p) => (1 - m) * 0.62 * d2(p) + m * 3.6 * Math.exp(-d2(p) / 2);
    const rings = [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(ellipse);
    const floor = (d, w, a) => path(K, ellipse(d).map((p) => project3([p[0], p[1], 0], cam)), PAL.mute, w, a);
    const O = project3([0, 0, 0], cam);
    [[6, 0, "X"], [0, 5, "Y"]].forEach(([x, y, n]) => {
      const e = project3([x, y, 0], cam), b = project3([-x, -y, 0], cam);
      line(b[0], b[1], e[0], e[1], PAL.axis, 1.3);
      rich([n], e[0] + 6, e[1] + 4, 18, PAL.mute);
    });
    floor(1, 2, 0.9); floor(2, 2, 0.9);
    surface(K, cam, rings, H, PAL.blue, P(3, 0, 0.2));
    // vrstevnice vzdálenosti 1 na ploše
    path(K, ellipse(1).map((p) => project3([p[0], p[1], H(p)], cam)), PAL.accent, 4, P(3, 0.2, 0.35));
    fillDot(K, O, 4, PAL.mute);
    const f = P(3, 0, 0.2) * (1 - m);
    rich(vm("d² = {x}ᵀ{Σ}⁻¹{x}"), 40, 160, 26, PAL.fg, "left", P(3, 0, 0.2));
    label(K, "mísa: druhá mocnina vzdálenosti", 40, 190, PAL.mute, 16, f);
    rich(["~hustota je úměrná ", "e"], 215, 226, 20, PAL.fg, "right", m);
    rich(["−d²/2"], 217, 214, 15, PAL.fg, "left", m);
    label(K, "kopec: čím dál od středu, tím níž", 40, 254, PAL.mute, 16, m);
    label(K, "stejná vzdálenost = stejná výška", 40, 440, PAL.accent, 17, P(3, 0.25, 0.4));
    label(K, "(vrstevnice d = 1 je elipsa)", 40, 464, PAL.accent, 16, P(3, 0.25, 0.4));
  }
}
