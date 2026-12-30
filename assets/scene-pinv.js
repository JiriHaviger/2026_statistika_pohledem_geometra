// Vyprávěcí animace pro kapitolu o pseudoinverzi (přehrávač scén z assets/scenes.js):
//   průměr jako průmět na vektor jedniček, centrování, regrese jako průmět do roviny, jeden vzorec c = B⁺y
//   import {pinvScenes, pinvDraw} from "../assets/scene-pinv.js"
// Data jsou stejná jako v kapitole o průmětu na přímku: tři pozorování y = (2; 4; 9).

import {PAL, f2, project3, vm} from "./scenes.js";

export const pinvScenes = [
  {title: "Data jako jeden bod", cap: "Tři pozorování 2, 4 a 9 jsou jeden vektor y. Každá osa patří jednomu pozorování.", dur: 8},
  {title: "Průměr je průmět na jedničky", cap: "Kolmý průmět y na přímku jedniček je (5; 5; 5). Průměr je jeho souřadnice: 1⁺y = 5.", dur: 10},
  {title: "Centrování je vektor projekce", cap: "Vektor projekce y − 5·1 = (−3; −1; 4) obsahuje odchylky od průměru. Dělá je centrovací matice I − P.", dur: 11},
  {title: "Regrese je průmět do roviny", cap: "Jedničky a x = (1; 2; 3) určují rovinu všech přímek. Průmět do ní dá přímku, c = B⁺y.", dur: 12},
  {title: "Jeden vzorec", cap: "Mění se jen matice báze B. Vždy c = B⁺y, průmět ŷ = B B⁺y a vektor projekce e = y − ŷ.", dur: 10}
];

// ---------- výpočty (nic se nepíše napevno, vše z dat) ----------
const y = [2, 4, 9], one = [1, 1, 1], xs = [1, 2, 3];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sc = (s, v) => v.map((q) => s * q);
const add = (a, b) => a.map((q, i) => q + b[i]);
const sub = (a, b) => a.map((q, i) => q - b[i]);
const n2 = (v) => dot(v, v);

// průměr: 1⁺ = 1ᵀ / (1ᵀ1)
const mean = dot(one, y) / n2(one);
const yBar = sc(mean, one), e0 = sub(y, yBar);
const Pone = [0, 1, 2].map(() => [0, 1, 2].map(() => 1 / 3));
const Cent = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? 1 : 0) - 1 / 3));

// regrese: B = (1  x), B⁺ = (BᵀB)⁻¹Bᵀ
const a11 = n2(one), a12 = dot(one, xs), a22 = n2(xs), det = a11 * a22 - a12 * a12;
const inv = [[a22 / det, -a12 / det], [-a12 / det, a11 / det]];
const Bpl = [0, 1].map((r) => [0, 1, 2].map((i) => inv[r][0] * one[i] + inv[r][1] * xs[i]));
const b = Bpl.map((row) => dot(row, y));
const yHat = add(sc(b[0], one), sc(b[1], xs)), e1 = sub(y, yHat);
const cx = sub(xs, sc(dot(one, xs) / 3, one));       // centrované x, kolmé na jedničky (pro kreslení roviny)
// číslo bez zbytečných nul, s desetinnou čárkou a pravým minusem (−2, 3,5, 101)
const num = (v) => String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");

