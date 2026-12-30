// Vyprávěcí animace pro matematický blok (přehrávač scén z assets/scenes.js):
//   proj – průmět bodu do roviny (dva sloupce matice), normální rovnice, projekční matice
//   import {projScenes, projDraw} from "../assets/scene-mat.js"

import {PAL, seg, f2, project3} from "./scenes.js";

export const projScenes = [
  {title: "Bod a rovina", cap: "Prostor pozorování: dva bázové vektory (sloupce matice) určují rovinu svých kombinací. Bod y leží mimo ni.", dur: 8},
  {title: "Nejbližší bod je patní bod kolmice", cap: "V rovině hledáme bod nejblíž k y. Je to patní bod kolmice vedené z y.", dur: 9},
  {title: "Kolmice je kolmá na oba sloupce", cap: "Vektor projekce e je kolmý na b₁ i na b₂. Z toho plynou koeficienty c a průmět ŷ je úhlopříčka rovnoběžníku z c₁b₁ a c₂b₂.", dur: 11},
  {title: "Projekční matice", cap: "Průmět dělá matice P: ŷ = P y. Průmět průmětu je týž bod a vektor projekce je kolmý na rovinu.", dur: 10},
  {title: "Totéž v n rozměrech", cap: "Pro 18 měření a 3 sloupce je obrázek stejný, jen rovina má tři rozměry a leží v 18rozměrném prostoru.", dur: 8}
];

// sloupce matice B, vektor y; koeficienty z normálních rovnic Bᵀ B c = Bᵀ y (2 × 2 soustava)
// y = (2; 1,5; 2,2) + 0,5·(−0,4; −0,3; 1): posun po normále roviny prodlouží vektor projekce e (aby nevypadala kolmá na y),
// průmět ŷ a koeficienty c = (2,30; 1,73) i BᵀB a Bᵀy zůstávají stejné
const x1 = [1, 0, 0.4], x2 = [0, 1, 0.3], y = [1.8, 1.35, 2.7];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const a11 = dot(x1, x1), a12 = dot(x1, x2), a22 = dot(x2, x2), r1 = dot(x1, y), r2 = dot(x2, y);
const det = a11 * a22 - a12 * a12;
const b1 = (r1 * a22 - r2 * a12) / det, b2 = (a11 * r2 - a12 * r1) / det;
const yh = [b1 * x1[0] + b2 * x2[0], b1 * x1[1] + b2 * x2[1], b1 * x1[2] + b2 * x2[2]];
const e = [y[0] - yh[0], y[1] - yh[1], y[2] - yh[2]];
const n2 = (v) => dot(v, v);
const Brows = [[x1[0], x2[0]], [x1[1], x2[1]], [x1[2], x2[2]]];
// P = B (BᵀB)⁻¹ Bᵀ
const inv = [[a22 / det, -a12 / det], [-a12 / det, a11 / det]];
const Pm = [0, 1, 2].map((i) => [0, 1, 2].map((j) => {
  let s = 0; for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) s += Brows[i][k] * inv[k][l] * Brows[j][l];
  return s;
}));

