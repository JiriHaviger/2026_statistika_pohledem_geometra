// Vyprávěcí animace parciální korelace (přehrávač scén z assets/scenes.js):
//   veličiny jsou jednotkové vektory, korelace kosinus úhlu; odečíst vliv Z znamená udělat stín na rovinu kolmou k Z
//   import {parcialniScenes, parcialniDraw} from "../assets/scene-parcialni.js"
// Příklady jsou stejné jako v kapitole: společná příčina (0,7; 0,7; 0,49) a skrytá souvislost (0,6; −0,6; 0).

import {PAL, project3} from "./scenes.js";

export const parcialniScenes = [
  {title: "Tři veličiny, tři vektory", cap: "Korelace je kosinus úhlu. Zmrzlina X a utonutí Y svírají ostrý úhel, obě se přitom kloní k teplotě Z.", dur: 9},
  {title: "Odečíst vliv teploty je stín", cap: "Svítíme ve směru Z na rovinu kolmou k Z. Ve stínu zbude jen to, co s teplotou nesouvisí.", dur: 10},
  {title: "Úhel mezi stíny je parciální korelace", cap: "Díváme se ve směru Z, teplota je teď jediný bod. Stíny jsou kolmé: parciální korelace je nula.", dur: 12},
  {title: "Opačný případ: skrytá souvislost", cap: "Tady jsou X a Y v prostoru kolmé, jejich stíny ale svírají ostrý úhel. Vliv Z souvislost zakrýval.", dur: 13}
];

// ---------- výpočty ----------
const num = (v, d = 2) => (Math.abs(v) < 0.005 ? "0" : v.toFixed(d)).replace(".", ",").replace("-", "−");
const deg = (c) => Math.round(Math.acos(c) * 180 / Math.PI) + "°";

// jednotkové vektory se zadanými korelacemi; Z míří svisle, X leží nad osou 1
function vectors(xz, yz, xy) {
  const lx = Math.sqrt(1 - xz * xz), ly = Math.sqrt(1 - yz * yz);      // délky stínů
  const par = (xy - xz * yz) / (lx * ly), s = Math.sqrt(1 - par * par);
  return {xz, yz, xy, lx, ly, par, dot: xy - xz * yz, X: [lx, 0, xz], Y: [ly * par, ly * s, yz]};
}
const COMMON = vectors(0.7, 0.7, 0.49), HIDDEN = vectors(0.6, -0.6, 0);
const ZV = [0, 0, 1], O3 = [0, 0, 0];
const scale = (s, v) => v.map((q) => s * q);
const floorOf = (v) => [v[0], v[1], 0];

// body oblouku mezi dvěma směry (pro znázornění úhlu)
function arcPts(a, b, r) {
  const n = (v) => { const l = Math.hypot(...v); return scale(1 / l, v); };
  const A = n(a), B = n(b), th = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
  return Array.from({length: 25}, (_, i) => {
    const f = i / 24, p = Math.sin((1 - f) * th) / Math.sin(th), q = Math.sin(f * th) / Math.sin(th);
    return [0, 1, 2].map((j) => r * (p * A[j] + q * B[j]));
  });
}

