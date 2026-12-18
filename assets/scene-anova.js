// Dvě vyprávěcí animace o rozkladu rozptylu: čísla na přímce a vektorový (geometrický) pohled.
// Používá přehrávač scén z assets/scenes.js. Data: 18 měření ve třech skupinách po šesti.
//   import {scenePlayer} from "../assets/scenes.js"
//   import {anovaNumbersScenes, anovaNumbersDraw, anovaVectorsScenes, anovaVectorsDraw} from "../assets/scene-anova.js"

import {PAL, cl, seg, mix, f2, f2z, vm} from "./scenes.js";

// ---- společná data ----
const G = [{n: "A", d: [2.0, 3.2, 4.1, 2.8, 3.6, 4.5]}, {n: "B", d: [4.8, 6.0, 7.2, 5.5, 6.6, 5.1]}, {n: "C", d: [6.5, 8.0, 9.1, 7.4, 8.6, 9.8]}];
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const all = G.flatMap((g) => g.d), N = all.length, gm = mean(all);
G.forEach((g) => { g.m = mean(g.d); g.v = g.d.reduce((s, v) => s + (v - g.m) ** 2, 0) / g.d.length; });
const SST = all.reduce((s, v) => s + (v - gm) ** 2, 0);
const SSW = G.reduce((s, g) => s + g.d.reduce((a, v) => a + (v - g.m) ** 2, 0), 0);
const SSB = G.reduce((s, g) => s + g.d.length * (g.m - gm) ** 2, 0);
const vT = SST / N, vW = SSW / N, vB = SSB / N;
const sumDev = all.reduce((s, v) => s + (v - gm), 0);
const cross = 2 * G.reduce((s, g) => s + g.d.reduce((a, v) => a + (v - g.m) * (g.m - gm), 0), 0) / N;
const MSB = SSB / 2, MSW = SSW / 15, Fst = MSB / MSW;
const FY = 128;

// =====================================================================================
// 1) čísla na přímce
// =====================================================================================
export const anovaNumbersScenes = [
  {title: "Tři skupiny", cap: "18 měření ve třech skupinách po šesti. Liší se průměrem i rozptýlením hodnot.", dur: 3.5},
  {title: "Celkový průměr a rozptyl", cap: "Odchylky od průměru se sečtou na nulu, proto je před sčítáním umocníme.", dur: 8},
  {title: "Průměry skupin a vnitroskupinový rozptyl", cap: "Rozptyl uvnitř skupin: odchylky od průměru vlastní skupiny.", dur: 7.5},
  {title: "Meziskupinový rozptyl", cap: "Rozptyl průměrů skupin kolem celkového průměru (váha je počet bodů).", dur: 7.5},
  {title: "Proč to sedí?", cap: "Odchylky se sčítají přesně, druhé mocniny až po sečtení všech bodů.", dur: 11},
  {title: "Průměry k sobě", cap: "Posuneme skupiny k celkovému průměru, rozdíly mezi skupinami mizí.", dur: 7},
  {title: "Body ke svým průměrům", cap: "Stáhneme body do středů skupin, rozptyl uvnitř skupin mizí.", dur: 7}
];

