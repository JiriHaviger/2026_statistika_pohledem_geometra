// Vyprávěcí animace pro matematický blok (přehrávač scén z assets/scenes.js):
//   proj – průmět bodu do roviny (dva sloupce matice), normální rovnice, projekční matice
//   import {projScenes, projDraw} from "../assets/scene-mat.js"

import {PAL, seg, f2, project3} from "./scenes.js";

export const projScenes = [
  {title: "Bod a rovina", cap: "Prostor pozorování: dva sloupce matice určují rovinu svých kombinací. Bod y leží mimo ni.", dur: 8},
  {title: "Nejbližší bod je patní bod kolmice", cap: "V rovině hledáme bod nejblíž k y. Je to patní bod kolmice vedené z y.", dur: 9},
  {title: "Kolmice je kolmá na oba sloupce", cap: "Chyba e je kolmá na x₁ i na x₂. Z toho plynou koeficienty b a průmět ŷ = b₁x₁ + b₂x₂.", dur: 11},
  {title: "Projekční matice", cap: "Průmět dělá matice P: ŷ = P y. Průmět průmětu je týž bod a chyba je kolmá na rovinu.", dur: 10},
  {title: "Totéž v n rozměrech", cap: "Pro 18 měření a 3 sloupce je obrázek stejný, jen rovina má tři rozměry a leží v 18rozměrném prostoru.", dur: 8}
];

// sloupce matice X, vektor y; koeficienty z normálních rovnic Xᵀ X b = Xᵀ y (2 × 2 soustava)
const x1 = [1, 0, 0.4], x2 = [0, 1, 0.3], y = [2, 1.5, 2.2];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const a11 = dot(x1, x1), a12 = dot(x1, x2), a22 = dot(x2, x2), r1 = dot(x1, y), r2 = dot(x2, y);
const det = a11 * a22 - a12 * a12;
const b1 = (r1 * a22 - r2 * a12) / det, b2 = (a11 * r2 - a12 * r1) / det;
const yh = [b1 * x1[0] + b2 * x2[0], b1 * x1[1] + b2 * x2[1], b1 * x1[2] + b2 * x2[2]];
const e = [y[0] - yh[0], y[1] - yh[1], y[2] - yh[2]];
const n2 = (v) => dot(v, v);
const Xrows = [[x1[0], x2[0]], [x1[1], x2[1]], [x1[2], x2[2]]];
// P = X (XᵀX)⁻¹ Xᵀ
const inv = [[a22 / det, -a12 / det], [-a12 / det, a11 / det]];
const Pm = [0, 1, 2].map((i) => [0, 1, 2].map((j) => {
  let s = 0; for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) s += Xrows[i][k] * inv[k][l] * Xrows[j][l];
  return s;
}));

