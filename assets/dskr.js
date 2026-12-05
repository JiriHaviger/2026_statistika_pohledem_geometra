// Společná data a pomůcky pro část o popisné statistice.
//   import {vozidla, spokojenost, tabulkaCetnosti, rozbalit, kvantil, prumer, rozptyl, tabulka, ecdfMarks} from "../assets/dskr.js"

import {C} from "./jhrules.js";
import {makeButton} from "./anim.js";

// ---- společná data ----
export const vozidla = [1, 2, 2, 2, 3, 3, 4, 5, 8, 11];              // počet vozidel v 10 domácnostech
export const spokojenost = [2, 3, 5, 10, 15, 25, 30, 40, 45, 25].map((n, i) => ({x: i + 1, n}));   // hodnocení 1–10, 200 odpovědí
export const dojizdeni = [                                           // doba dojíždění do školy v minutách, 50 studentů
  {od: 0, po: 15, n: 8}, {od: 15, po: 30, n: 18}, {od: 30, po: 45, n: 14}, {od: 45, po: 60, n: 6}, {od: 60, po: 90, n: 4}
];

// jednotlivé doby dojíždění téhož souboru (v třídách výše dávají četnosti 8, 18, 14, 6, 4)
export const dojizdeniData = [
  4, 6, 8, 9, 11, 12, 13, 15, 16, 17, 18, 19, 20, 20, 21, 22, 23, 24, 24, 25, 25, 25, 26, 26, 27, 27,
  31, 32, 33, 34, 35, 35, 36, 38, 39, 40, 41, 42, 44, 45, 47, 49, 50, 53, 55, 60, 65, 70, 75, 85
];

// ---- výpočty ----
// ze seznamu hodnot udělá dvojice {x, n} seřazené podle hodnoty
export function cetnosti(hodnoty) {
  const m = new Map();
  hodnoty.forEach((v) => m.set(v, (m.get(v) || 0) + 1));
  return [...m].map(([x, n]) => ({x, n})).sort((a, b) => a.x - b.x);
}

// doplní relativní četnost p, kumulativní četnost N a kumulativní relativní četnost F
export function tabulkaCetnosti(radky) {
  const celkem = radky.reduce((s, r) => s + r.n, 0);
  let k = 0;
  return radky.map((r) => { k += r.n; return {...r, p: r.n / celkem, N: k, F: k / celkem}; });
}

export const rozbalit = (radky) => radky.flatMap((r) => Array(r.n).fill(r.x));
export const prumer = (a) => a.reduce((s, v) => s + v, 0) / a.length;
export const rozptyl = (a) => { const m = prumer(a); return a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length; };

// kvantil jako čtení distribuční funkce pozpátku: první hodnota, u které je F alespoň p
export function kvantil(hodnoty, p) {
  const s = [...hodnoty].sort((a, b) => a - b);
  return s[Math.max(0, Math.ceil(p * s.length - 1e-9) - 1)];
}

// ---- zobrazení ----
// HTML tabulka: hlavička je pole textů, řádky pole polí
export function tabulka(hlavicka, radky) {
  const t = document.createElement("table");
  t.className = "table table-sm";
  t.style.cssText = "width:auto;font-variant-numeric:tabular-nums;";
  const radek = (bunky, tag) => {
    const tr = document.createElement("tr");
    bunky.forEach((b) => { const c = document.createElement(tag); c.textContent = b; c.style.textAlign = "right"; c.style.padding = "2px 12px"; tr.appendChild(c); });
    return tr;
  };
  t.appendChild(radek(hlavicka, "th"));
  radky.forEach((r) => t.appendChild(radek(r, "td")));
  return t;
}

// schodovitá distribuční funkce: samostatné úsečky, plné kolečko tam, kde funkce hodnotu má, prázdné tam, kde ne
export function ecdfMarks(Plot, radky, {barva, pozadi, od, po, sirka = 3}) {
  const t = tabulkaCetnosti(radky);
  const useky = [{x1: od, x2: t[0].x, F: 0}].concat(t.map((r, i) => ({x1: r.x, x2: i + 1 < t.length ? t[i + 1].x : po, F: r.F})));
  const prazdne = t.map((r, i) => ({x: r.x, F: i ? t[i - 1].F : 0}));
  return [
    Plot.link(useky, {x1: "x1", x2: "x2", y1: "F", y2: "F", stroke: barva, strokeWidth: sirka}),
    Plot.dot(prazdne, {x: "x", y: "F", r: 4, fill: pozadi, stroke: barva, strokeWidth: 1.8}),
    Plot.dot(t, {x: "x", y: "F", r: 4.5, fill: barva})
  ];
}

// popisek osy s desetinnou čárkou a pravým minusem
export const osa = (d) => String(Math.round(d * 1e6) / 1e6).replace(".", ",").replace("-", "−");

// volba režimu jako řada tlačítek (viewof): aktivní má obrys a tučné písmo
export function volba(volby, popisek = "") {
  const box = document.createElement("div");
  box.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:14px;";
  if (popisek) box.append(popisek + ":");
  const tlacitka = volby.map((v) => {
    const b = makeButton(v, () => { box.value = v; oznac(); box.dispatchEvent(new CustomEvent("input")); });
    box.append(b);
    return b;
  });
  const oznac = () => tlacitka.forEach((b, i) => {
    const aktivni = volby[i] === box.value;
    b.style.border = `${aktivni ? 2 : 1}px solid ${aktivni ? C.text : C.contextLight}`;
    b.style.fontWeight = aktivni ? "700" : "400";
  });
  box.value = volby[0];
  oznac();
  return box;
}

// matice příslušnosti: řádek = pozorování, sloupec = skupina, jednička tam, kam pozorování patří;
// vpravo další sloupce (texty), dole součty jedniček, tedy četnosti skupin
export function prislusnost({popisky, hodnoty, skupiny, ktera, dalsi}) {
  const t = document.createElement("table");
  t.className = "table table-sm";
  t.style.cssText = "width:auto;font-variant-numeric:tabular-nums;font-size:14px;margin-bottom:4px;";
  const radek = (bunky, tag) => {
    const tr = document.createElement("tr");
    bunky.forEach((b) => {
      const c = document.createElement(tag);
      c.textContent = b.text;
      c.style.cssText = "text-align:right;padding:0 7px;";
      if (b.barva) c.style.color = b.barva;
      if (b.tucne) c.style.fontWeight = "700";
      tr.appendChild(c);
    });
    return tr;
  };
  const bunka = (text, barva, tucne) => ({text, barva, tucne});
  t.appendChild(radek([popisky, ...skupiny, ...dalsi.map((d) => d.nadpis)].map((x) => bunka(x)), "th"));
  hodnoty.forEach((v, i) => t.appendChild(radek([
    bunka(v),
    ...skupiny.map((_, j) => (ktera[i] === j ? bunka("1", C.primary, true) : bunka("0", C.contextLight))),
    ...dalsi.map((d) => bunka(d.hodnoty[i]))
  ], "td")));
  t.appendChild(radek([bunka("počet"), ...skupiny.map((_, j) => bunka(ktera.filter((k) => k === j).length, C.primary, true)), ...dalsi.map(() => bunka(""))], "td"));
  return t;
}