export function anovaNumbersDraw(K, scene, t, P) {
  const {text, rich, line, dot, ctx} = K;
  const X0 = 110, X1 = 900, W = X1 - X0, px = (v) => X0 + v / 12 * W;
  const rowY = [168, 226, 284], AXY = 322, BY = 372, BH = 24;
  const axis = () => {
    line(X0 - 12, AXY, X1 + 12, AXY, PAL.axis, 2);
    for (let v = 0; v <= 12; v += 2) { line(px(v), AXY - 5, px(v), AXY + 5, PAL.axis, 2); text(String(v), px(v), AXY + 24, 14, PAL.mute, "center"); }
  };
  if (scene >= 5) {
    const s = seg(t, 0.15, 0.7);
    axis();
    const gx = px(gm);
    line(gx, 140, gx, AXY, PAL.fg, 2, [6, 5], 0.75);
    let ssb = 0, ssw = 0, sst = 0;
    G.forEach((g, gi) => {
      const y = rowY[gi], gmN = scene === 5 ? g.m - s * (g.m - gm) : g.m, xm = px(gmN);
      line(X0 - 12, y, X1 + 12, y, PAL.grid, 1);
      text("skupina " + g.n, X0 - 22, y + 5, 15, PAL.fg, "right");
      g.d.forEach((v) => {
        const q = scene === 5 ? v - s * (g.m - gm) : gmN + (1 - s) * (v - gmN), x = px(q);
        line(x, y - 5, xm, y - 5, PAL.fg, 3, null, 0.9);
        line(xm, y + 5, gx, y + 5, PAL.blue, 3.5, null, 0.9);
        dot(x, y, PAL.g[gi]);
        ssw += (q - gmN) ** 2; sst += (q - gm) ** 2;
      });
      ssb += g.d.length * (gmN - gm) ** 2;
      line(xm, y - 16, xm, y + 16, PAL.fg, 4);
    });
    const wW = ssw / SST * W, wB = ssb / SST * W, ly = BY + BH + 26;
    ctx.fillStyle = PAL.grid; ctx.fillRect(X0, BY, W, BH);
    ctx.fillStyle = PAL.fg; ctx.fillRect(X0, BY, wW, BH);
    ctx.fillStyle = PAL.blue; ctx.fillRect(X0 + wW, BY, wB, BH);
    rich(["σ²", "_uvnitř", " = " + f2(ssw / N)], X0, ly, 18, PAL.fg, "left");
    rich(["σ²", "_mezi", " = " + f2(ssb / N)], X1, ly, 18, PAL.blue, "right");
    rich(["σ²", "_celk", " = " + f2(sst / N)], 480, ly, 20, PAL.fg, "center");
    rich(["η² = " + f2(ssb / (sst || 1))], 480, ly + 34, 17, PAL.mute, "center");
    const fa = seg(t, 0.75, 0.95);
    rich(scene === 5 ? ["σ²", "_celk", " = σ²", "_uvnitř"] : ["σ²", "_celk", " = σ²", "_mezi"], 480, FY, 24, PAL.blue, "center", fa);
    return;
  }
  axis();
  const gx = px(gm), gl = P(1, 0, 0.25);
  if (gl > 0) { line(gx, 140 + (1 - gl) * 40, gx, AXY, PAL.fg, 2, [6, 5], 0.75 * gl); rich(["x̄", " = " + f2(gm)], gx + 8, 152, 15, PAL.fg, "left", gl); }
  const ta = scene <= 1 ? 0.9 : scene === 2 ? 0.9 - 0.6 * P(2, 0, 0.25) : 0.3;
  const wa = scene === 3 ? 0.25 : scene === 4 ? 0.25 + 0.75 * seg(t, 0, 0.25) : 1;
  G.forEach((g, gi) => {
    const y = rowY[gi], xm = px(g.m);
    line(X0 - 12, y, X1 + 12, y, PAL.grid, 1);
    const la = scene === 0 ? seg(t, 0.3, 0.6) : 1;
    text("skupina " + g.n, X0 - 22, y + (scene >= 2 ? -2 : 5), 15, PAL.fg, "right", "normal", la);
    rich(["s²", " = " + f2(g.v)], X0 - 22, y + 14, 13, PAL.mute, "right", P(2, 0.5, 0.7));
    g.d.forEach((v, i) => {
      const idx = gi * 6 + i, x = px(v), a = scene === 0 ? seg(t, idx / N * 0.5, idx / N * 0.5 + 0.3) : 1;
      const f1 = P(1, 0.2, 0.45); if (f1 > 0) line(x, y, x + (gx - x) * f1, y, PAL.mute, 2, null, ta);
      const f2_ = P(2, 0.25, 0.55); if (f2_ > 0) line(x, y - 5, x + (xm - x) * f2_, y - 5, PAL.fg, 3, null, wa);
      const f3 = P(3, 0, 0.4); if (f3 > 0) line(xm, y + 5, xm + (gx - xm) * f3, y + 5, PAL.blue, 3.5);
      dot(x, y, PAL.g[gi], a);
    });
    const fm = P(2, 0, 0.25);
    if (fm > 0) { line(xm, y - 16 * fm, xm, y + 16 * fm, PAL.fg, 4); rich(["x̄", "_" + g.n], xm, y - 22, 15, PAL.fg, "center", fm); }
  });
  if (scene === 4) {
    const a = seg(t, 0.15, 0.3), y = rowY[2], x = px(G[2].d[2]), xm = px(G[2].m);
    rich(["x − x̄", "_k"], (x + xm) / 2, y - 14, 15, PAL.fg, "center", a);
    rich(["x̄", "_k", " − x̄"], (xm + gx) / 2, y + 26, 15, PAL.blue, "center", a);
  }
  if (scene === 1) {
    rich(["Σ (x − x̄) = " + f2z(sumDev)], 480, FY, 24, PAL.fg, "center", P(1, 0.45, 0.55) * (1 - P(1, 0.62, 0.7)));
    rich(["σ²", "_celk", " = Σ (x − x̄)² / N"], 480, FY, 24, PAL.blue, "center", P(1, 0.66, 0.78));
  }
  if (scene === 2) rich(["σ²", "_uvnitř", " = Σ (x − x̄", "_k", ")² / N"], 480, FY, 24, PAL.fg, "center", P(2, 0.3, 0.5));
  if (scene === 3) rich(["σ²", "_mezi", " = Σ n", "_k", " (x̄", "_k", " − x̄)² / N"], 480, FY, 24, PAL.blue, "center", P(3, 0.2, 0.4));
  if (scene === 4) rich(["(x − x̄) = (x − x̄", "_k", ") + (x̄", "_k", " − x̄)"], 480, FY, 24, PAL.fg, "center", P(4, 0, 0.2));
  const bf = P(1, 0.65, 0.9), wW = vW / vT * W, wB = vB / vT * W;
  if (bf > 0) {
    ctx.fillStyle = mix(PAL.mute, PAL.grid, P(2, 0, 0.3)); ctx.fillRect(X0, BY, W * bf, BH);
    ctx.fillStyle = PAL.fg; ctx.fillRect(X0, BY, wW * P(2, 0.55, 0.85), BH);
    ctx.fillStyle = PAL.blue; ctx.fillRect(X0 + wW, BY, wB * P(3, 0.5, 0.85), BH);
    rich(["σ²", "_celk", " = " + f2(vT)], X0, BY - 9, 17, PAL.mute, "left", bf);
    rich(["σ²", "_uvnitř", " = " + f2(vW)], X0 + wW / 2, BY + BH + 26, 17, PAL.fg, "center", P(2, 0.8, 1));
    rich(["σ²", "_mezi", " = " + f2(vB)], X0 + wW + wB / 2, BY + BH + 26, 17, PAL.blue, "center", P(3, 0.8, 1));
  }
  if (scene === 3) text("součet vychází přesně na celkový rozptyl, proč?", X1, BY - 9, 16, PAL.mute, "right", "normal", P(3, 0.88, 1));
  if (scene === 4) {
    text("(a + b)² není a² + b²: přibývá 2ab", 480, 458, 17, PAL.fg, "center", "normal", P(4, 0.3, 0.45));
    rich(["Křížový člen  Σ 2(x − x̄", "_k", ")(x̄", "_k", " − x̄) / N = " + f2z(cross) + "   v každé skupině je Σ (x − x̄", "_k", ") = 0"], 480, 486, 16, PAL.fg, "center", P(4, 0.5, 0.65));
    rich(["σ²", "_celk", " = σ²", "_uvnitř", " + σ²", "_mezi", "     (" + f2(vT) + " = " + f2(vW) + " + " + f2(vB) + ")"], 480, 520, 22, PAL.blue, "center", P(4, 0.75, 0.92));
  }
}