export function projDraw(K, scene, t, P) {
  const {text, rich, line, arrow, poly, rightAngle, unit, ctx, matrix} = K;
  const Tg = [1.4, 1.2, 1];
  // pohled zvolený tak, aby y, ŷ a vektor projekce e nikdy nesplývaly (kontrola přes celé otočení), a rovina nezasahovala do levého panelu
  const cam = {az: 5.3 + 0.35 * (scene < 4 ? t : 1), el: 0.5, k: 100, ox: 700, oy: 300};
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
  rich(["*b", "_1"], p1[0] + 10, p1[1] + 6, 20, PAL.blue, "left");
  rich(["*b", "_2"], p2[0] + 10, p2[1] + 6, 20, PAL.blue, "left");
  ctx.save(); ctx.fillStyle = PAL.fg; ctx.beginPath(); ctx.arc(pO[0], pO[1], 4, 0, 7); ctx.fill(); ctx.restore();
  arrow(pO, pY, PAL.mute, 3, P(0, 0.3, 0.7), null, scene === 0 ? 1 : 0.55);
  ctx.save(); ctx.globalAlpha = scene === 0 ? P(0, 0.6, 0.8) : 1; ctx.fillStyle = PAL.mute; ctx.beginPath(); ctx.arc(pY[0], pY[1], 6, 0, 7); ctx.fill(); ctx.restore();
  rich(["*y"], pY[0] + 12, pY[1] - 8, 22, PAL.mute, "left", scene === 0 ? P(0, 0.6, 0.8) : 1);

  // levý panel: čísla, se kterými se v obrázku pracuje (matice a vektory)
  const col3 = (v) => v.map((q) => [q]);
  if (scene === 0 || scene === 1) {
    text("B = (b₁  b₂)", 40, 142, 18, PAL.blue, "left", "600");
    matrix(Brows, 40, 152, 20, PAL.blue, 1, 1);
    text("y", 190, 142, 18, PAL.mute, "left", "600");
    matrix(col3(y), 175, 152, 20, PAL.mute, 1, 1);
  }
  if (scene === 1) {
    const f = P(1, 0.4, 0.7);
    text("ŷ", 60, 285, 18, PAL.accent, "left", "600", f);
    matrix(col3(yh), 40, 295, 20, PAL.accent, f, 2);
    text("e = y − ŷ", 160, 285, 18, PAL.fg, "left", "600", f);
    matrix(col3(e), 175, 295, 20, PAL.fg, f, 2);
  }
  if (scene === 2) {
    text("BᵀB", 40, 142, 18, PAL.blue, "left", "600");
    matrix([[a11, a12], [a12, a22]], 40, 152, 20, PAL.blue, 1, 2);
    text("Bᵀy", 170, 142, 18, PAL.mute, "left", "600");
    matrix(col3([r1, r2]), 160, 152, 20, PAL.mute, 1, 2);
    const f = P(2, 0.55, 0.85);
    text("c = (BᵀB)⁻¹ Bᵀy", 40, 285, 18, PAL.accent, "left", "600", f);
    matrix(col3([b1, b2]), 40, 295, 20, PAL.accent, f, 2);
  }
  if (scene === 3) {
    text("P = B (BᵀB)⁻¹ Bᵀ", 40, 142, 18, PAL.blue, "left", "600");
    matrix(Pm, 40, 152, 20, PAL.blue, 1, 2);
    const f = P(3, 0.3, 0.6);
    text("y", 60, 285, 18, PAL.mute, "left", "600", f);
    matrix(col3(y), 40, 295, 20, PAL.mute, f, 1);
    text("P y = ŷ", 150, 285, 18, PAL.accent, "left", "600", f);
    matrix(col3(yh), 150, 295, 20, PAL.accent, f, 2);
  }
  if (scene === 1 || scene === 2 || scene === 3) {
    const f = scene === 1 ? P(1, 0.2, 0.55) : 1;
    line(pY[0], pY[1], pH[0], pH[1], PAL.fg, 2.5, [6, 5], f);
    ctx.save(); ctx.globalAlpha = f; ctx.fillStyle = PAL.accent; ctx.beginPath(); ctx.arc(pH[0], pH[1], 7, 0, 7); ctx.fill(); ctx.restore();
    rich(["*ŷ"], pH[0] + 12, pH[1] + 22, 22, PAL.accent, "left", f);
    const mE = [(pY[0] + pH[0]) / 2, (pY[1] + pH[1]) / 2];
    rich(["*e"], mE[0] + 14, mE[1], 20, PAL.fg, "left", f);
    if (scene === 1) {
      text("ŷ = nejbližší bod roviny k y", 920, 476, 17, PAL.accent, "right", "normal", P(1, 0.5, 0.75));
      text("e = y − ŷ je kolmý na rovinu", 920, 500, 17, PAL.fg, "right", "normal", P(1, 0.65, 0.9));
    }
  }
  if (scene === 2) {
    // složky c₁b₁ a c₂b₂ a jejich součet ŷ
    const q1 = A([b1 * x1[0], b1 * x1[1], b1 * x1[2]]);
    const q2 = A([b2 * x2[0], b2 * x2[1], b2 * x2[2]]);
    // rovnoběžník z násobků c₁b₁ a c₂b₂: jeho úhlopříčka je ŷ
    poly([pO, q1, pH, q2], PAL.accent, 0.14 * P(2, 0.5, 0.7), PAL.accent, 0);
    arrow(pO, q1, PAL.accent, 4, P(2, 0.1, 0.32), null, 0.9);
    arrow(pO, q2, PAL.accent, 4, P(2, 0.3, 0.52), null, 0.9);
    line(q1[0], q1[1], pH[0], pH[1], PAL.accent, 2, [4, 4], P(2, 0.45, 0.62));
    line(q2[0], q2[1], pH[0], pH[1], PAL.accent, 2, [4, 4], P(2, 0.5, 0.67));
    rich(["c", "_1", "*b", "_1"], (pO[0] + q1[0]) / 2 - 8, (pO[1] + q1[1]) / 2 + 24, 17, PAL.accent, "right", P(2, 0.25, 0.4));
    rich(["c", "_2", "*b", "_2"], (pO[0] + q2[0]) / 2 - 12, (pO[1] + q2[1]) / 2, 17, PAL.accent, "right", P(2, 0.45, 0.6));
    rich(["*ŷ", "~ = ", "c", "_1", "*b", "_1", "~ + ", "c", "_2", "*b", "_2"], 920, 452, 17, PAL.accent, "right", P(2, 0.65, 0.8));
    const a1 = P(2, 0.45, 0.65);
    rich(["*b", "_1", "~ᵀ", "*e", "~ = 0   a   ", "*b", "_2", "~ᵀ", "*e", "~ = 0"], 480, 140, 24, PAL.fg, "center", a1);
    rich(["*B", "~ᵀ(", "*y", "~ − ", "*B", "*c", "~) = 0   ⇒   ", "*B", "~ᵀ", "*B", "*c", "~ = ", "*B", "~ᵀ", "*y"], 480, 176, 21, PAL.blue, "center", P(2, 0.65, 0.85));
    text("c₁ = " + f2(b1) + ",   c₂ = " + f2(b2), 920, 500, 17, PAL.accent, "right", "normal", P(2, 0.8, 0.95));
  }
  if (scene === 3) {
    rich(["*ŷ", "~ = ", "*P", "~ ", "*y", "~,   ", "*P", "~ = ", "*B", "~ (", "*B", "~ᵀ", "*B", "~)⁻¹ ", "*B", "~ᵀ"], 480, 140, 26, PAL.blue, "center", P(3, 0.05, 0.25));
    text("P P = P: průmět průmětu je týž bod", 480, 176, 17, PAL.fg, "center", "normal", P(3, 0.25, 0.45));
    text("P je symetrická, hodnost 2 = rozměr roviny", 480, 200, 17, PAL.fg, "center", "normal", P(3, 0.4, 0.6));
    text("e = (I − P) y je kolmý na rovinu", 480, 224, 17, PAL.fg, "center", "normal", P(3, 0.55, 0.75));
    const a = P(3, 0.7, 0.9);
    rich(["~‖", "*y", "~‖² = " + f2(n2(y)) + " = ‖", "*ŷ", "~‖² + ‖", "*e", "~‖² = " + f2(n2(yh)) + " + " + f2(n2(e))], 920, 476, 17, PAL.fg, "right", a);
    text("Pythagorova věta pro průmět a vektor projekce", 920, 500, 15, PAL.mute, "right", "normal", a);
  }
  if (scene === 4) {
    text("rovina → podprostor se k rozměry (k bázových vektorů, sloupců matice B)", 480, 150, 20, PAL.fg, "center", "normal", P(4, 0.05, 0.3));
    text("průměr: k = 1 (sloupec jedniček)", 480, 190, 18, PAL.mute, "center", "normal", P(4, 0.25, 0.45));
    text("regrese s přímkou: k = 2 (jedničky a x)", 480, 216, 18, PAL.mute, "center", "normal", P(4, 0.4, 0.6));
    text("ANOVA se třemi skupinami: k = 3 (indikátory skupin)", 480, 242, 18, PAL.mute, "center", "normal", P(4, 0.55, 0.75));
    text("vždy: nejbližší bod podprostoru, kolmý vektor projekce, Pythagorova věta", 480, 290, 19, PAL.accent, "center", "normal", P(4, 0.75, 0.95));
  }
}

