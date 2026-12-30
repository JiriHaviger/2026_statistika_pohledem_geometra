// Vyprávěcí animace pro popisnou statistiku (přehrávač scén z assets/scenes.js):
//   zastupce – přímka jedniček, třída jako úsek na ní, nekolmý průmět dat na střed třídy: ze tří čísel jedno
//   skupiny – tři zásilky a dva dopravci: kolmý průmět do roviny vektorů uvnitř skupin stálých a Pythagorova věta
//   simplex – vektor četností v prostoru a jeho posun po paprsku do roviny relativních četností
//   ecdf – od deseti hodnot ke schodovité distribuční funkci a zpět ke kvantilu
//   mean – průměr jako kolmý průmět na přímku stejných hodnot, rozptyl jako délka vektoru odchylek
//   spread – rozptyl v Pythagorově větě a vektor odchylek v podprostoru kolmém k vektoru jedniček
//   shape – z-skóry tří hodnot na kružnici, šikmost jako funkce úhlu
//   stejne – dva soubory se stejným průmětem a délkou odchylek, ale jiným tvarem (odchylky na kružnici)
//   import {ecdfScenes, ecdfDraw, meanScenes, meanDraw} from "../assets/scene-dskr.js"

import {PAL, seg, f2, project3, vm} from "./scenes.js";

// popisek sloupce: text se složenými závorkami je vektor (tučně), bez nich rovný text
const lab = (n) => (n.includes("{") ? vm(n) : ["~" + n]);
import {C} from "./jhrules.js";
import {vozidla, cetnosti, tabulkaCetnosti} from "./dskr.js";

// =====================================================================================
// 1) distribuční funkce
// =====================================================================================
export const ecdfScenes = [
  {title: "Deset hodnot na ose", cap: "Počet vozidel v deseti domácnostech. Každý puntík je jedna domácnost.", dur: 5},
  {title: "Kolik jich je nejvýše x?", cap: "Hranice jede zleva doprava a počítáme podíl domácností, které už jsou za ní.", dur: 12},
  {title: "Výška skoku je relativní četnost", cap: "Funkce poskočí jen tam, kde nějaká hodnota je, a o tolik, kolik domácností ji má.", dur: 7},
  {title: "Obrácená otázka: kvantil", cap: "Zvolíme podíl na svislé ose, jdeme doprava ke schodům a dolů přečteme hodnotu.", dur: 10}
];

const T = tabulkaCetnosti(cetnosti(vozidla));
const X = (v) => 110 + v * 62, Y = (F) => 450 - F * 280;

export function ecdfDraw(K, scene, t, P) {
  const {text, line, dot, ctx} = K;
  const ring = (x, y, col, alpha) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = C.bg; ctx.strokeStyle = col; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  };
  // osy
  line(X(0), Y(0), X(12.3), Y(0), PAL.axis, 2);
  for (let v = 0; v <= 12; v++) { line(X(v), Y(0), X(v), Y(0) + 6, PAL.axis, 1.5); text(String(v), X(v), Y(0) + 24, 15, PAL.mute, "center"); }
  text("počet vozidel x", X(12.3), Y(0) + 48, 15, PAL.mute, "right");
  const yAlpha = scene === 0 ? 0 : 1;
  if (yAlpha) {
    line(X(0), Y(0), X(0), Y(1.06), PAL.axis, 2);
    [0.25, 0.5, 0.75, 1].forEach((F) => { line(X(0) - 6, Y(F), X(0), Y(F), PAL.axis, 1.5); text(f2(F), X(0) - 12, Y(F) + 5, 15, PAL.mute, "right"); });
    text("podíl F(x)", X(0) - 12, Y(1.06) - 8, 15, PAL.mute, "left");
  }
  const hranice = scene === 0 ? -1 : scene === 1 ? 12.2 * seg(t, 0.05, 0.9) : 12.2;
  // domácnosti jako puntíky nad osou
  const seen = {};
  vozidla.forEach((v, i) => {
    const k = (seen[v] = (seen[v] || 0) + 1);
    const a = scene === 0 ? P(0, i * 0.06, i * 0.06 + 0.2) : scene === 1 ? 0.9 : 0.3;
    const za = scene === 0 || v <= hranice;
    dot(X(v), Y(0) - 16 - (k - 1) * 17, za ? PAL.blue : PAL.axis, a, 7);
  });
  // schody až po hranici
  if (scene > 0) {
    let prev = 0, from = 0;
    T.concat([{x: 12.2, F: 1}]).forEach((r, i) => {
      const to = Math.min(r.x, hranice);
      if (to > from) line(X(from), Y(prev), X(to), Y(prev), PAL.blue, 4);
      if (i < T.length && r.x <= hranice) { ring(X(r.x), Y(prev), PAL.blue, 1); dot(X(r.x), Y(r.F), PAL.blue, 1, 5.5); }
      from = r.x; prev = r.F;
    });
  }
  if (scene === 1) {
    line(X(hranice), Y(0), X(hranice), Y(1.06), PAL.accent, 2.5, [6, 5]);
    const k = vozidla.filter((v) => v <= hranice).length;
    text("nejvýše " + f2(hranice) + " vozidla: " + k + " z 10", 920, 140, 20, PAL.fg, "right");
  }
  if (scene === 2) {
    const a = P(2, 0.1, 0.35);
    line(X(2), Y(0.1), X(2), Y(0.4), PAL.accent, 6, null, a);
    text("skok u x = 2 má výšku 0,3", X(2.3), Y(0.2), 19, PAL.accent, "left", "normal", a);
    text("protože 3 z 10 domácností mají 2 vozidla", X(2.3), Y(0.2) + 26, 16, PAL.mute, "left", "normal", P(2, 0.3, 0.55));
    text("mezi hodnotami funkce stojí: nic nového nepřibylo", 920, 140, 17, PAL.fg, "right", "normal", P(2, 0.55, 0.8));
  }
  if (scene === 3) {
    const kv = (p, x, a0, a1, label, yText) => {   // popisky vlevo nahoře, kde nejsou schody
      const h = P(3, a0, a0 + (a1 - a0) / 2), d = P(3, a0 + (a1 - a0) / 2, a1);
      if (h <= 0) return;
      line(X(0), Y(p), X(0) + (X(x) - X(0)) * h, Y(p), PAL.accent, 3, [7, 5]);
      if (d > 0) { line(X(x), Y(p), X(x), Y(p) + (Y(0) - Y(p)) * d, PAL.accent, 3, [7, 5]); }
      text(label, 128, yText, 20, PAL.accent, "left", "normal", d);
    };
    kv(0.5, 3, 0.05, 0.4, "podíl 0,5: medián je 3", 194);
    kv(0.75, 5, 0.45, 0.8, "podíl 0,75: horní kvartil je 5", 222);
  }
}

// =====================================================================================
// 2) průměr jako kolmý průmět
// =====================================================================================
export const meanScenes = [
  {title: "Dvě domácnosti, jeden bod", cap: "První má 7 vozidel, druhá 3. V prostoru pozorování je to jeden vektor.", dur: 6},
  {title: "Přímka stejných hodnot", cap: "Chceme jediné číslo za obě domácnosti: bod, který má obě souřadnice stejné.", dur: 9},
  {title: "Nejbližší bod je průměr", cap: "Nejblíž k datům je patní bod kolmice. Obě jeho souřadnice jsou rovny průměru ȳ.", dur: 8},
  {title: "Pythagorova věta", cap: "Data se rozpadla na dvě kolmé složky: y = ȳ · 1 + e.", dur: 8},
  {title: "Délka odchylek je rozptyl", cap: "Druhá mocnina délky vektoru e dělená počtem hodnot je rozptyl, odmocnina z něj směrodatná odchylka.", dur: 8}
];

const OX = 200, OY = 492, S = 42;
const A = (p) => [OX + p[0] * S, OY - p[1] * S];