// =====================================================================================
// 2) vektorový (geometrický) pohled
// =====================================================================================
export const anovaVectorsScenes = [
  {title: "Měření jako vektor", cap: "18 hodnot je jeden vektor y v prostoru pozorování (ℝ¹⁸). Vektory 1 a y leží v jedné rovině.", dur: 6},
  {title: "Celkový průměr jako průmět", cap: "Odchylky d = y − x̄·1 jsou kolmé na vektor jedniček 1, proto se jejich součet rovná nule.", dur: 8},
  {title: "Průměry skupin", cap: "Každé měření nahradíme průměrem jeho skupiny: vznikne vektor ŷ.", dur: 8},
  {title: "Odchylky b a w, natočení pohledu", cap: "Rozdíl d se skládá z b a w. V této rovině je vidíme jen jako stíny, proto natočíme pohled.", dur: 14},
  {title: "Pythagorova věta", cap: "Zepředu je vidět pravý úhel mezi b a w: druhá mocnina délky d je součet druhých mocnin délek b a w.", dur: 11},
  {title: "Stupně volnosti a poměr F", cap: "Rozptyl se dělí na rozměry podprostorů, ve kterých vektory b a w leží.", dur: 9},
  {title: "Co je totéž jako v číselné animaci?", cap: "Křížový člen, který se vynuloval, je skalární součin kolmých vektorů.", dur: 10}
];

const A = gm * Math.sqrt(N), Bn = Math.sqrt(SSB), Wn = Math.sqrt(SSW), Dn = Math.sqrt(SST);
const bp = Bn * Wn / Dn, bd = Bn * Bn / Dn;
const PO = [-A, 0, 0], PG = [0, 0, 0], PY = [0, 0, Dn], PH = [0, bp, bd];
const RHO = Math.atan2(bd, bp);