export function projDraw(K, scene, t, P) {
  const {text, rich, line, arrow, poly, rightAngle, unit, ctx, matrix} = K;
  const Tg = [1.4, 1.2, 1];
  const cam = {az: 0.6 + 0.35 * (scene < 4 ? t : 1), el: 0.45, k: 100, ox: 660, oy: 300};
  const A = (p) => project3([p[0] - Tg[0], p[1] - Tg[1], p[2] - Tg[2]], cam);
  const comb = (s, tt) => [s * x1[0] + tt * x2[0], s * x1[1] + tt * x2[1], s * x1[2] + tt * x2[2]];
  const O = [0, 0, 0];
  const planeA = scene === 4 ? 0.5 : 1;

  // rovina jako rovnoběžník
  poly([comb(-0.4, -0.4), comb(3, -0.4), comb(3, 2.6), comb(-0.4, 2.6)].map(A), PAL.blue, 0.1 * planeA, PAL.blue, 0.5 * planeA);
  text("rovina: všechny lineární kombinace sloupců", 40, 520, 15, PAL.blue, "left", "normal", planeA);
  const pO = A(O), p1 = A(x1), p2 = A(x2), pY = A(y), pH = A(yh);
  arrow(pO, p1, PAL.blue, 4);
  arrow(pO, p2, PAL.blue, 4);
  rich(["x", "_1"], p1[0] + 10, p1[1] + 6, 20, PAL.blue, "left");
  rich(["x", "_2"], p2[0] + 10, p2[1] + 6, 20, PAL.blue, "left");
  ctx.save(); ctx.fillStyle = PAL.fg; ctx.beginPath(); ctx.arc(pO[0], pO[1], 4, 0, 7); ctx.fill(); ctx.restore();
  arrow(pO, pY, PAL.mute, 3, P(0, 0.3, 0.7), null, scene === 0 ? 1 : 0.55);
  ctx.save(); ctx.globalAlpha = scene === 0 ? P(0, 0.6, 0.8) : 1; ctx.fillStyle = PAL.mute; ctx.beginPath(); ctx.arc(pY[0], pY[1], 6, 0, 7); ctx.fill(); ctx.restore();
  rich(["y"], pY[0] + 12, pY[1] - 8, 22, PAL.mute, "left", scene === 0 ? P(0, 0.6, 0.8) : 1);

  // levý panel: čísla, se kterými se v obrázku pracuje (matice a vektory)
  const col3 = (v) => v.map((q) => [q]);
  if (scene === 0 || scene === 1) {
    text("X = (x₁  x₂)", 40, 142, 18, PAL.blue, "left");
    matrix(Xrows, 40, 152, 20, PAL.blue, 1, 1);
    text("y", 190, 142, 18, PAL.mute, "left");
    matrix(col3(y), 175, 152, 20, PAL.mute, 1, 1);
  }
  if (scene === 1) {
    const f = P(1, 0.4, 0.7);
    text("ŷ", 60, 285, 18, PAL.accent, "left", "normal", f);
    matrix(col3(yh), 40, 295, 20, PAL.accent, f, 2);
    text("e = y − ŷ", 160, 285, 18, PAL.fg, "left", "normal", f);
    matrix(col3(e), 175, 295, 20, PAL.fg, f, 2);
  }
  if (scene === 2) {
    text("XᵀX", 40, 142, 18, PAL.blue, "left");
    matrix([[a11, a12], [a12, a22]], 40, 152, 20, PAL.blue, 1, 2);
    text("Xᵀy", 170, 142, 18, PAL.mute, "left");
    matrix(col3([r1, r2]), 160, 152, 20, PAL.mute, 1, 2);
    const f = P(2, 0.55, 0.85);
    text("b = (XᵀX)⁻¹ Xᵀy", 40, 285, 18, PAL.accent, "left", "normal", f);
    matrix(col3([b1, b2]), 40, 295, 20, PAL.accent, f, 2);
  }
  if (scene === 3) {
    text("P = X (XᵀX)⁻¹ Xᵀ", 40, 142, 18, PAL.blue, "left");
    matrix(Pm, 40, 152, 20, PAL.blue, 1, 2);
    const f = P(3, 0.3, 0.6);
    text("y", 60, 285, 18, PAL.mute, "left", "normal", f);
    matrix(col3(y), 40, 295, 20, PAL.mute, f, 1);
    text("P y = ŷ", 150, 285, 18, PAL.accent, "left", "normal", f);
    matrix(col3(yh), 150, 295, 20, PAL.accent, f, 2);
  }
  if (scene === 1 || scene === 2 || scene === 3) {
    const f = scene === 1 ? P(1, 0.2, 0.55) : 1;
    line(pY[0], pY[1], pH[0], pH[1], PAL.fg, 2.5, [6, 5], f);
    ctx.save(); ctx.globalAlpha = f; ctx.fillStyle = PAL.accent; ctx.beginPath(); ctx.arc(pH[0], pH[1], 7, 0, 7); ctx.fill(); ctx.restore();
    rich(["ŷ"], pH[0] + 12, pH[1] + 22, 22, PAL.accent, "left", f);
    const mE = [(pY[0] + pH[0]) / 2, (pY[1] + pH[1]) / 2];
    rich(["e"], mE[0] + 14, mE[1], 20, PAL.fg, "left", f);
    if (scene === 1) {
      text("ŷ = nejbližší bod roviny k y", 920, 476, 17, PAL.accent, "right", "normal", P(1, 0.5, 0.75));
      text("e = y − ŷ je kolmá na rovinu", 920, 500, 17, PAL.fg, "right", "normal", P(1, 0.65, 0.9));
    }
  }
  if (scene === 2) {
    // složky b₁x₁ a b₂x₂ a jejich součet ŷ
    const q1 = A([b1 * x1[0], b1 * x1[1], b1 * x1[2]]);
    arrow(pO, q1, PAL.accent, 4, P(2, 0.1, 0.4), null, 0.9);
    line(q1[0], q1[1], pH[0], pH[1], PAL.accent, 2, [4, 4], P(2, 0.35, 0.55));
    rich(["b", "_1", "x", "_1"], (pO[0] + q1[0]) / 2 - 8, (pO[1] + q1[1]) / 2 + 24, 17, PAL.accent, "right", P(2, 0.3, 0.5));
    const a1 = P(2, 0.45, 0.65);
    rich(["x", "_1", "ᵀ e = 0   a   x", "_2", "ᵀ e = 0"], 480, 140, 24, PAL.fg, "center", a1);
    rich(["Xᵀ(y − Xb) = 0   ⇒   XᵀX b = Xᵀy"], 480, 176, 21, PAL.blue, "center", P(2, 0.65, 0.85));
    text("b₁ = " + f2(b1) + ",   b₂ = " + f2(b2), 920, 500, 17, PAL.accent, "right", "normal", P(2, 0.8, 0.95));
  }
  if (scene === 3) {
    rich(["ŷ = P y,   P = X (XᵀX)⁻¹ Xᵀ"], 480, 140, 26, PAL.blue, "center", P(3, 0.05, 0.25));
    text("P P = P: průmět průmětu je týž bod", 480, 176, 17, PAL.fg, "center", "normal", P(3, 0.25, 0.45));
    text("P je symetrická, hodnost 2 = rozměr roviny", 480, 200, 17, PAL.fg, "center", "normal", P(3, 0.4, 0.6));
    text("e = (I − P) y je kolmá na rovinu", 480, 224, 17, PAL.fg, "center", "normal", P(3, 0.55, 0.75));
    const a = P(3, 0.7, 0.9);
    rich(["‖y‖² = " + f2(n2(y)) + " = ‖ŷ‖² + ‖e‖² = " + f2(n2(yh)) + " + " + f2(n2(e))], 920, 476, 17, PAL.fg, "right", a);
    text("Pythagorova věta pro průmět a chybu", 920, 500, 15, PAL.mute, "right", "normal", a);
  }
  if (scene === 4) {
    text("rovina → podprostor se k rozměry (k sloupců matice X)", 480, 150, 20, PAL.fg, "center", "normal", P(4, 0.05, 0.3));
    text("průměr: k = 1 (sloupec jedniček)", 480, 190, 18, PAL.mute, "center", "normal", P(4, 0.25, 0.45));
    text("regrese s přímkou: k = 2 (jedničky a x)", 480, 216, 18, PAL.mute, "center", "normal", P(4, 0.4, 0.6));
    text("ANOVA se třemi skupinami: k = 3 (indikátory skupin)", 480, 242, 18, PAL.mute, "center", "normal", P(4, 0.55, 0.75));
    text("vždy: nejbližší bod podprostoru, kolmá chyba, Pythagorova věta", 480, 290, 19, PAL.accent, "center", "normal", P(4, 0.75, 0.95));
  }
}