export function meanDraw(K, scene, t, P) {
  const {text, rich, line, arrow, dot, rightAngle, matrix, unit} = K;
  const O = A([0, 0]), y = A([7, 3]), m = A([5, 5]);
  arrow(O, A([9.2, 0]), PAL.axis, 2); arrow(O, A([0, 8.6]), PAL.axis, 2);
  text("1. domácnost", A([9.2, 0])[0], OY + 26, 15, PAL.mute, "right");
  text("2. domácnost", OX - 12, A([0, 8.6])[1] + 6, 15, PAL.mute, "right");
  [3, 5, 7].forEach((v) => { text(String(v), A([v, 0])[0], OY + 22, 14, PAL.mute, "center"); text(String(v), OX - 14, A([0, v])[1] + 5, 14, PAL.mute, "right"); });

  if (scene >= 1) {
    const a = P(1, 0, 0.25);
    line(O[0], O[1], A([8, 8])[0], A([8, 8])[1], PAL.axis, 2.5, null, a);
    rich(["~přímka ", "c", "~ · ", "*1"], A([8, 8])[0] - 12, A([8, 8])[1] - 4, 16, PAL.mute, "right", a);
  }
  arrow(O, y, PAL.blue, 4.5, scene === 0 ? P(0, 0.15, 0.55) : 1);
  dot(y[0], y[1], PAL.blue, scene === 0 ? P(0, 0.5, 0.7) : 1);
  rich(["*y"], y[0] + 14, y[1] + 6, 24, PAL.blue, "left", scene === 0 ? P(0, 0.5, 0.7) : 1);

  const px = 660;
  rich(["*y"], px, 150, 19, PAL.blue, "left"); matrix([[7], [3]], px - 8, 162, 21, PAL.blue, 1, 0);

  if (scene === 1) {
    // bod putuje po přímce a ukazuje, jak daleko je od dat
    const c = 1.5 + 6 * seg(t, 0.2, 0.65) - 2.5 * seg(t, 0.7, 0.95);
    const q = A([c, c]), d = Math.hypot(7 - c, 3 - c);
    line(y[0], y[1], q[0], q[1], PAL.fg, 2, [6, 5], P(1, 0.2, 0.3));
    dot(q[0], q[1], PAL.accent, P(1, 0.2, 0.3));
    text("c = " + f2(c), px, 300, 19, PAL.accent, "left", "normal", P(1, 0.2, 0.3));
    rich(vm("‖{y} − c · {1}‖ = " + f2(d)), px, 328, 19, PAL.fg, "left", P(1, 0.2, 0.3));
  }
  if (scene >= 2) {
    const a = P(2, 0.1, 0.45);
    line(y[0], y[1], m[0], m[1], PAL.fg, 2.5, [6, 5], a);
    arrow(O, m, PAL.accent, 4.5, a);
    dot(m[0], m[1], PAL.accent, a);
    rightAngle(m, unit(m, O), unit(m, y), 15, PAL.fg, P(2, 0.45, 0.65));
    rich(vm("ȳ · {1}"), px + 98, 150, 19, PAL.accent, "left", a); matrix([[5], [5]], px + 90, 162, 21, PAL.accent, a, 0);
    rich(["*e"], px + 232, 150, 19, PAL.fg, "left", a); matrix([[2], ["−2"]], px + 215, 162, 21, PAL.fg, a, 0);
  }
  if (scene === 2) text("ȳ = (7 + 3) / 2 = 5", px, 300, 20, PAL.accent, "left", "normal", P(2, 0.65, 0.85));
  if (scene >= 3) {
    const a = P(3, 0.15, 0.4);
    rich(vm("‖{y}‖² = 7² + 3² = 58"), px - 40, 298, 19, PAL.blue, "left", a);
    rich(vm("‖ȳ · {1}‖² = 5² + 5² = 50"), px - 40, 328, 19, PAL.accent, "left", P(3, 0.3, 0.55));
    rich(vm("‖{e}‖² = 2² + (−2)² = 8"), px - 40, 358, 19, PAL.fg, "left", P(3, 0.45, 0.7));
    rich(vm("‖{y}‖² = ‖ȳ · {1}‖² + ‖{e}‖²"), px - 40, 398, 22, PAL.fg, "left", P(3, 0.65, 0.85));
    text("58 = 50 + 8", px - 40, 426, 20, PAL.fg, "left", "normal", P(3, 0.75, 0.95));
  }
  if (scene === 4) {
    rich(vm("σ² = ‖{e}‖² / n = 8 / 2 = 4"), px - 40, 462, 20, PAL.fg, "left", P(4, 0.2, 0.45));
    rich(vm("σ = ‖{e}‖ / √n = 2"), px - 40, 490, 20, PAL.fg, "left", P(4, 0.4, 0.65));
    text("s deseti domácnostmi: stejný obrázek", px - 40, 514, 15, PAL.mute, "left", "normal", P(4, 0.65, 0.9));
    text("v deseti rozměrech", px - 40, 532, 15, PAL.mute, "left", "normal", P(4, 0.65, 0.9));
  }
}

// =====================================================================================
// 2b) rozptyl: vektor odchylek v Pythagorově větě a jeho podprostor kolmý k vektoru jedniček
// =====================================================================================
export const spreadScenes = [
  {title: "Data a vektor jedniček", cap: "Dvě domácnosti s 7 a 3 vozidly jsou vektor y. Vektor 1 určuje přímku stejných hodnot.", dur: 7},
  {title: "Průměrná část a odchylky", cap: "Kolmý průmět na přímku je ȳ · 1. Co z dat zbývá, je vektor odchylek e.", dur: 8},
  {title: "Rozptyl v Pythagorově větě", cap: "Jedna odvěsna patří průměru, druhá rozptylu: ‖e‖² = n · σ².", dur: 10},
  {title: "Odchylky do počátku", cap: "Přeneseme e do počátku. Leží na přímce kolmé k vektoru 1.", dur: 9},
  {title: "Ať jsou data jakákoli", cap: "Data se mění, e z kolmé přímky neodejde: jeho složky se vždy sečtou na nulu.", dur: 18},
  {title: "Tři hodnoty: rovina místo přímky", cap: "V prostoru zbývá odchylkám celá rovina kolmá k vektoru 1. Obecně n − 1 rozměrů.", dur: 14}
];

// poloha dat v páté scéně a co se při přechodu děje
const spreadPath = [[7, 3], [9, 5], [8, 2], [3, 7], [5, 5], [7, 3]];
const spreadNotes = ["k oběma přičteno 2: e se nehne", "větší rozdíl: e se prodlouží", "pořadí se otočí: e míří na druhou stranu", "stejné hodnoty: e je nulový", "zpět na začátek"];
const num = (v) => {
  const r = Math.round(v * 10) / 10;
  return (Number.isInteger(r) ? String(Math.abs(r)) : Math.abs(r).toFixed(1).replace(".", ",")).replace(/^/, r < 0 ? "−" : "");
};