export function pinvDraw(K, scene, t, P) {
  const {text, rich, line, arrow, poly, rightAngle, unit, ctx, matrix} = K;
  const cam = {az: 0.55 + 0.3 * (scene < 4 ? t : 1), el: 0.42, k: 30, ox: 650, oy: 330};
  const Tg = [3, 3, 3.5];
  const A = (p) => project3([p[0] - Tg[0], p[1] - Tg[1], p[2] - Tg[2]], cam);
  const fade = scene === 4 ? 0.35 : 1;
  const pO = A([0, 0, 0]), pY = A(y);
  const col3 = (v) => v.map((q) => [q]);
  const dotAt = (p, col, r = 6, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.restore(); };

  // osy jednotlivých pozorování
  [[10, 0, 0], [0, 10, 0], [0, 0, 11]].forEach((ax, i) => {
    const q = A(ax);
    line(pO[0], pO[1], q[0], q[1], PAL.axis, 1.3, null, 0.8 * fade);
    text((i + 1) + ". pozorování", q[0] + 6, q[1] - 6, 14, PAL.mute, "left", "normal", fade);
  });

  // rovina jedniček a x (scéna 3): α·1 + β·cx
  if (scene >= 3) {
    const pa = scene === 3 ? P(3, 0, 0.25) : 1;
    const pl = (al, be) => A(add(sc(al, one), sc(be, cx)));
    poly([pl(0, -4), pl(9, -4), pl(9, 4), pl(0, 4)], PAL.blue, 0.1 * pa * fade, PAL.blue, 0.45 * pa * fade);
    const px = A(xs);
    arrow(pO, px, PAL.blue, 3.5, pa, null, fade);
    rich(["*x"], px[0] + 10, px[1] + 16, 20, PAL.blue, "left", pa * fade);
  }

  // přímka jedniček a vektor 1
  if (scene >= 1) {
    const la = scene === 1 ? P(1, 0, 0.25) : 1;
    const l0 = A(sc(-1, one)), l1 = A(sc(8.5, one));
    line(l0[0], l0[1], l1[0], l1[1], PAL.blue, 1.5, [6, 5], la * fade);
    const p1 = A(one);
    arrow(pO, p1, PAL.blue, 4, la, null, fade);
    rich(["*1"], p1[0] - 14, p1[1] + 4, 20, PAL.blue, "right", la * fade);
    text("přímka stejných hodnot", l1[0] + 8, l1[1], 14, PAL.blue, "left", "normal", la * fade);
  }

  // vektor y
  arrow(pO, pY, PAL.mute, 3, scene === 0 ? P(0, 0.2, 0.6) : 1, null, scene === 4 ? 0.35 : 0.8);
  dotAt(pY, PAL.mute, 6, scene === 0 ? P(0, 0.5, 0.7) : fade);
  rich(["*y"], pY[0] + 12, pY[1] - 8, 22, PAL.mute, "left", scene === 0 ? P(0, 0.5, 0.7) : fade);

  // průmět na jedničky a vektor projekce (centrování)
  if (scene === 1 || scene === 2) {
    const f = scene === 1 ? P(1, 0.3, 0.6) : 1;
    const pB = A(yBar);
    line(pY[0], pY[1], pB[0], pB[1], PAL.fg, scene === 2 ? 3 : 2, scene === 2 ? null : [6, 5], f);
    dotAt(pB, PAL.accent, 7, f);
    rich(vm("5 · {1}"), pB[0] + 12, pB[1] + 24, 20, PAL.accent, "left", f);
    if (f > 0.9) rightAngle(pB, unit(pB, A(sc(8.5, one))), unit(pB, pY), 13, PAL.fg, f);
    if (scene === 2) {
      const mE = [(pY[0] + pB[0]) / 2, (pY[1] + pB[1]) / 2];
      text("odchylky od průměru", mE[0] + 12, mE[1], 16, PAL.fg, "left", "normal", P(2, 0.1, 0.3));
    }
  }

  // průmět do roviny (regrese)
  if (scene === 3) {
    const f = P(3, 0.35, 0.6);
    const pH = A(yHat);
    line(pY[0], pY[1], pH[0], pH[1], PAL.fg, 2.5, [6, 5], f);
    dotAt(pH, PAL.accent, 7, f);
    rich(["*ŷ"], pH[0] + 12, pH[1] + 24, 22, PAL.accent, "left", f);
    const mE = [(pY[0] + pH[0]) / 2, (pY[1] + pH[1]) / 2];
    rich(["*e"], mE[0] + 12, mE[1], 20, PAL.fg, "left", f);
  }

  // levý panel: matice a vektory, se kterými se počítá
  if (scene === 0) {
    text("y", 60, 150, 20, PAL.mute, "left", "600");
    matrix(col3(y), 40, 160, 22, PAL.mute, 1, 0);
  }
  if (scene === 1) {
    rich(vm("{1}⁺ = {1}ᵀ / ({1}ᵀ{1})"), 40, 150, 18, PAL.blue, "left");
    matrix([[1 / 3, 1 / 3, 1 / 3]], 40, 160, 18, PAL.blue, 1, 2);
    const f = P(1, 0.55, 0.8);
    rich(vm("{1}⁺{y} = (2 + 4 + 9) / 3 = " + num(mean)), 40, 250, 20, PAL.accent, "left", f);
    text("průměr = souřadnice průmětu", 40, 280, 16, PAL.fg, "left", "normal", f);
  }
  if (scene === 2) {
    rich(vm("{P} = {1} {1}⁺"), 40, 140, 17, PAL.blue, "left");
    matrix(Pone, 40, 150, 16, PAL.blue, 1, 2);
    const f = P(2, 0.25, 0.5);
    rich(vm("{I} − {P}  (centrovací matice)"), 40, 250, 17, PAL.fg, "left", f);
    matrix(Cent, 40, 260, 16, PAL.fg, f, 2);
    const g = P(2, 0.6, 0.85);
    rich(vm("({I} − {P}) {y}"), 230, 250, 17, PAL.fg, "left", g);
    matrix(col3(e0), 240, 260, 16, PAL.fg, g, 0);
    rich(vm("‖{y}‖² = ‖5·{1}‖² + ‖{y} − 5·{1}‖²"), 920, 470, 19, PAL.fg, "right", g);
    rich([num(n2(y)) + " = " + num(n2(yBar)) + " + " + num(n2(e0))], 920, 500, 21, PAL.accent, "right", g);
  }
  if (scene === 3) {
    rich(vm("{B} = ({1}  {x})"), 40, 130, 17, PAL.blue, "left");
    matrix([[1, 1], [1, 2], [1, 3]], 40, 140, 16, PAL.blue, 1, 0);
    rich(vm("{B}⁺ = ({B}ᵀ{B})⁻¹{B}ᵀ"), 150, 130, 17, PAL.blue, "left");
    matrix(Bpl, 150, 140, 16, PAL.blue, 1, 2);
    const f = P(3, 0.55, 0.85);
    rich(vm("{c} = {B}⁺{y}"), 40, 260, 17, PAL.accent, "left", f);
    matrix(col3(b), 40, 270, 18, PAL.accent, f, 1);
    rich(vm("{ŷ} = {B} {c}"), 160, 260, 17, PAL.accent, "left", f);
    matrix(col3(yHat), 160, 270, 18, PAL.accent, f, 1);
    rich(["~přímka ", "*ŷ", "~ = " + num(b[0]) + " + " + num(b[1]) + " ", "x"], 920, 500, 19, PAL.accent, "right", P(3, 0.75, 0.95));
  }
  if (scene === 4) {
    rich(vm("{c} = {B}⁺{y},   {ŷ} = {B} {B}⁺{y},   {e} = ({I} − {B} {B}⁺) {y}"), 480, 130, 26, PAL.accent, "center", P(4, 0.05, 0.25));
    text("B = sloupec jedniček  →  průměr", 480, 180, 19, PAL.fg, "center", "normal", P(4, 0.2, 0.4));
    text("B = jedničky a x  →  regresní přímka", 480, 210, 19, PAL.fg, "center", "normal", P(4, 0.35, 0.55));
    text("B = indikátory skupin  →  průměry skupin (ANOVA)", 480, 240, 19, PAL.fg, "center", "normal", P(4, 0.5, 0.7));
    text("počet rozměrů podprostoru = počet stupňů volnosti", 480, 290, 18, PAL.mute, "center", "normal", P(4, 0.7, 0.9));
  }
}