export function parcialniDraw(K, scene, t, P) {
  const {text, rich, line, arrow, poly, rightAngle, unit, ctx} = K;
  const V = scene === 3 ? HIDDEN : COMMON;
  // pohled ze strany → pohled ve směru Z
  const top = scene === 2 ? P(2, 0.08, 0.4) : scene === 3 ? P(3, 0.45, 0.72) : 0;
  const el0 = 0.42, side = scene === 3 ? 345 : 410;
  const cam = {az: 0.35, el: el0 + (Math.PI / 2 - el0) * top, k: 225 - 37 * top, ox: 640, oy: side + (322 - side) * top};
  const A = (p) => project3(p, cam);
  const path = (pts, col, w, alpha) => {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
    pts.map(A).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
  };
  const dotAt = (p, col, r, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.restore(); };
  const O = A(O3), pX = A(V.X), pY = A(V.Y), pZ = A(ZV);
  const sX = floorOf(V.X), sY = floorOf(V.Y), qX = A(sX), qY = A(sY);

  // rovina kolmá k Z
  const fl = scene === 0 ? 0 : scene === 1 ? P(1, 0.05, 0.2) : 1;
  poly(Array.from({length: 60}, (_, i) => A([1.05 * Math.cos(i * Math.PI / 30), 1.05 * Math.sin(i * Math.PI / 30), 0])), PAL.mute, 0.12 * fl, PAL.mute, 0.7 * fl, 1.4);

  // stíny
  const sh = scene === 0 ? 0 : scene === 1 ? P(1, 0.3, 0.65) : scene === 2 ? 1 : P(3, 0.28, 0.42);
  if (sh > 0) {
    [[V.X, sX], [V.Y, sY]].forEach(([v, s]) => {
      const a = A(v), b = A([s[0], s[1], v[2] * (1 - sh)]);
      line(a[0], a[1], b[0], b[1], PAL.mute, 1.8, [6, 5], 1 - 0.6 * top);
    });
    const g = scene === 1 ? P(1, 0.6, 0.8) : scene === 2 ? 1 : P(3, 0.38, 0.5);
    arrow(O, qX, PAL.accent, 5, g); arrow(O, qY, PAL.accent, 5, g);
    const lab = scene === 1 ? g : top;
    text("stín X", qX[0] + 14, qX[1] + (top > 0.5 ? 24 : 20), 17, PAL.accent, "left", "600", lab);
    text("stín Y", qY[0] - 14, qY[1] + (top > 0.5 ? -12 : -8), 17, PAL.accent, "right", "600", lab);
  }

  // vektory X, Y, Z (při pohledu shora splývají se svými stíny, proto zeslábnou)
  const f = scene === 0 ? [P(0, 0.08, 0.25), P(0, 0.2, 0.4), P(0, 0.35, 0.55)] : scene === 3 ? [P(3, 0, 0.08), P(3, 0.02, 0.1), P(3, 0.04, 0.12)] : [1, 1, 1];
  const va = 1 - top;
  arrow(O, pZ, PAL.fg, 4, f[0], null, va);
  arrow(O, pX, PAL.blue, 4, f[1], null, va); arrow(O, pY, PAL.blue, 4, f[2], null, va);
  const names = scene === 3 ? ["Z", "X", "Y"] : ["Z teplota", "X zmrzlina", "Y utonutí"];
  text(names[0], pZ[0] + 12, pZ[1] + 4, 19, PAL.fg, "left", "600", f[0] * (1 - top));
  text(names[1], pX[0] + 12, pX[1] + 4, 19, PAL.blue, "left", "600", f[1] * (1 - top));
  text(names[2], pY[0] + (scene === 3 ? 12 : -12), pY[1] + (scene === 3 ? 14 : 4), 19, PAL.blue, scene === 3 ? "left" : "right", "600", f[2] * (1 - top));
  if (top > 0) { dotAt(O, PAL.fg, 6, top); text("Z míří k nám", O[0] + 2, O[1] + 30, 16, PAL.fg, "center", "normal", top); }

  // úhel mezi X a Y v prostoru, potom úhel mezi stíny
  const ang = scene === 0 ? P(0, 0.55, 0.7) : scene === 1 ? 0.5 : scene === 3 ? P(3, 0.12, 0.2) * (1 - top) : 1 - top;
  path(arcPts(V.X, V.Y, 0.34), PAL.blue, 2.4, ang);
  const flat = scene === 2 ? P(2, 0.42, 0.55) : scene === 3 ? P(3, 0.72, 0.82) : 0;
  if (flat > 0) {
    if (Math.abs(V.par) < 0.01) rightAngle(O, unit(O, qX), unit(O, qY), 24, PAL.accent, flat);
    else path(arcPts(sX, sY, 0.26), PAL.accent, 3, flat);
  }

  // levý panel: čísla, která odpovídají délkám a úhlům v obrázku
  if (scene === 0) {
    const g = P(0, 0.6, 0.75);
    rich(["ρ", "_XY", " = 0,49"], 40, 170, 26, PAL.blue, "left", g);
    text("úhel mezi X a Y je " + deg(V.xy), 40, 198, 16, PAL.blue, "left", "normal", g);
    const h = P(0, 0.78, 0.9);
    rich(["ρ", "_XZ", " = ρ", "_YZ", " = 0,7"], 40, 250, 22, PAL.fg, "left", h);
    text("obě svírají se Z úhel " + deg(V.xz), 40, 276, 16, PAL.fg, "left", "normal", h);
  }
  if (scene === 1) {
    const g = P(1, 0.65, 0.85);
    text("výška vektoru nad rovinou", 40, 160, 16, PAL.fg);
    rich(["ρ", "_XZ", " = 0,7"], 40, 188, 22, PAL.fg);
    text("délka stínu (Pythagorova věta)", 40, 244, 16, PAL.accent, "left", "normal", g);
    rich(["√(1 − 0,7²) = " + num(V.lx)], 40, 272, 22, PAL.accent, "left", g);
  }
  if (scene >= 2) {
    const g = scene === 2 ? P(2, 0.45, 0.58) : P(3, 0.74, 0.84), h = scene === 2 ? P(2, 0.62, 0.75) : P(3, 0.84, 0.94);
    if (scene === 3) {
      rich(["ρ", "_XY", " = 0"], 40, 160, 24, PAL.blue, "left", P(3, 0.1, 0.2));
      text("v prostoru svírají 90°", 40, 186, 16, PAL.blue, "left", "normal", P(3, 0.1, 0.2));
    } else {
      rich(["ρ", "_XY", " = 0,49"], 40, 160, 24, PAL.blue);
      text("v prostoru svírají " + deg(V.xy), 40, 186, 16, PAL.blue);
    }
    rich(["ρ", "_XY·Z", " = " + num(V.par)], 40, 246, 28, PAL.accent, "left", g);
    text("stíny svírají " + deg(V.par), 40, 274, 16, PAL.accent, "left", "normal", g);
    // členy vzorce: skalární součin stínů a jejich délky
    const b = V.xz * V.yz;
    text("skalární součin stínů (čitatel)", 40, 350, 16, PAL.mute, "left", "normal", h);
    rich([num(V.xy) + " − " + (b < 0 ? "(" + num(b) + ")" : num(b)) + " = " + num(V.dot)], 40, 376, 21, PAL.fg, "left", h);
    text("součin délek stínů (jmenovatel)", 40, 420, 16, PAL.mute, "left", "normal", h);
    rich([num(V.lx) + " · " + num(V.ly) + " = " + num(V.lx * V.ly)], 40, 446, 21, PAL.fg, "left", h);
  }
}