function spreadPlane(K, scene, t, P) {
  const {text, rich, line, arrow, dot, rightAngle, matrix, unit} = K;
  const S = 34, A = (p) => [330 + p[0] * S, 380 - p[1] * S];
  const O = A([0, 0]);
  let d = [7, 3], note = "";
  if (scene === 4) {
    const u = Math.min(t / 0.98, 0.9999) * 5, i = Math.floor(u), m = seg(u - i, 0.05, 0.65);
    d = spreadPath[i].map((v, j) => lerp(v, spreadPath[i + 1][j], m));
    note = spreadNotes[i];
  }
  const mean = (d[0] + d[1]) / 2, e = [d[0] - mean, d[1] - mean];
  const y = A(d), m = A([mean, mean]), eo = A(e);

  arrow(A([-5, 0]), A([9.6, 0]), PAL.axis, 1.8); arrow(A([0, -4.3]), A([0, 7.9]), PAL.axis, 1.8);
  text("1. domácnost", A([9.6, 0])[0], 404, 15, PAL.mute, "right");
  text("2. domácnost", 318, A([0, 7.9])[1] + 8, 15, PAL.mute, "right");

  const a0 = scene === 0 ? P(0, 0.4, 0.65) : 1;
  const L0 = A([-2.5, -2.5]), L1 = A([7.6, 7.6]);
  line(L0[0], L0[1], L1[0], L1[1], PAL.axis, 2, null, a0);
  rich(["~přímka ", "c", "~ · ", "*1"], L1[0] - 12, L1[1] + 2, 16, PAL.mute, "right", a0);

  arrow(O, y, PAL.blue, 4.5, scene === 0 ? P(0, 0.1, 0.4) : 1);
  dot(y[0], y[1], PAL.blue, scene === 0 ? P(0, 0.35, 0.45) : 1);
  rich(["*y"], y[0] + 14, y[1] + 6, 24, PAL.blue, "left", scene === 0 ? P(0, 0.35, 0.5) : 1);

  if (scene >= 1) {
    const a = P(1, 0.05, 0.35), b = P(1, 0.4, 0.65);
    arrow(O, m, PAL.mute, 4.5, a);
    dot(m[0], m[1], PAL.mute, a, 5);
    // odchylky: od paty kolmice k datům
    arrow(m, y, PAL.accent, 4, b, null, scene >= 4 || (scene === 3 && t > 0.2) ? 0.45 : 1);
    if (Math.hypot(e[0], e[1]) > 0.6 && scene < 3) rightAngle(m, unit(m, O), unit(m, y), 14, PAL.fg, P(1, 0.65, 0.8));
    if (b > 0.9 && scene < 3) rich(["*e"], (m[0] + y[0]) / 2 + 14, (m[1] + y[1]) / 2 - 8, 26, PAL.accent, "left", 1);
    if (scene < 3) rich(vm("ȳ · {1}"), m[0] - 16, m[1] - 8, 18, PAL.mute, "right", a);
  }
  // vektor jedniček přes průmět, aby zůstal vidět
  arrow(O, A([1, 1]), PAL.fg, 4, a0);
  rich(["*1"], A([1, 1])[0] - 12, A([1, 1])[1] - 6, 22, PAL.fg, "right", a0);

  if (scene >= 3) {
    const lineA = P(3, 0.5, 0.75), move = P(3, 0.15, 0.55);
    const K0 = A([-4.2, 4.2]), K1 = A([4.2, -4.2]);
    line(K0[0], K0[1], K1[0], K1[1], PAL.accent, 2, [7, 5], 0.75 * lineA);
    text("přímka e₁ + e₂ = 0", K0[0] - 6, K0[1] - 10, 16, PAL.accent, "left", "normal", lineA);
    // přenesení vektoru z paty kolmice do počátku
    const from = [m[0] * (1 - move) + O[0] * move, m[1] * (1 - move) + O[1] * move];
    const to = [from[0] + e[0] * S, from[1] - e[1] * S];
    arrow(from, to, PAL.accent, 4.5);
    dot(to[0], to[1], PAL.accent, move > 0.95 ? 1 : 0);
    if (move > 0.95) rich(["*e"], to[0] + 12, to[1] - 8, 26, PAL.accent, "left", 1);
    if (Math.hypot(e[0], e[1]) > 0.6) rightAngle(O, unit(O, L1), unit(O, to), 18, PAL.fg, P(3, 0.75, 0.9));
  }

  const px = 690;
  const column = (name, v, x, col, alpha) => {
    rich(lab(name), x + 8, 150, 19, col, "left", alpha);
    matrix([[num(v[0])], [num(v[1])]], x, 162, 21, col, alpha);
  };
  column("{y}", d, px, PAL.blue, 1);
  column("{1}", [1, 1], px + 65, PAL.fg, scene === 0 ? a0 : 1);
  if (scene >= 1) {
    column("ȳ · {1}", [mean, mean], px + 130, PAL.mute, P(1, 0.1, 0.35));
    column("{e}", e, px + 200, PAL.accent, P(1, 0.45, 0.65));
  }
  const x = px - 20;
  if (scene === 1) text("ȳ = (7 + 3) / 2 = 5", x, 300, 20, PAL.fg, "left", "normal", P(1, 0.25, 0.45));
  if (scene === 2) {
    rich(vm("‖{y}‖² = ‖ȳ · {1}‖² + ‖{e}‖²"), x, 300, 22, PAL.fg, "left", P(2, 0.05, 0.2));
    text("58 = 50 + 8", x, 330, 20, PAL.fg, "left", "normal", P(2, 0.15, 0.3));
    rich(vm("‖{y}‖² = 7² + 3²"), x, 370, 18, PAL.blue, "left", P(2, 0.3, 0.4));
    rich(vm("‖ȳ · {1}‖² = n · ȳ² = 2 · 5² = 50"), x, 398, 18, PAL.mute, "left", P(2, 0.4, 0.5));
    rich(vm("‖{e}‖² = n · σ² = 2² + (−2)² = 8"), x, 426, 18, PAL.accent, "left", P(2, 0.5, 0.6));
    rich(["~rozptyl: ", "σ", "~² = ‖", "*e", "~‖² / ", "n", "~ = 4"], x, 470, 20, PAL.accent, "left", P(2, 0.65, 0.8));
    rich(["~směrodatná odchylka: ", "σ", "~ = ‖", "*e", "~‖ / √", "n", "~ = 2"], x, 500, 18, PAL.accent, "left", P(2, 0.75, 0.9));
  }
  if (scene === 3) {
    rich(vm("{1}ᵀ{e} = 1 · 2 + 1 · (−2) = 0"), x, 300, 20, PAL.fg, "left", P(3, 0.7, 0.85));
    rich(["*e", "~ je kolmý k vektoru ", "*1"], x, 332, 19, PAL.accent, "left", P(3, 0.75, 0.9));
  }
  if (scene === 4) {
    text(note, x, 300, 18, PAL.fg);
    text("e₁ + e₂ = 0", x, 336, 20, PAL.accent);
    rich(vm("σ² = ‖{e}‖² / 2 = " + num((e[0] * e[0] + e[1] * e[1]) / 2)), x, 368, 20, PAL.accent, "left");
    text("data: 2 rozměry", x, 420, 19, PAL.mute);
    text("odchylky: 1 rozměr", x, 448, 19, PAL.fg, "left", "600");
  }
}

function spreadSpace(K, scene, t, P) {
  const {text, rich, line, arrow, dot, poly, matrix} = K;
  const cam = {az: lerp(158, 182, seg(t, 0, 1)) * Math.PI / 180, el: 22 * Math.PI / 180, k: 28, ox: 385, oy: 355};
  const pr = (q) => project3(q, cam);
  const O = pr([0, 0, 0]), one = [1, 1, 1];
  [[[8, 0, 0], "1.", -6, 18, "right"], [[0, 8, 0], "2.", 6, 18, "left"], [[0, 0, 8.4], "3. hodnota", 0, -10, "center"]].forEach(([q, name, dx, dy, al]) => {
    const E = pr(q); arrow(O, E, PAL.axis, 1.8); text(name, E[0] + dx, E[1] + dy, 15, PAL.mute, al);
  });
  // rovina kolmá k vektoru jedniček (zobrazená jako kruh)
  const plane = P(5, 0.2, 0.4);
  const inPlane = (r, th) => U.map((u, i) => r * (Math.cos(th) * u + Math.sin(th) * V[i]));
  if (plane > 0) poly(Array.from({length: 72}, (_, i) => pr(inPlane(6.2, i * Math.PI / 36))), PAL.accent, 0.13 * plane, PAL.accent, 0.7 * plane, 1.5);
  const L0 = pr(one.map((v) => -3 * v)), L1 = pr(one.map((v) => 7.2 * v));
  line(L0[0], L0[1], L1[0], L1[1], PAL.axis, 2);
  arrow(O, pr(one), PAL.fg, 4);
  rich(["*1"], pr(one)[0] - 4, pr(one)[1] - 12, 22, PAL.fg, "right", 1);

  // data (2; 4; 9); na konci se vektor odchylek otáčí v rovině
  const r = Math.sqrt(26), th0 = Math.atan2(12 / Math.sqrt(6), -2 / Math.SQRT2);
  const e = inPlane(r, th0 + 2 * Math.PI * seg(t, 0.62, 0.97));
  const mean = [5, 5, 5], y = e.map((v) => 5 + v);
  const M = pr(mean), Y = pr(y);
  const move = P(5, 0.38, 0.58);
  arrow(O, M, PAL.mute, 4); dot(M[0], M[1], PAL.mute, 1, 5);
  rich(vm("ȳ · {1}"), M[0] - 12, M[1] + 4, 18, PAL.mute, "right");
  arrow(O, Y, PAL.blue, 4, P(5, 0, 0.15)); dot(Y[0], Y[1], PAL.blue, P(5, 0.12, 0.18));
  rich(["*y"], Y[0] + 12, Y[1] - 6, 24, PAL.blue, "left", P(5, 0.12, 0.18));
  arrow(M, Y, PAL.accent, 3.5, P(5, 0.1, 0.25), null, move > 0 ? 0.45 : 1);
  if (move > 0) {
    const from = mean.map((v) => v * (1 - move)), A = pr(from), B = pr(from.map((v, i) => v + e[i]));
    arrow(A, B, PAL.accent, 4.5);
    dot(B[0], B[1], PAL.accent, move > 0.95 ? 1 : 0);
    if (move > 0.95) rich(["*e"], B[0] + 12, B[1] - 6, 26, PAL.accent, "left", 1);
  }

  const px = 690;
  const column = (name, v, x, col, alpha) => {
    rich(lab(name), x + 8, 150, 19, col, "left", alpha);
    matrix(v.map((q) => [num(q)]), x, 162, 21, col, alpha);
  };
  column("{y}", y, px, PAL.blue, 1);
  column("ȳ · {1}", mean, px + 85, PAL.mute, 1);
  column("{e}", e, px + 170, PAL.accent, P(5, 0.15, 0.28));
  const x = px - 20;
  text("e₁ + e₂ + e₃ = 0", x, 310, 20, PAL.accent, "left", "normal", P(5, 0.3, 0.45));
  rich(vm("‖{e}‖² = 26, σ² = 26 / 3"), x, 344, 19, PAL.accent, "left", P(5, 0.45, 0.6));
  text("data: 3 rozměry", x, 400, 19, PAL.mute, "left", "normal", P(5, 0.5, 0.65));
  text("odchylky: rovina, 2 rozměry", x, 428, 19, PAL.fg, "left", "600", P(5, 0.55, 0.7));
  text("obecně n − 1", x, 456, 19, PAL.fg, "left", "normal", P(5, 0.85, 0.95));
}