// ---------------------------------------------------------------------------
// Blokové schéma ŷ = B c pro tři volby matice báze B (průměr, regrese, ANOVA)
//   import {blokScenes, blokDraw} from "../assets/scene-mat.js"
// Šest pozorování (řádky); B modře, b tmavě, ŷ akcentem, data y šedě.
// ---------------------------------------------------------------------------

export const blokScenes = [
  {title: "Nahradit data jediným číslem: rovnice a báze", cap: "Každé pozorování nahradí totéž číslo. Báze má jediný vektor b₁, sloupec jedniček.", dur: 14},
  {title: "Nahradit data jediným číslem: průmět na přímku báze", cap: "V prostoru pozorování (osy jsou pozorování) je y vektor. Báze b₁ určuje přímku a ŷ je průmět y na ni.", dur: 14},
  {title: "Nahradit data přímkou: rovnice a báze", cap: "Přímka c₁ + c₂x potřebuje dva bázové vektory: jedničky b₁ a hodnoty x b₂. Z rovnice vznikne součet dvou sloupců.", dur: 14},
  {title: "Nahradit data přímkou: průmět do roviny báze", cap: "Báze b₁, b₂ určuje v prostoru pozorování rovinu. ŷ je průmět dat do ní, e je vektor projekce.", dur: 14},
  {title: "Nahradit data parabolou: rovnice a báze", cap: "K bázi přibude třetí vektor b₃ s druhými mocninami x. Podprostor má tři rozměry.", dur: 14},
  {title: "Nahradit data parabolou: průmět do třírozměrné báze", cap: "Podprostor báze b₁, b₂, b₃ je větší než rovina, takže ŷ je data blíž. Vektor projekce e je pořád kolmý.", dur: 14},
  {title: "Nahradit data skupinovými průměry: rovnice a báze", cap: "Každé pozorování patří do jedné skupiny. Báze jsou indikátory skupin b₁, b₂, b₃ (0 nebo 1).", dur: 14},
  {title: "Nahradit data skupinovými průměry: průmět do prostoru skupin", cap: "Báze určuje podprostor skupin. Koeficienty c jsou průměry skupin a ŷ je schodovitý.", dur: 14}
];

