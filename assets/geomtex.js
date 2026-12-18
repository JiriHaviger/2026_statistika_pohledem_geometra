// Zápis matic a vektorů (sloupec v kulatých závorkách) pro výstupy OJS buněk: vrací prvek HTML,
// který se vkládá do šablony html`...`. Barva textu se dědí, takže zápis sedí v obou režimech.
//   import {mat, vec} from "../assets/geomtex.js"
//   html`A = ${mat([[1, 2], [3, 4]], 0)}  v = ${vec([2, 1])}`

const fmt = (x, d) => (typeof x === "number" ? x.toFixed(d).replace(".", ",").replace("-", "−") : String(x));

export function mat(rows, d = 1) {
  const c = rows[0].length;
  const el = document.createElement("span");
  el.style.cssText = "display:inline-block;vertical-align:middle;margin:0 2px;padding:1px 5px;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:7px;line-height:1.35;";
  const grid = document.createElement("span");
  grid.style.cssText = `display:inline-grid;grid-template-columns:repeat(${c}, auto);gap:1px 12px;text-align:right;font-variant-numeric:tabular-nums;`;
  rows.forEach((r) => r.forEach((v) => { const s = document.createElement("span"); s.textContent = fmt(v, d); grid.append(s); }));
  el.append(grid);
  return el;
}

export const vec = (v, d = 1) => mat(v.map((x) => [x]), d);
// Popisek s vektory a maticemi: text ve složených závorkách se vypíše stojatě tučně, např. vz("{e} = {y} − c · {1}").
export function vz(str) {
  const el = document.createElement("span");
  String(str).split(/(\{[^}]*\})/).forEach((cast) => {
    if (/^\{.*\}$/.test(cast)) { const b = document.createElement("b"); b.textContent = cast.slice(1, -1); el.append(b); }
    else if (cast) el.append(document.createTextNode(cast));
  });
  return el;
}

// Sloupec důležitých čísel vedle obrázku (vzor: ukázka ve kapitole o vzdálenosti rozdělení).
// Každá položka: {n: název (malé šedé písmo), v: hodnota (text nebo prvek, například mat() či vec()), c: barva hodnoty, s: velikost písma v px}.
// Název (n) může obsahovat {vektor} nebo {Matice} ve složených závorkách: vykreslí se stojatě tučně.
// Hlavní výsledek má mít barvu akcentu, ostatní tmavý text; sloupec má pevnou výšku, ať stránka neskáče.
//   html`<div style="display:flex;gap:18px;flex-wrap:wrap">${plot}${cisla([{n: "délka", v: "5,00", c: C.accent}], {vyska: "12em"})}</div>`
export function cisla(polozky, {vyska = "12em", sirka = "9em"} = {}) {
  const sloupec = document.createElement("div");
  sloupec.style.cssText = `display:flex;flex-direction:column;gap:8px;min-height:${vyska};width:${sirka};flex:none;`;
  polozky.forEach(({n, v, c = "inherit", s = 20}) => {
    const box = document.createElement("div");
    const nadpis = document.createElement("div");
    nadpis.style.cssText = "font-size:12px;color:var(--jh-context, #888);";
    nadpis.append(vz(n));
    const hodnota = document.createElement("div");
    hodnota.style.cssText = `font-size:${s}px;font-weight:bold;color:${c};`;
    if (v instanceof Node) hodnota.append(v); else hodnota.textContent = v;
    box.append(nadpis, hodnota);
    sloupec.append(box);
  });
  return sloupec;
}