export function spreadDraw(K, scene, t, P) {
  (scene < 5 ? spreadPlane : spreadSpace)(K, scene, t, P);
}

// =====================================================================================
// 2c) tvar: z-skóry tří hodnot leží na kružnici, šikmost závisí jen na úhlu
// =====================================================================================
export const shapeScenes = [
  {title: "Odchylky leží v rovině", cap: "Tři hodnoty 2, 4 a 9. V prostoru pozorování je vektor odchylek e kolmý k 1.", dur: 9},
  {title: "Natáhnout na pevnou délku", cap: "Dělení směrodatnou odchylkou posune e po paprsku na kružnici o poloměru √3.", dur: 9},
  {title: "Jiné jednotky, tentýž bod", cap: "Posun a kladný násobek bodem nepohnou. Otočení znamének ho pošle na protější stranu.", dur: 12},
  {title: "Pohled kolmo na rovinu", cap: "Vidíme kružnici a tři osy pozorování. Z tvaru zbyl jediný údaj: úhel.", dur: 9},
  {title: "Obejdeme kružnici", cap: "Šikmost se s úhlem mění, špičatost je pro tři hodnoty pořád 1,5.", dur: 20}
];

const shapeE = [-3, -1, 4], shapeSd = Math.sqrt(26 / 3), shapeZ = shapeE.map((v) => v / shapeSd);
const fix = (v, d = 2) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace(".", ",").replace("-", "−");

export function shapeDraw(K, scene, t, P) {
  const {text, rich, line, arrow, dot, poly, matrix} = K;
  const zoom = P(1, 0.02, 0.35), turn = P(3, 0.05, 0.65);
  const cam = {
    az: lerp(170, 225, turn) * Math.PI / 180, el: lerp(22, 35.264, turn) * Math.PI / 180,
    k: lerp(28, 100, zoom), ox: lerp(385, 360, zoom), oy: lerp(355, lerp(340, 325, turn), zoom)
  };
  const pr = (q) => project3(q, cam);
  const O = pr([0, 0, 0]), one = [1, 1, 1], R = Math.sqrt(3);
  const inPlane = (r, th) => U.map((u, i) => r * (Math.cos(th) * u + Math.sin(th) * V[i]));
  const th0 = Math.atan2(shapeZ.reduce((a, v, i) => a + v * V[i], 0), shapeZ.reduce((a, v, i) => a + v * U[i], 0));

  // osy pozorování: délka na obrazovce se mění plynule; po otočení je to jejich kolmý obraz v rovině
  const L = lerp(8 * 28, 2.35 * 100, zoom) / cam.k;
  [0, 1, 2].forEach((i) => {
    const q = [0, 0, 0]; q[i] = L;
    const E = pr(q);
    arrow(O, E, PAL.axis, 1.8);
    const u = K.unit(O, E);
    text((i + 1) + ". hodnota", E[0] + u[0] * 14, E[1] + u[1] * 18 + 4, 15, PAL.mute, u[0] < -0.3 ? "right" : u[0] > 0.3 ? "left" : "center");
  });
  // přímka jedniček (při pohledu kolmo na rovinu se zhroutí do bodu)
  if (turn < 0.98) {
    const a = pr(one.map((v) => -L / 3 * v)), b = pr(one.map((v) => lerp(7.2, 1.5, zoom) * v));
    line(a[0], a[1], b[0], b[1], PAL.axis, 2, null, 1 - turn);
  }

  if (scene === 0) {
    poly(Array.from({length: 72}, (_, i) => pr(inPlane(6.2, i * Math.PI / 36))), PAL.blue, 0.1 * P(0, 0.1, 0.3), PAL.blue, 0.5 * P(0, 0.1, 0.3), 1.2);
    const y = [2, 4, 9], mean = [5, 5, 5], M = pr(mean), Y = pr(y), move = P(0, 0.55, 0.85);
    arrow(O, Y, PAL.blue, 4, P(0, 0.05, 0.25)); dot(Y[0], Y[1], PAL.blue, P(0, 0.22, 0.28));
    rich(["*y"], Y[0] + 12, Y[1] - 6, 24, PAL.blue, "left", P(0, 0.22, 0.3));
    arrow(O, M, PAL.mute, 4, P(0, 0.3, 0.45)); text("ȳ · 1", M[0] - 12, M[1] + 4, 18, PAL.mute, "right", "normal", P(0, 0.4, 0.5));
    const from = mean.map((v) => v * (1 - move)), A = pr(from), B = pr(from.map((v, i) => v + shapeE[i]));
    arrow(A, B, PAL.accent, 4.5, P(0, 0.4, 0.55));
    if (move > 0.95) { dot(B[0], B[1], PAL.accent); rich(["*e"], B[0] + 12, B[1] - 6, 26, PAL.accent, "left", 1); }
  }

  // kružnice o poloměru √3 a bod z
  let z = shapeZ, label = "z";
  if (scene >= 1) {
    const circle = scene === 1 ? P(1, 0.3, 0.55) : 1;
    poly(Array.from({length: 96}, (_, i) => pr(inPlane(R, i * Math.PI / 48))), PAL.blue, 0.12 * circle, PAL.blue, circle, 2.2);
  }
  if (scene === 1) {
    const shrink = P(1, 0.55, 0.85), zvetseny = lerp(Math.sqrt(26) * 28, 2.6 * 100, zoom) / cam.k, len = lerp(zvetseny, R, shrink);
    const tip = shapeE.map((v) => v / Math.sqrt(26) * len), T = pr(tip);
    if (zoom > 0.9) {
      const far = pr(shapeE.map((v) => v / Math.sqrt(26) * 2.6));
      line(O[0], O[1], far[0], far[1], PAL.mute, 1.5, [5, 5]);
    }
    arrow(O, T, PAL.accent, 4.5); dot(T[0], T[1], PAL.accent); rich([shrink > 0.9 ? "*z" : "*e"], T[0] + 12, T[1] - 6, 26, PAL.accent, "left", 1);
  }
  if (scene === 2) {
    // nejdřív 2y + 10 (nic se nepohne), potom −y (skok na protější stranu)
    const flip = P(2, 0.55, 0.8);
    z = inPlane(R, th0 + Math.PI * flip);
    if (flip > 0) { const G = pr(shapeZ); dot(G[0], G[1], PAL.mute, 0.7); }
    label = flip > 0.9 ? "z pro −y" : "z";
  }
  if (scene === 4) z = inPlane(R, th0 + 2 * Math.PI * seg(t, 0.05, 0.95));
  if (scene >= 2) {
    const T = pr(z);
    arrow(O, T, PAL.accent, 4.5); dot(T[0], T[1], PAL.accent, 1, 8);
    const u = K.unit(O, T);
    text(label, T[0] + u[0] * 24, T[1] + u[1] * 24 + 6, 20, PAL.accent, u[0] < -0.3 ? "right" : u[0] > 0.3 ? "left" : "center");
  }

  const px = 690, x = px - 20;
  const column = (name, v, cx, col, alpha, d) => {
    rich(lab(name), cx + 8, 148, 19, col, "left", alpha);
    matrix(v.map((q) => [fix(q, d)]), cx, 160, 20, col, alpha);
  };
  if (scene === 0) {
    column("{y}", [2, 4, 9], px, PAL.blue, 1, 0);
    column("ȳ · {1}", [5, 5, 5], px + 70, PAL.mute, P(0, 0.35, 0.5), 0);
    column("{e}", shapeE, px + 150, PAL.accent, P(0, 0.55, 0.7), 0);
    text("e₁ + e₂ + e₃ = 0", x, 310, 20, PAL.accent, "left", "normal", P(0, 0.75, 0.9));
  }
  if (scene === 1) {
    column("{e}", shapeE, px, PAL.mute, 1, 0);
    column("{z} = {e} / σ", shapeZ, px + 110, PAL.accent, P(1, 0.6, 0.8), 2);
    rich(vm("σ = ‖{e}‖ / √3 = " + fix(shapeSd)), x, 310, 19, PAL.fg, "left", P(1, 0.45, 0.6));
    rich(vm("‖{z}‖² = 3"), x, 346, 22, PAL.accent, "left", P(1, 0.75, 0.9));
    rich(["~stejná délka jako vektor ", "*1", "~: ‖", "*1", "~‖² = 3"], x, 376, 16, PAL.mute, "left", P(1, 0.8, 0.95));
  }
  if (scene === 2) {
    const stage = t < 0.22 ? 0 : t < 0.55 ? 1 : 2;
    const y = [[2, 4, 9], [14, 18, 28], [-2, -4, -9]][stage];
    column(["{y}", "2 · {y} + 10", "− {y}"][stage], y, px, PAL.blue, 1, 0);
    column("{z}", z, px + 120, PAL.accent, 1, 2);
    text(["původní tři hodnoty", "jiné jednotky: bod stojí", "otočená znaménka: protější bod"][stage], x, 316, 19, PAL.fg);
  }
  if (scene >= 3) {
    const g = z.reduce((a, v) => a + v ** 3, 0) / 3, b = z.reduce((a, v) => a + v ** 4, 0) / 3;
    column("{z}", z, px, PAL.accent, 1, 2);
    // tři složky jako body na ose
    const X = (v) => 800 + v * 80, Y = 300;
    line(X(-1.6), Y, X(1.6), Y, PAL.axis, 2);
    [-1, 0, 1].forEach((v) => { line(X(v), Y - 4, X(v), Y + 4, PAL.axis, 1.5); text(fix(v, 0), X(v), Y + 22, 14, PAL.mute, "center"); });
    z.forEach((v, i) => { dot(X(v), Y - 12, PAL.accent, 1, 7); text(String(i + 1), X(v), Y - 28 - (i === 1 ? 14 : 0), 13, PAL.mute, "center"); });
    if (scene === 3) {
      text("tři čísla se dvěma podmínkami:", x, 380, 18, PAL.fg, "left", "normal", P(3, 0.6, 0.75));
      text("součet 0 a délka √3", x, 406, 18, PAL.fg, "left", "normal", P(3, 0.65, 0.8));
      text("zbývá jediný volný údaj, úhel", x, 440, 19, PAL.accent, "left", "600", P(3, 0.75, 0.9));
    } else {
      text("šikmost g₁ = " + fix(g), x, 380, 22, PAL.accent, "left", "600");
      text("špičatost b₂ = " + fix(b), x, 414, 20, PAL.fg);
      text(Math.abs(g) < 0.04 ? "souměrná trojice" : Math.abs(g) > 0.68 ? (g > 0 ? "jedna hodnota daleko vpravo" : "jedna hodnota daleko vlevo") : "", x, 456, 18, PAL.mute);
    }
  }
}