const bn = 6;
const bY = [3, 6, 7, 9, 9, 8];
const bOnes = [1, 1, 1, 1, 1, 1];
const bDesigns = [
  {cols: [bOnes], names: ["b₁"], coef: [["c", "_1"]], vn: ["jedničky"],
   eq: ["*ŷ", "~ = ", "c", "_1", "~ · ", "*b", "_1"], note: "b₁ jsou jedničky, c₁ je průměr dat",
   lines: ["B = (b₁): b₁ jsou jedničky", "c: jediné číslo, průměr dat", "ŷ: průměr v každém řádku"]},
  {cols: [bOnes, [1, 2, 3, 4, 5, 6]], names: ["b₁", "b₂"], coef: [["c", "_1"], ["c", "_2"]], vn: ["jedničky", "hodnoty x"],
   eq: ["*ŷ", "~ = ", "c", "_1", "~ · ", "*b", "_1", "~ + ", "c", "_2", "~ · ", "*b", "_2"], note: "b₁ jsou jedničky, b₂ hodnoty x u pozorování",
   lines: ["B = (b₁ b₂): jedničky a hodnoty x", "c: úsek c₁ a sklon c₂", "ŷ = c₁ + c₂x leží na přímce"]},
  {cols: [bOnes, [1, 2, 3, 4, 5, 6], [1, 4, 9, 16, 25, 36]], names: ["b₁", "b₂", "b₃"], coef: [["c", "_1"], ["c", "_2"], ["c", "_3"]], vn: ["jedničky", "x", "x²"],
   eq: ["*ŷ", "~ = ", "c", "_1", "~ · ", "*b", "_1", "~ + ", "c", "_2", "~ · ", "*b", "_2", "~ + ", "c", "_3", "~ · ", "*b", "_3"], note: "b₁ jedničky, b₂ hodnoty x, b₃ jejich druhé mocniny",
   lines: ["B = (b₁ b₂ b₃): 1, x a x²", "c: tři koeficienty paraboly", "ŷ = c₁ + c₂x + c₃x² leží na parabole"]},
  {cols: [[1, 1, 0, 0, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 1, 1]], names: ["b₁", "b₂", "b₃"], coef: [["c", "_1"], ["c", "_2"], ["c", "_3"]], vn: ["sk. 1", "sk. 2", "sk. 3"],
   eq: ["*ŷ", "~ = ", "c", "_1", "~ · ", "*b", "_1", "~ + ", "c", "_2", "~ · ", "*b", "_2", "~ + ", "c", "_3", "~ · ", "*b", "_3"], note: "bⱼ = 1 v řádcích skupiny j, jinak 0",
   lines: ["B = (b₁ b₂ b₃): indikátory skupin", "c: průměry tří skupin", "ŷ: v každé skupině stejná hodnota"]}
];