export function anovaVectorsDraw(K, scene, t, P0) {
  const {text, rich, line, arrow, rightAngle, poly, unit, mid, ctx} = K;
  const P = (k, a, b) => P0(k, a, b);
  const TX = 58, CW = 53, HY = 158, R0 = 176, RH = 14.2, GAP = 4;
  const rowYv = (i) => R0 + i * RH + Math.floor(i / 6) * GAP;
  const fs = (v) => { const a = Math.abs(v) < 5e-9 ? 0 : v; return (a < 0 ? "−" : "") + Math.abs(a).toFixed(2).replace(".", ","); };
  const bump = (tt, a, b, c, d) => seg(tt, a, b) * (1 - seg(tt, c, d));
  const sumOf = (f) => all.reduce((s, v, i) => s + f(v, G[Math.floor(i / 6)]), 0);

  // tabulka: sloupec je jeden vektor
  function drawTable(Pf, tt, am = 1) {
    const colsDef = [
      {h: ["*y"], c: () => PAL.fg, f: (v) => v, one: 1, a: (i) => scene === 0 ? seg(tt, i / N * 0.4, i / N * 0.4 + 0.15) : 1, hl: scene === 0 ? bump(tt, 0.45, 0.55, 0.8, 0.9) : 0},
      {h: vm("x̄·{1}"), c: () => PAL.mute, f: () => gm, a: () => Pf(1, 0.1, 0.28), hl: scene === 1 ? bump(tt, 0.1, 0.2, 0.35, 0.45) : 0},
      {h: ["*d"], c: () => PAL.mute, f: (v) => v - gm, a: () => Pf(1, 0.4, 0.6), hl: scene === 1 ? bump(tt, 0.4, 0.5, 0.68, 0.78) : 0,
        s1: () => Pf(1, 0.72, 0.82), s2: () => Pf(1, 0.85, 0.95), S1: sumOf((v) => v - gm), S2: SST},
      {h: ["*ŷ"], c: () => PAL.mute, f: (v, g) => g.m, a: () => Pf(2, 0.1, 0.3), hl: scene === 2 ? bump(tt, 0.3, 0.38, 0.52, 0.62) : 0},
      {h: ["*b"], c: () => PAL.blue, f: (v, g) => g.m - gm, a: () => Pf(3, 0.15, 0.3), hl: scene === 3 ? bump(tt, 0.15, 0.2, 0.3, 0.38) : 0,
        s1: () => Pf(3, 0.5, 0.58), s2: () => Pf(3, 0.58, 0.66), S1: sumOf((v, g) => g.m - gm), S2: SSB},
      {h: ["*w"], c: () => PAL.fg, f: (v, g) => v - g.m, a: () => Pf(3, 0.28, 0.4), hl: scene === 3 ? bump(tt, 0.28, 0.33, 0.42, 0.5) : 0,
        s1: () => Pf(3, 0.54, 0.62), s2: () => Pf(3, 0.62, 0.7), S1: sumOf((v, g) => v - g.m), S2: SSW}];
    const sy1 = R0 + 17 * RH + 2 * GAP + 22, sy2 = sy1 + 16;
    G.forEach((g, gi) => {
      const y0 = rowYv(gi * 6) - 11, y1 = rowYv(gi * 6 + 5) + 4;
      ctx.save(); ctx.globalAlpha = am; ctx.fillStyle = PAL.g[gi]; ctx.fillRect(44, y0, 4, y1 - y0); ctx.restore();
      text(g.n, TX + 4, rowYv(gi * 6), 11, PAL.mute, "left", "normal", am);
    });
    colsDef.forEach((c, ci) => {
      const x = TX + ci * CW, col = c.c(), ca = c.a(0) * am;
      if (c.hl > 0.01) { ctx.save(); ctx.globalAlpha = 0.13 * c.hl * am; ctx.fillStyle = col === PAL.mute ? PAL.axis : col; ctx.fillRect(x + 2, HY - 17, CW - 4, sy2 - HY + 22); ctx.restore(); }
      rich(c.h, x + CW / 2, HY, 15, col, "center", (scene === 0 && ci === 0 ? seg(tt, 0, 0.1) : c.a(0)) * am);
      all.forEach((v, i) => {
        const g = G[Math.floor(i / 6)], al = c.a(i) * am;
        if (al > 0) text(c.one ? v.toFixed(1).replace(".", ",") : fs(c.f(v, g)), x + CW - 7, rowYv(i), 12.5, col, "right", "normal", al);
      });
      if (c.s1) {
        const a1 = c.s1() * am, a2 = c.s2() * am;
        if (a1 > 0) { line(x + 6, sy1 - 14, x + CW - 4, sy1 - 14, PAL.axis, 1, null, a1); text(fs(c.S1), x + CW - 7, sy1, 12.5, col, "right", "600", a1); }
        if (a2 > 0) text(fs(c.S2), x + CW - 7, sy2, 12.5, col, "right", "600", a2);
      }
    });
    rich(["Σ"], TX + CW - 10, sy1, 14, PAL.mute, "right", Math.max(Pf(1, 0.72, 0.82) * am, 0));
    rich(["Σ²"], TX + CW - 10, sy2, 14, PAL.mute, "right", Pf(1, 0.85, 0.95) * am);
  }

  // kamera: 3D souřadnice vzhledem k bodu x̄·1, osy 1, e a d
  let CAM = {th: 0, ph: 0, ro: 0, ax: 790, ay: 420, k: 14};
  if (scene === 3) { const s = seg(t, 0.4, 0.8); CAM.th = s * Math.PI / 2; CAM.ph = 0.5 * Math.sin(Math.PI * s); }
  if (scene === 4) { const e = seg(t, 0, 0.3); CAM.th = Math.PI / 2; CAM.ro = RHO * e; CAM.ax = 790 - 310 * e; CAM.ay = 420 - 60 * e; CAM.k = 14 - e; }
  if (scene >= 5) { CAM.th = Math.PI / 2; CAM.ro = RHO; CAM.ax = 480; CAM.ay = 360; CAM.k = 13; }
  const pr = (p) => {
    const c = Math.cos(CAM.th), s = Math.sin(CAM.th), cp = Math.cos(CAM.ph), sp = Math.sin(CAM.ph);
    const sx0 = p[0] * c + p[1] * s, dep = -p[0] * s + p[1] * c, sy0 = -p[2] * cp - dep * sp;
    const cr = Math.cos(CAM.ro), sr = Math.sin(CAM.ro);
    return [CAM.ax + (sx0 * cr - sy0 * sr) * CAM.k, CAM.ay + (sx0 * sr + sy0 * cr) * CAM.k];
  };

  function draw3D(Pf, tt) {
    const pO = pr(PO), pG = pr(PG), pY = pr(PY), pH = pr(PH);
    text(scene <= 2 ? "rovina vektorů 1 a y (pohled kolmo na ni)" : "ℝ¹⁸ – pohled se natáčí kolem osy d", 920, 150, 14, PAL.mute, "right");
    const s = scene === 3 ? seg(tt, 0.4, 0.8) : 0, pa = scene === 3 ? Math.sin(Math.PI * s) : 0;
    if (pa > 0.01) {
      const c = [[-A, 0, 0], [0.2 * A, 0, 0], [0.2 * A, 1.5 * bp, 1.5 * bd], [-A, 1.5 * bp, 1.5 * bd]].map(pr);
      poly(c, PAL.blue, 0.1 * pa, PAL.blue, 0.6 * pa);
      text("podprostor V (dim 3)", c[3][0] + 6, c[3][1] - 8, 14, PAL.blue, "left", "normal", pa);
    }
    if (scene <= 1) {
      line(pO[0], pO[1], pG[0] + 40, pG[1], PAL.axis, 1.5, [3, 5], 0.9);
      text("směr 1 = (1, 1, …, 1)", pO[0] + 10, pO[1] + 24, 14, PAL.mute, "left", "normal", 1 - Pf(1, 0, 0.1));
    }
    ctx.save(); ctx.fillStyle = PAL.fg; ctx.beginPath(); ctx.arc(pO[0], pO[1], 3.5, 0, 7); ctx.fill(); ctx.restore();
    arrow(pO, pY, PAL.fg, 2.5, Pf(0, 0.45, 0.8), null, scene === 0 ? 1 : 0.8);
    rich(["*y"], pY[0] + 10, pY[1] - 6, 19, PAL.fg, "left", Pf(0, 0.75, 0.9));
    arrow(pO, pG, PAL.axis, 4.5, Pf(1, 0.1, 0.35));
    rich(vm("x̄·{1}"), (pO[0] + pG[0]) / 2, pO[1] + 24, 17, PAL.mute, "center", Pf(1, 0.3, 0.45) * (scene === 3 ? 1 - seg(tt, 0.4, 0.55) : 1));
    const fd = Pf(1, 0.4, 0.65);
    arrow(pG, pY, PAL.mute, 3, fd, scene === 3 ? [6, 5] : null, scene === 3 ? 1 - 0.55 * seg(tt, 0.1, 0.2) : 1);
    if (scene <= 1) rich(["*d"], (pG[0] + pY[0]) / 2 - 14, (pG[1] + pY[1]) / 2, 18, PAL.mute, "left", Pf(1, 0.55, 0.7));
    if (scene === 1) rightAngle(pG, unit(pG, pO), unit(pG, pY), 12, PAL.fg, Pf(1, 0.65, 0.75));
    arrow(pO, pH, PAL.mute, 2.5, Pf(2, 0.3, 0.55), null, 0.85);
    rich(["*ŷ"], pH[0] + 14, pH[1] + 4, 17, PAL.mute, "left", Pf(2, 0.45, 0.6));
    text("ŷ leží mimo tuto rovinu, vidíme jen jeho stín", 920, 176, 15, PAL.mute, "right", "normal", scene === 2 ? Pf(2, 0.58, 0.7) : 0);
    if (scene === 3) {
      arrow(pG, pH, PAL.blue, 4, Pf(3, 0.15, 0.3));
      arrow(pH, pY, PAL.fg, 4, Pf(3, 0.28, 0.4));
      const m1 = mid(pG, pH), m2 = mid(pH, pY);
      rich(["*b"], m1[0] + 12, m1[1] + 6, 19, PAL.blue, "left", Pf(3, 0.25, 0.35));
      rich(["*w"], m2[0] - 12, m2[1] + 2, 19, PAL.fg, "right", Pf(3, 0.33, 0.43));
      text("zatím vidíme jen „stíny“ b a w, leží mimo tuto rovinu", 920, 176, 15, PAL.mute, "right", "normal", Pf(3, 0.3, 0.4) * (1 - seg(tt, 0.46, 0.56)));
      rightAngle(pH, unit(pH, pG), unit(pH, pY), 12, PAL.fg, Pf(3, 0.78, 0.88));
    }
  }

  function squareOn(Pp, Q, R) {
    const d = [Q[0] - Pp[0], Q[1] - Pp[1]]; let n = [-d[1], d[0]];
    if (n[0] * (R[0] - Pp[0]) + n[1] * (R[1] - Pp[1]) > 0) n = [-n[0], -n[1]];
    return {pts: [Pp, Q, [Q[0] + n[0], Q[1] + n[1]], [Pp[0] + n[0], Pp[1] + n[1]]], c: [(Pp[0] + Q[0]) / 2 + n[0] / 2, (Pp[1] + Q[1]) / 2 + n[1] / 2], n};
  }

  const D1 = 490, D2 = 516;
  if (scene <= 3) {
    drawTable(P, t, 1); draw3D(P, t);
    if (scene === 0) {
      rich(["*y", "~ = (", "y", "_1", "~, ", "y", "_2", "~, …, ", "y", "_18", "~)"], 480, FY, 24, PAL.fg, "center", P(0, 0.5, 0.7));
      rich(["*y", "~   naměřené hodnoty, jedna složka na každé měření"], 40, D1, 17, PAL.fg, "left", P(0, 0.1, 0.3));
    }
    if (scene === 1) {
      rich(vm("{d} = {y} − x̄·{1}"), 480, FY, 24, PAL.fg, "center", P(1, 0.05, 0.15) * (1 - P(1, 0.7, 0.8)));
      rich(["Σ ", "d", "_i", "~ = ", "*d", "~·", "*1", "~ = 0   ⇒   ", "*d", "~ ⊥ ", "*1"], 480, FY, 24, PAL.blue, "center", P(1, 0.7, 0.82) * (1 - P(1, 0.86, 0.92)));
      rich(["SS", "_celk", "~ = ‖", "*d", "~‖² = Σ ", "d", "_i", "~² = " + f2(SST)], 480, FY, 24, PAL.blue, "center", P(1, 0.88, 0.97));
      rich(vm("x̄·{1}").concat(["~   celkový průměr v každé složce (průmět ", "*y", "~ na přímku ", "*1", "~)"]), 40, D1, 17, PAL.mute, "left", P(1, 0.1, 0.25));
      rich(vm("{d} = {y} − x̄·{1}").concat(["~   odchylky od celkového průměru"]), 40, D2, 17, PAL.mute, "left", P(1, 0.4, 0.55));
    }
    if (scene === 2) {
      rich(["*ŷ", "~ = (", "x̄", "_A", "~, …, ", "x̄", "_B", "~, …, ", "x̄", "_C", "~)"], 480, FY, 24, PAL.fg, "center", P(2, 0.4, 0.55));
      rich(["*ŷ", "~   průměr skupiny, do které měření patří"], 40, D1, 17, PAL.mute, "left", P(2, 0.15, 0.3));
    }
    if (scene === 3) {
      rich(vm("{d} = {b} + {w}"), 480, FY, 24, PAL.fg, "center", P(3, 0.3, 0.42) * (1 - P(3, 0.5, 0.58)));
      rich(vm("{b} ⊥ {w}"), 480, FY, 24, PAL.blue, "center", P(3, 0.85, 0.95));
      rich(vm("{b} = {ŷ} − x̄·{1}").concat(["~   rozdíly průměrů skupin od celkového průměru"]), 40, D1, 17, PAL.blue, "left", P(3, 0.15, 0.3));
      rich(vm("{w} = {y} − {ŷ}").concat(["~   odchylky měření od průměru jejich skupiny"]), 40, D2, 17, PAL.fg, "left", P(3, 0.28, 0.4));
    }
    return;
  }
  if (scene === 4) {
    const Pq = (a, b) => seg(t, a, b);
    drawTable(() => 1, t, 1);
    const pO = pr(PO), pG = pr(PG), pY = pr(PY), pH = pr(PH), fo = 1 - Pq(0, 0.3);
    arrow(pO, pY, PAL.fg, 2.5, 1, null, 0.8 * fo);
    arrow(pO, pG, PAL.axis, 4.5, 1, null, fo);
    arrow(pO, pH, PAL.mute, 2.5, 1, null, 0.85 * fo);
    const sa = Pq(0.4, 0.6);
    const sb = squareOn(pG, pH, pY), sw = squareOn(pH, pY, pG), sd = squareOn(pG, pY, pH);
    if (sa > 0) {
      poly(sb.pts, PAL.blue, 0.16 * sa, PAL.blue, sa);
      poly(sw.pts, PAL.fg, 0.16 * sa, PAL.fg, sa);
      poly(sd.pts, PAL.mute, 0.16 * sa, PAL.mute, sa);
    }
    arrow(pG, pH, PAL.blue, 3.5); arrow(pH, pY, PAL.fg, 3.5); arrow(pG, pY, PAL.mute, 3.5);
    rightAngle(pH, unit(pH, pG), unit(pH, pY), 12, PAL.fg, Pq(0.3, 0.4));
    const inw = (sq, m) => { const l = Math.hypot(sq.n[0], sq.n[1]); return [m[0] - sq.n[0] / l * 16, m[1] - sq.n[1] / l * 16]; };
    const mb = inw(sb, mid(pG, pH)), mw = inw(sw, mid(pH, pY));
    rich(["*b"], mb[0], mb[1] + 6, 18, PAL.blue, "center", Pq(0.32, 0.42));
    rich(["*w"], mw[0], mw[1] + 6, 18, PAL.fg, "center", Pq(0.32, 0.42));
    const la = Pq(0.58, 0.7);
    rich(vm("‖{b}‖²"), sb.c[0], sb.c[1], 22, PAL.blue, "center", la); text(f2(SSB), sb.c[0], sb.c[1] + 24, 17, PAL.blue, "center", "normal", la);
    rich(vm("‖{w}‖²"), sw.c[0], sw.c[1] - 2, 14, PAL.fg, "center", la); text(f2(SSW), sw.c[0], sw.c[1] + 14, 13, PAL.fg, "center", "normal", la);
    rich(vm("‖{d}‖²"), sd.c[0], sd.c[1], 22, PAL.mute, "center", la); text(f2(SST), sd.c[0], sd.c[1] + 24, 17, PAL.mute, "center", "normal", la);
    rich(vm("‖{d}‖² = ‖{b}‖² + ‖{w}‖²"), 480, FY, 24, PAL.blue, "center", Pq(0.45, 0.55));
    const X = 660;
    rich(["SS", "_mezi", "~ = ‖", "*b", "~‖² = " + f2(SSB)], X, 200, 20, PAL.blue, "left", Pq(0.6, 0.68));
    rich(["SS", "_uvnitř", "~ = ‖", "*w", "~‖² = " + f2(SSW)], X, 236, 20, PAL.fg, "left", Pq(0.66, 0.74));
    rich(["SS", "_celk", "~ = ‖", "*d", "~‖² = " + f2(SST)], X, 272, 20, PAL.mute, "left", Pq(0.72, 0.8));
    rich([f2(SST) + " = " + f2(SSB) + " + " + f2(SSW)], X, 320, 22, PAL.fg, "left", Pq(0.78, 0.86));
    text("÷ N = 18", X, 356, 17, PAL.mute, "left", "normal", Pq(0.86, 0.92));
    rich(["σ²", "_celk", " = σ²", "_mezi", " + σ²", "_uvnitř"], X, 392, 19, PAL.blue, "left", Pq(0.88, 0.95));
    rich([f2(vT) + " = " + f2(vB) + " + " + f2(vW)], X, 424, 18, PAL.mute, "left", Pq(0.92, 0.98));
    return;
  }
  if (scene === 5) {
    const Pq = (a, b) => seg(t, a, b), tw = 26, gap = 4, x0 = 404, ty = 176, CX = 670;
    drawTable(() => 1, t, 1);
    rich(["N = 1 + (k − 1) + (N − k)   →   18 = 1 + 2 + 15"], CX, FY, 20, PAL.blue, "center", Pq(0.25, 0.4));
    const c = Pq(0.28, 0.42), xs = (i) => x0 + i * (tw + gap);
    for (let i = 0; i < 18; i++) {
      const a = Pq(i / 18 * 0.2, i / 18 * 0.2 + 0.1), tg = i === 0 ? PAL.mute : i < 3 ? PAL.blue : PAL.fg;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = mix(PAL.axis, tg, c); ctx.fillRect(xs(i), ty, tw, tw); ctx.restore();
    }
    const ca = Pq(0.42, 0.56), by = ty + tw + 12;
    rich(vm("x̄·{1}"), xs(0) + tw / 2, ty - 10, 15, PAL.mute, "center", ca);
    line(xs(1), by, xs(2) + tw, by, PAL.blue, 2, null, ca);
    line(xs(3), by, xs(17) + tw, by, PAL.fg, 2, null, ca);
    rich(["*b", "~   mezi, k − 1 = 2"], (xs(1) + xs(2) + tw) / 2, by + 26, 15, PAL.blue, "center", ca);
    rich(["*w", "~   uvnitř, N − k = 15"], (xs(3) + xs(17) + tw) / 2, by + 26, 15, PAL.fg, "center", ca);
    rich(["MS", "_mezi", " = SS", "_mezi", " / 2 = " + f2(MSB)], CX, 306, 21, PAL.blue, "center", Pq(0.6, 0.72));
    rich(["MS", "_uvnitř", " = SS", "_uvnitř", " / 15 = " + f2(MSW)], CX, 344, 21, PAL.fg, "center", Pq(0.68, 0.8));
    rich(["F = MS", "_mezi", " / MS", "_uvnitř", " = " + f2(Fst)], CX, 398, 25, PAL.blue, "center", Pq(0.8, 0.92));
    text("Kdyby skupiny nic neznamenaly, připadal by na jednu dimenzi", CX, 444, 15, PAL.mute, "center", "normal", Pq(0.9, 1));
    text("stejný „šum“ v obou prostorech: F ≈ 1.", CX, 464, 15, PAL.mute, "center", "normal", Pq(0.9, 1));
    return;
  }
  // scene 6: slovník čísla ↔ geometrie
  {
    const Pq = (a, b) => seg(t, a, b), XL = 410, XA = 652, XR = 675;
    drawTable(() => 1, t, 1);
    text("číselná animace", XL, 152, 15, PAL.mute, "left", "600", Pq(0.05, 0.15));
    text("geometrie", XR, 152, 15, PAL.blue, "left", "600", Pq(0.05, 0.15));
    const rows = [
      [["x − x̄", "~   odchylky"], ["~složky vektoru ", "*d"]],
      [["Σ (x − x̄) = 0"], vm("{d} ⊥ {1}").concat(["~   (kolmé na ", "*1", "~)"])],
      [["SS = Σ (x − x̄)²"], vm("SS = ‖{d}‖²").concat(["~   (délka na druhou)"])],
      [["Σ (x − x̄", "_k", ") = 0", "~  v každé skupině"], vm("{w} ⊥ V").concat(["~   (kolmé na podprostor)"])],
      [["křížový člen = " + f2z(cross)], vm("{b}·{w} = 0").concat(["~   (pravý úhel)"])]];
    rows.forEach((r, i) => {
      const y = 196 + i * 46, a = Pq(0.1 + i * 0.11, 0.2 + i * 0.11);
      line(XL, y - 26, 930, y - 26, PAL.grid, 1, null, a);
      rich(r[0], XL, y, 16, PAL.fg, "left", a);
      rich(r[1], XR, y, 16, PAL.blue, "left", a);
      text("↔", XA - 5, y, 17, PAL.axis, "center", "normal", a);
    });
    rich(vm("‖{b} + {w}‖² = ‖{b}‖² + 2 {b}·{w} + ‖{w}‖² = ‖{b}‖² + ‖{w}‖²"), 670, 452, 19, PAL.blue, "center", Pq(0.72, 0.86));
    text("Kolmé vektory mají nulový skalární součin, křížový člen zmizí.", 670, 486, 15, PAL.mute, "center", "normal", Pq(0.86, 0.97));
  }
}