// =====================================================================================
// 3) vektor četností v prostoru a rovina relativních četností (pravoúhlá axonometrie)
// =====================================================================================
export const simplexScenes = [
  {title: "Tři četnosti, jeden vektor", cap: "Šest odpovědí: 2krát ano, 3krát nevím, 1krát ne. V prostoru je to jediný bod.", dur: 7},
  {title: "Větší soubor, stejné poměry", cap: "Dvojnásobný soubor se stejnými poměry leží na tomtéž paprsku z počátku, jen dál.", dur: 6},
  {title: "Po paprsku do roviny", cap: "Dělení počtem odpovědí posune bod po paprsku do roviny, kde je součet složek jedna.", dur: 11},
  {title: "V rovině jen dva volné směry", cap: "Bod se pohybuje po rovině. Dvě složky zvolíte, třetí je tím určena.", dur: 12},
  {title: "Pohled kolmo na rovinu", cap: "Natočíme se proti rovině a vidíme rovnostranný trojúhelník všech tabulek relativních četností.", dur: 9}
];

// souřadnice v prostoru jsou [ano, ne, nevím], nevím je svislá osa
const lerp = (a, b, t) => a + (b - a) * t;
const nVec = [2, 1, 3], pVec = nVec.map((v) => v / 6);
const U = [1 / Math.SQRT2, -1 / Math.SQRT2, 0], V = [-1 / Math.sqrt(6), -1 / Math.sqrt(6), 2 / Math.sqrt(6)];

export function simplexDraw(K, scene, t, P) {
  const {text, rich, line, arrow, dot, poly, matrix} = K;
  const zoom = P(2, 0.6, 0.95), turn = P(4, 0.05, 0.65);
  const cam = {
    az: lerp(205, 225, turn) * Math.PI / 180, el: lerp(18, 35.264, turn) * Math.PI / 180,
    k: lerp(52, 245, zoom) - 15 * turn, ox: 420, oy: lerp(425, 395, turn)
  };
  const pr = (q) => project3(q, cam);
  const seg3 = (a, b, col, w, dash, alpha) => { const A = pr(a), B = pr(b); line(A[0], A[1], B[0], B[1], col, w, dash, alpha); };
  const O = pr([0, 0, 0]);

  // osy
  const L = lerp(6.2 * 52, 1.22 * 245, zoom) / lerp(52, 245, zoom);   // délka na obrazovce se mění plynule
  [[[L, 0, 0], "ano", -10, 16, "right"], [[0, L, 0], "ne", 10, 14, "left"], [[0, 0, L], "nevím", 0, -10, "center"]].forEach(([e, name, dx, dy, al]) => {
    arrow(O, pr(e), PAL.axis, 2);
    const E = pr(e); text(name, E[0] + dx, E[1] + dy, 18, PAL.mute, al);
  });

  // rovina součtu jedna
  const plane = P(2, 0.02, 0.2);
  if (plane > 0) {
    const corners = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(pr);
    poly(corners, C.primaryLight, 0.28 * plane, PAL.blue, plane, 2);
    if (zoom > 0.5) corners.forEach((c, i) => dot(c[0], c[1], PAL.axis, 2 * zoom - 1, 4));
  }

  // paprsek z počátku
  const ray = P(1, 0.05, 0.4);
  if (ray > 0 && scene < 4) {
    const end = lerp(12 * 52, 1.7 * 245, zoom) / lerp(52, 245, zoom) / 6;
    seg3([0, 0, 0], nVec.map((v) => v * end * ray), PAL.fg, 1.5, [6, 5], scene === 3 ? 0.35 : 0.8);
  }

  // vektor četností a jeho dvojnásobek
  const gone = Math.max(0, 1 - 4 * zoom);   // vektory četností zmizí hned na začátku přiblížení
  if (gone > 0) {
    const a = P(0, 0.2, 0.55);
    const box = [[0, 0, 0], [2, 0, 0], [2, 1, 0], nVec];
    if (scene === 0) {
      for (let i = 0; i < 3; i++) seg3(box[i], box[i + 1], PAL.mute, 1.5, [4, 4], a);
      [["2", [1.2, 0, 0]], ["1", [2, 0.7, 0]], ["3", [2, 1, 1.6]]].forEach(([s, q]) => { const Q = pr(q); text(s, Q[0] - 6, Q[1] - 6, 18, PAL.fg, "right", "normal", a); });
    }
    const N = pr(nVec);
    arrow(O, N, PAL.blue, 4.5, P(0, 0.45, 0.8), null, gone);
    dot(N[0], N[1], PAL.blue, P(0, 0.75, 0.9) * gone);
    rich(["*n"], N[0] - 12, N[1] - 10, 24, PAL.blue, "right", P(0, 0.75, 0.9) * gone);
    const two = P(1, 0.35, 0.7);
    if (two > 0) {
      const D = pr(nVec.map((v) => v * 2));
      dot(D[0], D[1], PAL.blue, two * gone);
      rich(["~2", "*n"], D[0] - 12, D[1] - 10, 24, PAL.blue, "right", two * gone);
    }
  }

  // pohyb bodu: po paprsku do roviny, potom po rovině
  let q = pVec;
  if (scene === 2) { const m = P(2, 0.22, 0.55); q = nVec.map((v) => lerp(2 * v, v / 6, m)); }
  if (scene === 3) {
    const th = 2 * Math.PI * seg(t, 0.3, 0.95), r = 0.16;
    q = pVec.map((v, i) => v + r * ((Math.cos(th) - 1) * U[i] + Math.sin(th) * V[i]));
    const a = P(3, 0.02, 0.25), A = pr([1, 0, 0]), toDk = pr([0, 0, 1]), toNe = pr([0, 1, 0]);
    arrow(A, toDk, PAL.fg, 2.5, a, null, 0.8);
    arrow(A, toNe, PAL.fg, 2.5, a, null, 0.8);
    text("směr k nevím", (A[0] + toDk[0]) / 2 - 14, (A[1] + toDk[1]) / 2, 17, PAL.fg, "right", "normal", a);
    text("směr k ne", (A[0] + toNe[0]) / 2, (A[1] + toNe[1]) / 2 + 28, 17, PAL.fg, "center", "normal", a);
  }
  if (scene >= 2) {
    const Q = pr(q), inPlane = scene > 2 || t > 0.55;
    if (inPlane) arrow(O, Q, PAL.accent, 4);
    dot(Q[0], Q[1], PAL.accent, P(2, 0.18, 0.25), 8);
    if (inPlane) rich(["*p"], Q[0] + 14, Q[1] - 8, 26, PAL.accent, "left", 1);
  }
  const E = pr([0, 0, 0]);
  dot(E[0], E[1], PAL.axis, 1, 3.5);

  // vypsané vektory v pořadí ano, nevím, ne
  const px = 690;
  const column = (name, c, x, col, alpha, d) => {
    rich(lab(name), x + 8, 158, 19, col, "left", alpha);
    matrix([[c[0]], [c[2]], [c[1]]], x, 172, 21, col, alpha, d);
  };
  ["ano", "nevím", "ne"].forEach((s, i) => text(s, px - 14, 172 + (i + 1) * 29.4 - 4, 16, PAL.mute, "right", "normal", P(0, 0.1, 0.3)));
  if (scene < 2) {
    column("{n}", nVec, px, PAL.blue, P(0, 0.1, 0.3), 0);
    column("2 {n}", nVec.map((v) => 2 * v), px + 90, PAL.blue, P(1, 0.4, 0.7), 0);
    text("součet 6", px + 4, 292, 17, PAL.blue, "left", "normal", P(0, 0.6, 0.85));
    text("součet 12", px + 94, 292, 17, PAL.blue, "left", "normal", P(1, 0.6, 0.85));
  } else {
    const inPlane = scene > 2 || t > 0.55;
    column("{n}", nVec, px, PAL.blue, scene === 2 ? 1 : 0.35, 0);
    column("{p}", inPlane ? q : pVec, px + 90, PAL.accent, scene === 2 ? P(2, 0.5, 0.65) : 1, 2);
    if (scene === 2) text("p = n / 6", px - 20, 330, 21, PAL.fg, "left", "normal", P(2, 0.55, 0.75));
    text("součet složek p je 1", px - 20, 362, 19, PAL.accent, "left", "normal", P(2, 0.6, 0.8));
  }
  if (scene === 3) text("tři čísla, dva volné rozměry", px - 20, 400, 19, PAL.fg, "left", "normal", P(3, 0.4, 0.6));
  if (scene === 4) {
    text("rovina neprochází počátkem", px - 20, 400, 19, PAL.fg, "left", "normal", P(4, 0.5, 0.7));
    text("rozměry prostoru: 3", px - 20, 440, 19, PAL.mute, "left", "normal", P(4, 0.65, 0.85));
    text("rozměry roviny: 2", px - 20, 468, 19, PAL.fg, "left", "600", P(4, 0.75, 0.95));
  }
}

