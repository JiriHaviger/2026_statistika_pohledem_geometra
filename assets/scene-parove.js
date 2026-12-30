// Vyprávěcí animace pro spárovaná data (přehrávač scén z assets/scenes.js):
//   parove – dva studenti, dvě měření a jejich rozdíl jako vektor, průmět rozdílu na vektor jedniček
//   import {paroveScenes, paroveDraw} from "../assets/scene-parove.js"
// Čísla v animaci (první dva studenti a všech osm) musí souhlasit s daty v kapitole dskr-11-dva-soubory.

import {PAL, vm} from "./scenes.js";

export const paroveScenes = [
  {title: "Dvě měření jsou dva vektory", cap: "Prostor pozorování: osy jsou studenti, výsledky na začátku jsou vektor y₁, na konci y₂.", dur: 9},
  {title: "Rozdíl je vektor", cap: "Rozdíl d = y₂ − y₁ vede od konce prvního vektoru ke konci druhého. Přeneseme ho do počátku.", dur: 11},
  {title: "Průměrná změna je průmět", cap: "Kolmý průmět d na vektor 1 je d̄ · 1: změna, kterou by měl každý student při stejném zlepšení.", dur: 11},
  {title: "Odchylky změn a rozptyl", cap: "Vektor odchylek e říká, jak se změny liší student od studenta. Rozptyl změn je ‖e‖² / n.", dur: 12},
  {title: "Všech osm studentů", cap: "U osmi studentů je prostor osmirozměrný, ale vše platí stejně. Vektory jsou sloupce tabulky.", dur: 12}
];

const lerp = (a, b, t) => a + (b - a) * t;
const num = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, "").replace(".", ",")).replace("-", "−");

// první dva studenti: y₁ = (2; 4), y₂ = (5; 6), d = (3; 2), průměr změny 2,5, e = (0,5; −0,5)
const Y1 = [2, 4], Y2 = [5, 6], D = [3, 2], M = 2.5, E = [0.5, -0.5];
// všech osm studentů (první dva jsou studenti z roviny vlevo)
const P1 = [2, 4, 6, 3, 5, 7, 4, 3], P2 = [5, 6, 7, 6, 9, 6, 6, 5];
const D8 = P2.map((v, i) => v - P1[i]), M8 = D8.reduce((a, b) => a + b, 0) / D8.length, E8 = D8.map((v) => v - M8);
const Q8 = E8.reduce((a, v) => a + v * v, 0);