// rovnice modelu pro jedno pozorování (skaláry, kurzívou): z ní vzniknou sloupce báze
bDesigns[0].model = ["ŷ", "_i", "~ = ", "c", "_1"];
bDesigns[1].model = ["ŷ", "_i", "~ = ", "c", "_1", "~ + ", "c", "_2", "x", "_i"];
bDesigns[2].model = ["ŷ", "_i", "~ = ", "c", "_1", "~ + ", "c", "_2", "x", "_i", "~ + ", "c", "_3", "x", "_i", "~²"];
bDesigns[3].model = ["ŷ", "_i", "~ = ", "c", "_j", "~   (j je skupina, do které patří pozorování i)"];

// nejmenší čtverce BᵀB c = Bᵀy (soustava k × k, Gaussova eliminace)
function bSolve(cols, y) {
  const k = cols.length, d = (u, v) => u.reduce((s, q, i) => s + q * v[i], 0);
  const A = cols.map((ci) => cols.map((cj) => d(ci, cj)).concat([d(ci, y)]));
  for (let i = 0; i < k; i++) {
    let p = i; for (let r = i + 1; r < k; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < k; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= k; c++) A[r][c] -= f * A[i][c]; }
  }
  return A.map((row, i) => row[k] / row[i]);
}

// snímek „od rovnice k matici“: jedno pozorování, všechna pozorování jako součet sloupců, maticový zápis
function blokPrechod(K, v, scene, P) {
  const {text, rich, matrix} = K;
  const D = bDesigns[v], k = D.cols.length;
  const rows = (c) => c.map((q) => [q]);
  const yhat = bY.map((_, i) => ["ŷ" + "₁₂₃₄₅₆"[i]]);
  const aM = P(scene, 0, 0.12), a1 = P(scene, 0.12, 0.3), a2 = P(scene, 0.34, 0.52), a3 = P(scene, 0.6, 0.78);
  const size = 15;

  text("jedno pozorování", 40, 118, 15, PAL.mute, "left", "normal", aM);
  rich(D.model, 250, 120, 24, PAL.fg, "left", aM);
  ["všechna pozorování", "najednou, vektorově"].forEach((q, i) => text(q, 40, 158 + 18 * i, 15, PAL.mute, "left", "normal", a1));
  rich(D.eq, 250, 160, 24, PAL.fg, "left", a1);
  text(D.note, 250, 184, 14, PAL.mute, "left", "normal", a1);

  // všech šest pozorování: lineární kombinace sloupců
  const y2 = 206;
  ["po sloupcích:", "kombinace sloupců"].forEach((s, i) => text(s, 40, y2 + 20 + 20 * i, 15, PAL.mute, "left", "normal", a2));
  let x = 250;
  D.cols.forEach((c, j) => {
    if (j > 0) { text("+", x + 4, y2 + 66, 24, PAL.fg, "left", "normal", a2); x += 30; }
    rich(D.coef[j].concat(["~ ·"]), x, y2 + 66, 22, PAL.fg, "left", a2); x += 54;
    const wc = matrix(rows(c), x, y2, size, PAL.blue, Math.max(a2, 0.001), 0).w;
    text(D.names[j] + ": " + D.vn[j], x + wc / 2, y2 + bn * size * 1.4 + 22, 13, PAL.blue, "center", "normal", a2);
    x += wc + 6;
  });
  text("=", x + 6, y2 + 66, 24, PAL.fg, "left", "normal", a2);
  matrix(yhat, x + 36, y2, size, PAL.accent, Math.max(a2, 0.001), 0);

  // maticově: B · c = ŷ
  const y3 = 366;
  ["totéž maticově:", "B · c = ŷ"].forEach((s, i) => text(s, 40, y3 + 20 + 20 * i, 15, PAL.mute, "left", "normal", a3));
  x = 250;
  const wB = matrix(D.cols[0].map((_, i) => D.cols.map((c) => c[i])), x, y3, size, PAL.blue, Math.max(a3, 0.001), 0).w;
  x += wB + 22;
  text("·", x - 14, y3 + 66, 24, PAL.fg, "left", "normal", a3);
  const wb = matrix(rows(D.coef.map((c) => c.join("").replace("_", "").replace("1", "₁").replace("2", "₂").replace("3", "₃"))), x, y3 + (bn - k) * size * 1.4 / 2, size, PAL.fg, Math.max(a3, 0.001), 0).w;
  x += wb + 22;
  text("=", x - 16, y3 + 66, 24, PAL.fg, "left", "normal", a3);
  matrix(yhat, x + 8, y3, size, PAL.accent, Math.max(a3, 0.001), 0);
}