// =====================================================================================
// 4) tři zásilky, dva dopravci: kolmý průmět do roviny (a, a, b)
// =====================================================================================
export const skupinyScenes = [
  {title: "Tři zásilky, jeden bod", cap: "Doby doručení 2, 8 a 20 dní. V prostoru pozorování má každá svou osu.", dur: 6},
  {title: "Dva dopravci určují rovinu", cap: "První dvě zásilky vezl dopravce A, třetí dopravce B. Vektory (a, a, b) tvoří rovinu.", dur: 8},
  {title: "Průměry dopravců: kolmý průmět", cap: "Nejbližší bod roviny dává každé zásilce průměr jejího dopravce. Spojnice s daty je na rovinu kolmá.", dur: 9},
  {title: "Společný průměr: Pythagorova věta", cap: "Společný průměr leží v téže rovině. Odchylky od něj se rozpadají na dvě kolmé části.", dur: 10}
];

const xT = [2, 8, 20], mT = [5, 5, 20], sT = [10, 10, 10];

export function skupinyDraw(K, scene, t, P) {
  const {ctx, text, rich, line, arrow, dot, poly, matrix} = K;
  const zoom = P(2, 0, 0.4);
  const k = lerp(12.5, 21, zoom), az = 20 * Math.PI / 180, el = 22 * Math.PI / 180;
  const base = {az, el, k: 1, ox: 0, oy: 0}, f = project3(mT, base);
  const fx = lerp(330 + f[0] * 12.5, 320, zoom), fy = lerp(470 + f[1] * 12.5, 280, zoom);   // poloha paty kolmice na plátně
  const cam = {az, el, k, ox: fx - f[0] * k, oy: fy - f[1] * k};
  const pr = (q) => project3(q, cam);
  const seg3 = (a, b, col, w, dash, alpha) => { const A = pr(a), B = pr(b); line(A[0], A[1], B[0], B[1], col, w, dash, alpha); };
  const O = pr([0, 0, 0]);

  ctx.save(); ctx.beginPath(); ctx.rect(0, 105, 645, 435); ctx.clip();   // přiblížený obrázek nesmí do titulku
  [[[14, 0, 0], "1. zásilka", 8, 18, "left"], [[0, 14, 0], "2. zásilka", -8, -6, "right"], [[0, 0, 26], "3. zásilka", -10, 14, "right"]].forEach(([e, name, dx, dy, al]) => {
    arrow(O, pr(e), PAL.axis, 2);
    const E = pr(e); text(name, E[0] + dx, E[1] + dy, 16, PAL.mute, al);
  });
  const plane = P(1, 0.1, 0.5);
  if (plane > 0) {
    poly([[0, 0, 0], [13, 13, 0], [13, 13, 24], [0, 0, 24]].map(pr), C.primaryLight, 0.25 * plane, PAL.blue, plane, 1.5);
    const L = pr([13, 13, 24]);
    text("rovina (a, a, b)", L[0] + 8, L[1] + 16, 16, PAL.blue, "left", "normal", plane * (1 - zoom));
  }
  const X = pr(xT), M = pr(mT), S = pr(sT);
  arrow(O, X, PAL.blue, 3.5, P(0, 0.2, 0.6));
  dot(X[0], X[1], PAL.blue, P(0, 0.55, 0.75), 7);
  rich(["*x"], X[0] - 14, X[1] + 4, 26, PAL.blue, "right", P(0, 0.55, 0.75));
  if (scene >= 2) {
    const a = P(2, 0.45, 0.65);
    seg3(xT, mT, PAL.fg, 2.5, [7, 5], a);
    // značka pravého úhlu spočítaná v prostoru
    const u = [-1 / Math.SQRT2, 1 / Math.SQRT2, 0], v = [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)], r = 0.9;
    const at = (a1, b1) => mT.map((c, i) => c + r * (a1 * u[i] + b1 * v[i]));
    seg3(at(1, 0), at(1, 1), PAL.fg, 1.5, null, a);
    seg3(at(1, 1), at(0, 1), PAL.fg, 1.5, null, a);
    dot(M[0], M[1], PAL.accent, a, 8);
    text("průměry dopravců", M[0] + 12, M[1] - 8, 18, PAL.accent, "left", "normal", a);
  }
  if (scene === 3) {
    const a = P(3, 0.1, 0.35);
    seg3(mT, sT, PAL.fg, 2.5, null, a);
    seg3(xT, sT, PAL.fg, 2.5, [3, 4], P(3, 0.35, 0.6));
    dot(S[0], S[1], PAL.axis, a, 8);
    text("společný průměr", S[0] + 12, S[1] + 6, 18, PAL.fg, "left", "normal", a);
  }
  ctx.restore();

  const column = (name, c, x, col, alpha, d) => { rich(lab(name), x + 4, 150, 17, col, "left", alpha); matrix(c.map((v) => [v]), x, 164, 20, col, alpha, d); };
  column("{x}", xT, 668, PAL.blue, P(0, 0.1, 0.3), 0);
  column("dopravci", mT, 752, PAL.accent, P(2, 0.5, 0.7), 0);
  column("společný", sT, 852, PAL.fg, P(3, 0.15, 0.35), 0);
  if (scene === 1) {
    text("tři čísla pro tři zásilky", 668, 300, 18, PAL.blue, "left", "normal", P(1, 0.4, 0.6));
    text("v rovině jen dvě: a, b", 668, 330, 18, PAL.fg, "left", "normal", P(1, 0.55, 0.75));
  }
  if (scene >= 2) text("uvnitř: 9 + 9 + 0 = 18", 668, 310, 18, PAL.accent, "left", "normal", P(2, 0.65, 0.85));
  if (scene === 3) {
    text("mezi: 25 + 25 + 100 = 150", 668, 344, 18, PAL.fg, "left", "normal", P(3, 0.45, 0.65));
    text("celkem: 64 + 4 + 100 = 168", 668, 378, 18, PAL.fg, "left", "normal", P(3, 0.6, 0.8));
    text("168 = 18 + 150", 668, 424, 23, PAL.fg, "left", "600", P(3, 0.75, 0.95));
  }
}