export function paroveDraw(K, scene, t, P) {
  const {text, rich, line, arrow, dot, rightAngle, matrix, unit} = K;
  const S = 52, A = (p) => [110 + p[0] * S, 490 - p[1] * S];
  const O = A([0, 0]);
  const fade = scene === 4 ? 1 - P(4, 0, 0.25) : 1;

  if (fade > 0) {
    arrow(A([-0.3, 0]), A([7.6, 0]), PAL.axis, 1.8, 1, null, fade); arrow(A([0, -0.3]), A([0, 7.2]), PAL.axis, 1.8, 1, null, fade);
    text("1. student", A([7.6, 0])[0], 516, 15, PAL.mute, "right", "normal", fade);
    text("2. student", 122, A([0, 7.2])[1] + 6, 15, PAL.mute, "left", "normal", fade);

    const a1 = P(0, 0.1, 0.4), a2 = P(0, 0.45, 0.75);
    const y1 = A(Y1), y2 = A(Y2);
    arrow(O, y1, PAL.mute, 4.5, a1, null, fade); dot(y1[0], y1[1], PAL.mute, a1 * fade, 5);
    rich(["*y", "_1"], y1[0] - 12, y1[1] - 8, 24, PAL.mute, "right", a1 * fade);
    arrow(O, y2, PAL.fg, 4.5, a2, null, fade); dot(y2[0], y2[1], PAL.fg, a2 * fade, 5);
    rich(["*y", "_2"], y2[0] + 12, y2[1] - 6, 24, PAL.fg, "left", a2 * fade);

    // vektor jedniček a přímka c · 1 od třetí scény, aby průmět měl kam dopadnout
    const a3 = P(2, 0.02, 0.2);
    if (a3 > 0) {
      const L1 = A([6.6, 6.6]);
      line(O[0], O[1], L1[0], L1[1], PAL.axis, 2, null, a3 * fade);
      rich(["~přímka ", "c", "~ · ", "*1"], L1[0] + 10, L1[1] + 4, 16, PAL.mute, "right", a3 * fade);
      arrow(O, A([1, 1]), PAL.fg, 4, 1, null, a3 * fade);
      rich(["*1"], A([1, 1])[0] + 8, A([1, 1])[1] - 12, 22, PAL.fg, "left", a3 * fade);
    }

    // rozdíl: nejdřív od konce y₁ ke konci y₂, potom přenesený do počátku
    if (scene >= 1) {
      const draw = P(1, 0.05, 0.35), move = P(1, 0.5, 0.85);
      const from = [lerp(y1[0], O[0], move), lerp(y1[1], O[1], move)];
      const to = [from[0] + D[0] * S, from[1] - D[1] * S];
      arrow(from, to, PAL.blue, 4.5, draw, null, fade);
      const dTip = move > 0.97 ? A(D) : to;
      if (draw > 0.9) rich(["*d"], (from[0] + dTip[0]) / 2 - 8, (from[1] + dTip[1]) / 2 - 12, 26, PAL.blue, "right", fade);
    }
    // průmět d na přímku jedniček a vektor odchylek
    if (scene >= 2) {
      const m = A([M, M]), d = A(D), p = P(2, 0.15, 0.5), q = P(2, 0.55, 0.85);
      arrow(O, m, PAL.mute, 4.5, p, null, fade); dot(m[0], m[1], PAL.mute, p * fade, 5);
      rich(vm("d̄ · {1}"), m[0] - 12, m[1] + 24, 18, PAL.mute, "right", p * fade);
      arrow(m, d, PAL.accent, 4, q, null, fade);
      rightAngle(m, unit(m, O), unit(m, d), 14, PAL.fg, P(2, 0.8, 0.95) * fade);
      if (q > 0.9) rich(["*e"], (m[0] + d[0]) / 2 + 12, (m[1] + d[1]) / 2 + 20, 26, PAL.accent, "left", fade);
    }
  }

  // tabulka vektorů vpravo
  if (scene < 4) {
    const px = 620, col = (name, v, i, c, alpha) => {
      const x = px + i * 68;
      rich(vm(name), x + 8, 150, 19, c, "left", alpha);
      matrix(v.map((q) => [num(q)]), x, 162, 21, c, alpha, 0);
    };
    col("y₁", Y1, 0, PAL.mute, P(0, 0.1, 0.4));
    col("y₂", Y2, 1, PAL.fg, P(0, 0.45, 0.75));
    col("d", D, 2, PAL.blue, P(1, 0.4, 0.7));
    col("d̄ · 1", [M, M], 3, PAL.mute, P(2, 0.2, 0.5));
    col("e", E, 4, PAL.accent, P(2, 0.6, 0.85));
    const x = px - 10;
    if (scene === 1) rich(vm("{d} = (5 − 2; 6 − 4)"), x, 300, 20, PAL.fg, "left", P(1, 0.4, 0.7));
    if (scene === 2) {
      text("d̄ = (3 + 2) / 2 = 2,5", x, 300, 20, PAL.fg, "left", "normal", P(2, 0.25, 0.5));
      text("průměrná změna o 2,5 bodu", x, 330, 19, PAL.mute, "left", "normal", P(2, 0.3, 0.55));
    }
    if (scene === 3) {
      rich(vm("‖{d}‖² = ‖d̄ · {1}‖² + ‖{e}‖²"), x, 300, 22, PAL.fg, "left", P(3, 0.05, 0.2));
      text("13 = 12,5 + 0,5", x, 330, 20, PAL.fg, "left", "normal", P(3, 0.15, 0.3));
      rich(vm("‖d̄ · {1}‖² = n · d̄² = 2 · 2,5² = 12,5"), x, 366, 18, PAL.mute, "left", P(3, 0.3, 0.45));
      rich(vm("‖{e}‖² = 0,5² + (−0,5)² = 0,5"), x, 394, 18, PAL.accent, "left", P(3, 0.45, 0.6));
      rich(["~rozptyl změn: ‖", "*e", "~‖² / ", "n", "~ = 0,25"], x, 438, 20, PAL.accent, "left", P(3, 0.65, 0.8));
    }
  }

  // osm studentů: totéž v prostoru, který nelze nakreslit
  if (scene === 4) {
    const a = P(4, 0.15, 0.4), px = 590, cols = [["{y₁}", P1, PAL.mute], ["{y₂}", P2, PAL.fg], ["{d}", D8, PAL.blue], ["d̄ · {1}", D8.map(() => M8), PAL.mute], ["{e}", E8, PAL.accent]];
    cols.forEach(([name, v, c], i) => {
      const x = px + i * 72;
      rich(vm(name), x + 8, 150, 19, c, "left", a);
      matrix(v.map((q) => [num(q)]), x, 162, 19, c, a, 0);
    });
    text("osm studentů", 60, 180, 24, PAL.fg, "left", "600", a);
    text("vektory mají osm složek", 60, 214, 20, PAL.mute, "left", "normal", a);
    text(`průměrná změna d̄ = ${num(D8.reduce((p, v) => p + v, 0))} / 8 = ${num(M8)}`, 60, 270, 20, PAL.fg, "left", "normal", P(4, 0.3, 0.5));
    rich(vm(`‖{e}‖² = ${num(Q8)}`), 60, 306, 20, PAL.accent, "left", P(4, 0.45, 0.65));
    text(`rozptyl změn ${num(Q8)} / 8 = ${num(Q8 / 8)}`, 60, 342, 20, PAL.accent, "left", "600", P(4, 0.6, 0.8));
    text(`směrodatná odchylka ${num(Math.round(Math.sqrt(Q8 / 8) * 100) / 100)}`, 60, 378, 19, PAL.accent, "left", "normal", P(4, 0.7, 0.9));
  }
}
