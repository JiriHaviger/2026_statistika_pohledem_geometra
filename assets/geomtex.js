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