// =====================================================================================
// 5) zástupce třídy: nekolmý průmět na přímku jedniček
// obrázek leží v rovině určené vektorem jedniček (vodorovně) a daty y, takže pravé úhly jsou skutečné
// =====================================================================================
export const zastupceScenes = [
  {title: "Vektor jedniček", cap: "Prostor pozorování tří studentů. Vektor 1 = (1, 1, 1): na jeho přímce leží stejná čísla.", dur: 6},
  {title: "Třída je úsek na přímce", cap: "Třída 10–20 minut: od vektoru 10 · 1 po vektor 20 · 1.", dur: 8},
  {title: "Význačný bod třídy", cap: "Zástupcem třídy je její střed, vektor 15 · 1. Je určen předem, ještě bez jakýchkoli dat.", dur: 6},
  {title: "Data", cap: "Doby tří studentů y = (11, 13, 17). Všechny patří do třídy, ale na přímce jedniček neleží.", dur: 7},
  {title: "Průmět na zástupce není kolmý", cap: "Data přeneseme na 15 · 1 šikmo. Kolmo by dopadla do průměru, protože ten je k nim nejblíž.", dur: 11},
  {title: "Ze tří čísel jedno", cap: "Z celého vektoru zůstane jediné číslo 15. A stejně skončí jakákoli jiná trojice z této třídy.", dur: 13}
];

const ROOT3 = Math.sqrt(3);
const plane = (y) => { const m = (y[0] + y[1] + y[2]) / 3; return [m * ROOT3, Math.hypot(y[0] - m, y[1] - m, y[2] - m)]; };

export function zastupceDraw(K, scene, t, P) {
  const {ctx, text, rich, line, arrow, dot, arc, matrix} = K;
  // měřítko a posun: nejprve velké jedničky, potom celá přímka, nakonec přiblížení ke třídě
  const out = P(1, 0, 0.45), near = P(4, 0, 0.3);
  const k = lerp(lerp(95, 15.5, out), 29, near);
  const x0 = lerp(lerp(110, 70, out), 70 - 15.5 * 29, near), base = 385;
  const at = (along, up = 0) => [x0 + along * k, base - up * k];
  const O = at(0);

  // data se v poslední scéně mění uvnitř třídy
  let y = [11, 13, 17];
  if (scene === 5) {
    const sada = [[11, 13, 17], [19, 12, 16], [12, 11, 14], [18, 19, 13]];
    const u = 3 * seg(t, 0.45, 0.95), i = Math.min(2, Math.floor(u)), v = u - i;
    y = sada[i].map((a, j) => lerp(a, sada[i + 1][j], v));
  }
  const Y = at(...plane(y)), Z = at(15 * ROOT3), M = at((y[0] + y[1] + y[2]) / ROOT3);

  ctx.save(); ctx.beginPath(); ctx.rect(0, 105, 648, 435); ctx.clip();
  line(at(-3)[0], base, 648, base, PAL.axis, 2);
  dot(O[0], O[1], PAL.axis, 1, 4);
  // vektor jedniček
  const one = at(ROOT3);
  arrow(O, one, PAL.fg, 4, scene === 0 ? P(0, 0.2, 0.6) : 1);
  rich(["*1", "~ = (1, 1, 1)"], O[0], base + 34, 20, PAL.fg, "left", (scene === 0 ? P(0, 0.5, 0.7) : 1) * (1 - out));
  if (out > 0.6) text("počátek", O[0], base + 22, 14, PAL.mute, "center", "normal", 1 - near);
  // třída jako úsek
  if (scene >= 1) {
    const a = P(1, 0.5, 0.75), A = at(10 * ROOT3), B = at(20 * ROOT3);
    line(A[0], base, lerp(A[0], B[0], a), base, PAL.blue, 9, null, 0.75);
    [[A, "10 · 1"], [B, "20 · 1"]].forEach(([p, s]) => { line(p[0], base - 12, p[0], base + 12, PAL.blue, 3, null, a); text(s, p[0], base + 34, 18, PAL.blue, "center", "normal", a); });
    text("třída 10–20", (A[0] + B[0]) / 2, base + 62, 17, PAL.blue, "center", "normal", a);
  }
  if (scene >= 2) {
    const a = scene === 2 ? P(2, 0.15, 0.45) : 1, col = scene >= 4 ? PAL.accent : PAL.fg;
    line(Z[0], base - 12, Z[0], base + 12, col, 3, null, a);
    rich(vm("15 · {1}"), Z[0], base + 34, 19, col, "center", a);
  }
  // data
  if (scene >= 3) {
    const a = scene === 3 ? P(3, 0.15, 0.55) : 1;
    arrow(O, Y, PAL.accent, 4, a);
    dot(Y[0], Y[1], PAL.accent, scene === 3 ? P(3, 0.5, 0.65) : 1, 8);
    rich(["*y"], Y[0] - 14, Y[1] - 12, 28, PAL.accent, "right", scene === 3 ? P(3, 0.5, 0.65) : 1);
  }
  if (scene >= 4) {
    const move = scene === 4 ? P(4, 0.35, 0.6) : 1, mean = scene === 4 ? P(4, 0.68, 0.85) : 1;
    line(Y[0], Y[1], lerp(Y[0], Z[0], move), lerp(Y[1], Z[1], move), PAL.accent, 3, [8, 5]);
    dot(lerp(Y[0], Z[0], move), lerp(Y[1], Z[1], move), PAL.accent, move > 0 ? 1 : 0, 9);
    // kolmice k průměru
    line(Y[0], Y[1], M[0], M[1], PAL.fg, 2, [3, 4], mean);
    dot(M[0], M[1], PAL.axis, mean, 6);
    line(M[0], base - 14, M[0] + 14, base - 14, PAL.fg, 1.6, null, mean);
    line(M[0] + 14, base - 14, M[0] + 14, base, PAL.fg, 1.6, null, mean);
    text("průměr", M[0] > Z[0] ? M[0] + 20 : M[0] - 8, base - 12, 16, PAL.fg, M[0] > Z[0] ? "left" : "right", "normal", mean);
    const angle = Math.atan2(Y[1] - Z[1], Y[0] - Z[0]);
    arc(Z[0], Z[1], 30, 0, angle, PAL.accent, 2, scene === 4 ? P(4, 0.6, 0.75) : 1);
    text("není 90°", Z[0] + 34, Z[1] - 22, 16, PAL.accent, "left", "normal", scene === 4 ? P(4, 0.6, 0.75) : 1);
  }
  ctx.restore();

  // pravý panel
  const px = 680;
  if (scene === 0) { rich(["*1"], px + 8, 160, 20, PAL.fg, "left", P(0, 0.3, 0.5)); matrix([[1], [1], [1]], px, 174, 21, PAL.fg, P(0, 0.3, 0.5), 0); }
  if (scene === 1) { text("na přímce: tři stejné doby", px, 180, 18, PAL.fg, "left", "normal", P(1, 0.55, 0.75)); text("(10, 10, 10) až (20, 20, 20)", px, 210, 18, PAL.blue, "left", "normal", P(1, 0.65, 0.85)); }
  if (scene === 2) { text("zástupce: (15, 15, 15)", px, 180, 19, PAL.fg, "left", "normal", P(2, 0.3, 0.55)); text("stačí si pamatovat číslo 15", px, 212, 17, PAL.mute, "left", "normal", P(2, 0.55, 0.8)); }
  if (scene === 3 || scene === 4) {
    const a = scene === 3 ? P(3, 0.4, 0.6) : 1;
    rich(["*y"], px + 8, 150, 20, PAL.accent, "left", a); matrix([[11], [13], [17]], px, 164, 21, PAL.accent, a, 0);
  }
  if (scene === 4) {
    const a = P(4, 0.4, 0.6);
    text("→", px + 70, 214, 28, PAL.accent, "left", "normal", a);
    rich(vm("15 · {1}"), px + 116, 150, 20, PAL.accent, "left", a); matrix([[15], [15], [15]], px + 112, 164, 21, PAL.accent, a, 0);
    text("kolmo, k průměru: 18,67", px, 318, 18, PAL.fg, "left", "normal", P(4, 0.75, 0.85));
    text("šikmo, ke středu: 24", px, 350, 18, PAL.accent, "left", "normal", P(4, 0.8, 0.9));
    text("24 = 18,67 + 5,33", px, 392, 22, PAL.fg, "left", "600", P(4, 0.85, 0.97));
    text("(druhé mocniny vzdáleností)", px, 420, 15, PAL.mute, "left", "normal", P(4, 0.85, 0.97));
  }
  if (scene === 5) {
    // redukce rozměru: tři buňky se slévají do jedné
    const flow = P(5, 0.1, 0.38);
    const cell = (x, yy, w, h, s, alpha, size) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = PAL.accent; ctx.lineWidth = 2; ctx.strokeRect(x, yy, w, h); ctx.restore();
      text(s, x + w / 2, yy + h / 2 + size * 0.36, size, PAL.accent, "center", "600", alpha);
    };
    text("y: tři čísla", px, 150, 18, PAL.accent);
    y.forEach((v, i) => {
      const yy = 168 + i * 52;
      cell(px, yy, 62, 42, String(Math.round(v)), 1, 22);
      line(px + 62, yy + 21, lerp(px + 62, px + 150, flow), lerp(yy + 21, 241, flow), PAL.accent, 2);
    });
    cell(px + 150, 206, 84, 70, "15", P(5, 0.3, 0.45), 34);
    text("jedno číslo", px + 150, 300, 18, PAL.accent, "left", "normal", P(5, 0.3, 0.45));
    text("3 rozměry → 1 rozměr", px, 372, 23, PAL.fg, "left", "600", P(5, 0.35, 0.5));
    text("která trojice to byla, už nevíme", px, 406, 17, PAL.mute, "left", "normal", P(5, 0.55, 0.7));
  }
}