// výpočet koeficientů a projekční matice visí dole na všech snímcích
function blokVzorec(K) {
  const {rich, line} = K;
  line(40, 502, 920, 502, PAL.axis, 1.5);
  rich(["*c", "~ = (", "*B", "~ᵀ", "*B", "~)⁻¹ ", "*B", "~ᵀ", "*y", "~        ", "*P", "~ = ", "*B", "~(", "*B", "~ᵀ", "*B", "~)⁻¹ ", "*B", "~ᵀ", "~        ", "*ŷ", "~ = ", "*P", "*y"],
    480, 526, 21, PAL.blue, "center");
}

export function blokDraw(K, scene, t, P) {
  blokVzorec(K);
  if (scene % 2 === 0) return blokPrechod(K, scene >> 1, scene, P);
  const v = scene >> 1;
  const {text, ctx} = K;
  const D = bDesigns[v], k = D.cols.length;
  const b = bSolve(D.cols, bY);
  const yh = bY.map((_, i) => D.cols.reduce((s, c, j) => s + b[j] * c[i], 0));
  const num = (v) => String(+(Math.abs(v) < 0.005 ? 0 : v).toFixed(2)).replace(".", ",").replace("-", "−");
  const cw = 44, ch = 42, top = 150, bw = 60, H = bn * ch;
  const res = bY.map((q, i) => q - yh[i]);      // vektor reziduí e = y − ŷ

  // blok čísel: sloupce vals[j][i]; alpha celku, barva, nejvyšší hodnota pro sytost podbarvení
  const block = (x, y0, cols, w, col, alpha, vmax, bold) => {
    if (alpha <= 0) return;
    const h = cols[0].length * ch;
    ctx.save(); ctx.globalAlpha = alpha;
    cols.forEach((c, j) => c.forEach((v, i) => {
      const vm = vmax === "col" ? Math.max(...c.map(Math.abs)) : vmax;
      ctx.globalAlpha = alpha * Math.min(1, 0.06 + 0.3 * Math.abs(v) / vm);
      ctx.fillStyle = col; ctx.fillRect(x + j * w + 1, y0 + i * ch + 1, w - 2, ch - 2);
    }));
    ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
    const R = x + cols.length * w;
    ctx.moveTo(x + 8, y0); ctx.lineTo(x, y0); ctx.lineTo(x, y0 + h); ctx.lineTo(x + 8, y0 + h);
    ctx.moveTo(R - 8, y0); ctx.lineTo(R, y0); ctx.lineTo(R, y0 + h); ctx.lineTo(R - 8, y0 + h); ctx.stroke();
    ctx.restore();
    cols.forEach((c, j) => c.forEach((v, i) => text(num(v), x + j * w + w / 2, y0 + i * ch + ch / 2 + 6, 17, col === PAL.blue ? PAL.fg : col, "center", bold ? "600" : "normal", alpha)));
  };

  // pořadí: data y, model B, koeficienty c, průmět ŷ = B c, odchylky e
  const xy = 60, xEq = xy + bw + 22, xB = xEq + 22, xDot = xB + k * cw + 22, xc = xDot + 22, xPl = xc + bw + 22, xe = xPl + 22;
  const aY = P(scene, 0, 0.16), aB = P(scene, 0.2, 0.36), aC = P(scene, 0.42, 0.58), aH = P(scene, 0.64, 0.78), aE = P(scene, 0.8, 0.94);
  const yc = top + (bn - k) * ch / 2;        // vektor c je kratší, svisle uprostřed
  const mid = top + H / 2 + 8;

  // názvy bloků nad nimi a rozměry pod nimi
  text("y", xy + bw / 2, top - 20, 24, PAL.mute, "center", "600", aY);
  text("B", xB + k * cw / 2, top - 20, 24, PAL.blue, "center", "600", aB);
  text("c", xc + bw / 2, top - 20, 24, PAL.fg, "center", "600", aC);
  text("e", xe + bw / 2, top - 20, 24, PAL.fg, "center", "600", aE);
  text("data", xy + bw / 2, top + H + 20, 14, PAL.mute, "center", "normal", aY);
  D.names.forEach((nm, j) => text(nm, xB + j * cw + cw / 2, top + H + 20, 14, PAL.blue, "center", "normal", aB));
  text(bn + " × 1", xy + bw / 2, top + H + 44, 15, PAL.mute, "center", "normal", aY);
  text(bn + " × " + k, xB + k * cw / 2, top + H + 44, 15, PAL.mute, "center", "normal", aB);
  text(k + " × 1", xc + bw / 2, top + H + 44, 15, PAL.mute, "center", "normal", aC);
  text(bn + " × 1", xe + bw / 2, top + H + 44, 15, PAL.mute, "center", "normal", aE);

  block(xy, top, [bY], bw, PAL.mute, aY, 10, false);
  text("=", xEq, mid, 28, PAL.fg, "center", "normal", aB);
  block(xB, top, D.cols, cw, PAL.blue, aB, "col", false);
  text("·", xDot, mid, 28, PAL.fg, "center", "normal", aC);
  block(xc, yc, [b], bw, PAL.fg, aC, Math.max(...b.map(Math.abs)) * 1.6, true);
  text("+", xPl, mid, 28, PAL.fg, "center", "normal", aE);
  block(xe, top, [res], bw, PAL.fg, aE, 4, true);

  // průmět ŷ = B c: závorka pod modelem (jediný akcent v obrázku)
  const by = top + H + 62, bx0 = xB, bx1 = xc + bw;
  if (aH > 0) {
    ctx.save(); ctx.globalAlpha = aH; ctx.strokeStyle = PAL.accent; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(bx0, by - 8); ctx.lineTo(bx0, by); ctx.lineTo(bx1, by); ctx.lineTo(bx1, by - 8); ctx.stroke(); ctx.restore();
    text("ŷ = B c: model (průmět dat do roviny sloupců B)", (bx0 + bx1) / 2, by + 24, 16, PAL.accent, "center", "600", aH);
  }

  // vysvětlení vpravo od schématu, ve stejném pořadí jako obrázek
  const xt = 590, ln = (i) => 186 + i * 32;
  const note = v === 0 ? "c₁ = (1ᵀy) / 6 = " + num(b[0])
    : v === 1 ? "c₁ = " + num(b[0]) + ",   c₂ = " + num(b[1])
    : "c = " + b.map(num).join(";  ");
  text("y: data, šest pozorování", xt, ln(0), 16, PAL.mute, "left", "normal", aY);
  text(D.lines[0], xt, ln(1), 16, PAL.fg, "left", "normal", aB);
  text(D.lines[1], xt, ln(2), 16, PAL.fg, "left", "normal", aC);
  text(note, xt, ln(3), 16, PAL.fg, "left", "600", P(scene, 0.5, 0.62));
  text(D.lines[2], xt, ln(4), 16, PAL.accent, "left", "normal", aH);
  text("e = y − ŷ: odchylky modelu od dat", xt, ln(5), 16, PAL.fg, "left", "normal", aE);
  text("e je kolmé na sloupce B", xt, ln(6), 16, PAL.mute, "left", "normal", aE);
}