// =====================================================================================
// 2e) stejný průmět a stejná délka odchylek, jiný tvar: dvě trojice, odchylky na kružnici
// =====================================================================================
export const stejneScenes = [
  {title: "První soubor a jeho průmět", cap: "Tři studenti mají (2; 4; 9) bodů. Průmět na vektor 1 je ȳ · 1 = (5; 5; 5), vektor odchylek je e.", dur: 9},
  {title: "Druhý soubor, tentýž průmět", cap: "Soubor (1; 8; 6) se promítá na stejný bod: průměr je opět 5.", dur: 9},
  {title: "Odchylky stejně dlouhé", cap: "Konce obou vektorů e leží na kružnici kolem průmětu: ‖e‖² = 26, rozptyl 26 / 3 u obou.", dur: 10},
  {title: "Otáčení po kružnici", cap: "Při otáčení se průměr ani rozptyl nemění. Mění se jen směr e, a s ním tvar souboru.", dur: 16},
  {title: "Stejné shrnutí, jiný tvar", cap: "Průměr a rozptyl popisují polohu a délku. Tvar je směr odchylek, a ten v nich není.", dur: 12}
];

// natočení odchylek v rovině kolmé k jedničkám: soubor (2; 4; 9) a soubor (1; 8; 6)
const THA = Math.atan2(12 / Math.sqrt(6), -2 / Math.SQRT2), THB = Math.atan2(3 / Math.sqrt(6), -7 / Math.SQRT2);
const DTH = ((THB - THA + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

export function stejneDraw(K, scene, t, P) {
  const {text, rich, line, arrow, dot, poly, matrix} = K;
  const cam = {az: (158 + 3 * (scene + t)) * Math.PI / 180, el: 22 * Math.PI / 180, k: 28, ox: 385, oy: 355};
  const pr = (q) => project3(q, cam);
  const O = pr([0, 0, 0]), one = [1, 1, 1], mean = [5, 5, 5], r = Math.sqrt(26), Mp = pr(mean);
  [[[8, 0, 0], "1. student", -6, 18, "right"], [[0, 8, 0], "2.", 6, 18, "left"], [[0, 0, 8.4], "3. student", 0, -10, "center"]].forEach(([q, name, dx, dy, al]) => {
    const E = pr(q); arrow(O, E, PAL.axis, 1.8); text(name, E[0] + dx, E[1] + dy, 15, PAL.mute, al);
  });
  const inP = (th) => U.map((u, i) => r * (Math.cos(th) * u + Math.sin(th) * V[i]));
  const tip = (th) => inP(th).map((e, i) => mean[i] + e);

  const L0 = pr(one.map((v) => -3 * v)), L1 = pr(one.map((v) => 7.2 * v));
  line(L0[0], L0[1], L1[0], L1[1], PAL.axis, 2);
  arrow(O, pr(one), PAL.fg, 4);
  rich(["*1"], pr(one)[0] - 4, pr(one)[1] - 12, 22, PAL.fg, "right", 1);

  // kružnice odchylek kolem průmětu
  const circ = P(2, 0.1, 0.4);
  if (circ > 0) poly(Array.from({length: 72}, (_, i) => pr(tip(i * Math.PI / 36))), PAL.accent, 0.1 * circ, PAL.accent, 0.6 * circ, 1.5);

  // průmět
  const am = P(0, 0.35, 0.55);
  arrow(O, Mp, PAL.mute, 4, am); dot(Mp[0], Mp[1], PAL.mute, am, 5);
  text("ȳ · 1", Mp[0] - 12, Mp[1] + 4, 18, PAL.mute, "right", "normal", am);

  // data a odchylky: pevné soubory A a B
  const dim = scene === 3 ? 0.4 : 1;
  const soubor = (th, col, name, ay, ae) => {
    const Y = pr(tip(th));
    arrow(O, Y, col, 4, ay, null, dim); dot(Y[0], Y[1], col, ay * dim, 5.5);
    rich(name, Y[0] + 12, Y[1] - 6, 24, col, "left", ay * dim);
    arrow(Mp, Y, PAL.accent, 3.5, ae, null, dim);
  };
  soubor(THA, PAL.blue, ["y", "_A"], P(0, 0.05, 0.3), P(0, 0.6, 0.85));
  soubor(THB, PAL.fg, ["y", "_B"], P(1, 0.05, 0.3), P(1, 0.35, 0.6));

  // otáčející se odchylka
  const walk = scene === 3 ? (t < 0.5 ? seg(t, 0.05, 0.45) : 1 - seg(t, 0.55, 0.95)) : 0, thW = THA + walk * DTH;
  if (scene === 3) {
    const Yw = pr(tip(thW));
    arrow(O, Yw, PAL.blue, 3.5);
    arrow(Mp, Yw, PAL.accent, 4.5);
    dot(Yw[0], Yw[1], PAL.accent, 1, 6);
    rich(["y"], Yw[0] + 12, Yw[1] - 6, 24, PAL.blue, "left", 1);
  }

  // tabulka vektorů vpravo
  const px = 690, x = px - 20;
  const column = (name, v, i, col, alpha) => {
    const cx = px + i * 85;
    rich(name, cx + 8, 150, 22, col, "left", alpha);
    matrix(v.map((q) => [num(q)]), cx, 162, 21, col, alpha);
  };
  const vA = tip(THA), vB = tip(THB);
  if (scene < 3) {
    column(["*y", "_A"], vA, 0, PAL.blue, 1);
    column(["*y", "_B"], vB, 1, PAL.fg, P(1, 0.1, 0.35));
    column(["ȳ", "~ · ", "*1"], mean, 2, PAL.mute, P(0, 0.4, 0.6));
  }
  if (scene === 3) {
    column(["*y", "_A"], vA, 0, PAL.blue, 0.5);
    column(["*y"], tip(thW), 1, PAL.accent, 1);
    column(["*y", "_B"], vB, 2, PAL.fg, 0.5);
  }
  if (scene === 0) text("ȳ = (2 + 4 + 9) / 3 = 5", x, 300, 20, PAL.fg, "left", "normal", P(0, 0.4, 0.6));
  if (scene === 1) {
    text("ȳ = (1 + 8 + 6) / 3 = 5", x, 300, 20, PAL.fg, "left", "normal", P(1, 0.1, 0.3));
    text("tentýž průmět ȳ · 1", x, 332, 19, PAL.mute, "left", "normal", P(1, 0.3, 0.5));
  }
  if (scene === 2) {
    rich(["~A: ‖", "*e", "~‖² = 3² + 1² + 4² = 26"], x, 300, 19, PAL.accent, "left", P(2, 0.3, 0.5));
    rich(["~B: ‖", "*e", "~‖² = 4² + 3² + 1² = 26"], x, 330, 19, PAL.accent, "left", P(2, 0.45, 0.65));
    text("rozptyl 26 / 3 u obou", x, 372, 20, PAL.accent, "left", "600", P(2, 0.6, 0.8));
  }
  if (scene === 3) {
    rich(["~průměr 5 a ‖", "*e", "~‖² = 26 stále"], x, 300, 19, PAL.fg, "left");
    text("mění se jen směr e", x, 332, 20, PAL.accent, "left", "600");
  }
  if (scene === 4) {
    const a = P(4, 0.05, 0.3), X = (v) => 700 + v * 23;
    line(X(5), 296, X(5), 436, PAL.axis, 1.5, [5, 4], a);
    text("průměr 5", X(5), 286, 16, PAL.mute, "center", "normal", a);
    [[[2, 4, 9], 350, PAL.blue, "A"], [[1, 8, 6], 410, PAL.fg, "B"]].forEach(([vals, y, col, name]) => {
      line(X(0), y, X(10), y, PAL.axis, 2, null, a);
      text(name, X(0) - 22, y + 6, 20, col, "left", "600", a);
      vals.forEach((v) => { dot(X(v), y, col, a, 7); text(String(v), X(v), y - 14, 14, PAL.mute, "center", "normal", a); });
    });
    text("stejný průměr, stejný rozptyl", x, 470, 19, PAL.fg, "left", "normal", P(4, 0.4, 0.6));
    text("rozdělení se přesto liší", x, 498, 19, PAL.accent, "left", "600", P(4, 0.55, 0.75));
  }
}
