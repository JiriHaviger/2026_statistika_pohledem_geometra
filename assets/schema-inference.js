// Schémata „co je dáno a na co se ptáme“ pro pravděpodobnost, interval spolehlivosti a test.
// Barvy: modrá = dané (známé), šedá = neznámé, okrová = to, na co se ptáme (otázka, podmíněná pravděpodobnost, parametr a jeho interval).
import {C} from "./jhrules.js";

const PW = 340, W = 2 * PW, H = 330;   // šířka jednoho panelu, celé plátno, výška

// křivka populace s osou; střed posunutý o dx
const populace = (x0, y0, w, h, barva, dx = 0) => {
  const body = [];
  for (let i = 0; i <= 60; i++) {
    const u = -3 + (6 * i) / 60;
    body.push(`${(x0 + dx + ((u + 3) / 6) * w).toFixed(1)},${(y0 - h * Math.exp(-u * u / 2)).toFixed(1)}`);
  }
  return `<polyline points="${body.join(" ")}" fill="none" stroke="${barva}" stroke-width="2.5"/>
    <line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.context}" stroke-width="1"/>`;
};

// histogram výběru
const vyber = (x0, y0, w, h, barva) => {
  const v = [0.15, 0.35, 0.8, 1, 0.65, 0.45, 0.2];
  const sl = w / v.length;
  const bary = v.map((a, i) => `<rect x="${(x0 + i * sl).toFixed(1)}" y="${(y0 - a * h).toFixed(1)}" width="${(sl - 3).toFixed(1)}" height="${(a * h).toFixed(1)}" fill="${barva}" fill-opacity="0.75"/>`).join("");
  return bary + `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.context}" stroke-width="1"/>`;
};

const sipka = (x1, y1, x2, y2, barva) => {
  const a = Math.atan2(y2 - y1, x2 - x1), d = 9;
  const l = [x2 - d * Math.cos(a - 0.4), y2 - d * Math.sin(a - 0.4)], r = [x2 - d * Math.cos(a + 0.4), y2 - d * Math.sin(a + 0.4)];
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${barva}" stroke-width="2.5"/>
    <polyline points="${l.join(",")} ${x2},${y2} ${r.join(",")}" fill="none" stroke="${barva}" stroke-width="2.5"/>`;
};

const t = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" fill="${o.barva ?? C.text}" font-size="${o.v ?? 16}" font-weight="${o.tucne ? 700 : 400}" text-anchor="${o.kotva ?? "start"}">${s}</text>`;

// jeden panel s počátkem ox; kind: "prst" | "ci" | "test"
function panel(kind, ox) {
  const x0 = ox + 25, w = 290, stred = x0 + w / 2;
  const yPop = 120, yVyb = 262;
  const popis = (txt, barva) => t(x0, 66, txt, {barva, v: 14});
  let o = "";
  if (kind === "prst") {
    o += t(ox + 25, 24, "Pravděpodobnost", {tucne: true, v: 20}) +
      populace(x0, yPop, w, 55, C.primary) + popis("populace (daná)", C.primary) +
      sipka(x0 + 20, 134, x0 + 20, 176, C.text) +
      t(x0 + 36, 160, "P(výběr | populace) = ?", {barva: C.accent, tucne: true}) +
      vyber(x0, yVyb, w, 55, C.context) + t(x0, 192, "výběr (neznámý)", {barva: C.context, v: 14}) +
      t(ox + 25, 298, "Jaká je pravděpodobnost,", {barva: C.accent, tucne: true, v: 17}) +
      t(ox + 25, 320, "že výběr bude vypadat takto?", {barva: C.accent, tucne: true, v: 17});
  } else if (kind === "test") {
    o += t(ox + 25, 24, "Test hypotézy", {tucne: true, v: 20}) +
      populace(x0, yPop, w, 55, C.primary) + popis("populace H₀ (předpoklad)", C.primary) +
      sipka(x0 + 20, 176, x0 + 20, 134, C.text) +
      t(x0 + 36, 160, "P(výběr | H₀) = ?", {barva: C.accent, tucne: true}) +
      vyber(x0, yVyb, w, 55, C.primary) + t(x0, 192, "výběr (daný)", {barva: C.primary, v: 14}) +
      t(ox + 25, 298, "Jaká je pravděpodobnost,", {barva: C.accent, tucne: true, v: 17}) +
      t(ox + 25, 320, "že výběr pochází z populace H₀?", {barva: C.accent, tucne: true, v: 17});
  } else {
    const mu = stred + 16;                       // skutečný průměr populace (v obrázku mírně vedle průměru výběru)
    o += t(ox + 25, 24, "Interval spolehlivosti", {tucne: true, v: 20}) +
      `<rect x="${stred - 38}" y="62" width="76" height="${yPop - 62}" fill="${C.accent}" fill-opacity="0.22"/>` +
      populace(x0, yPop, w, 55, C.context, 16) +
      `<line x1="${mu}" y1="62" x2="${mu}" y2="${yPop}" stroke="${C.accent}" stroke-width="3"/>` +
      t(mu + 6, 74, "μ", {barva: C.accent, tucne: true, v: 17}) + popis("populace (neznámá)", C.context) +
      sipka(x0 + 20, 176, x0 + 20, 134, C.text) +
      t(x0 + 36, 160, "CI pro μ | výběr = ?", {barva: C.accent, tucne: true}) +
      vyber(x0, yVyb, w, 55, C.primary) + t(x0, 192, "výběr (daný)", {barva: C.primary, v: 14}) +
      `<line x1="${stred}" y1="200" x2="${stred}" y2="${yVyb}" stroke="${C.primary}" stroke-width="3"/>` +
      t(stred - 6, 197, "x̄", {barva: C.primary, kotva: "end", v: 15, tucne: true}) +
      `<line x1="${stred - 42}" y1="${yVyb + 14}" x2="${stred + 42}" y2="${yVyb + 14}" stroke="${C.primary}" stroke-width="2.5"/>` +
      `<line x1="${stred - 42}" y1="${yVyb + 9}" x2="${stred - 42}" y2="${yVyb + 19}" stroke="${C.primary}" stroke-width="2.5"/>` +
      `<line x1="${stred + 42}" y1="${yVyb + 9}" x2="${stred + 42}" y2="${yVyb + 19}" stroke="${C.primary}" stroke-width="2.5"/>` +
      t(stred + 48, yVyb + 19, "s", {barva: C.primary, v: 14, tucne: true}) +
      t(ox + 25, 298, "Kde asi leží průměr", {barva: C.accent, tucne: true, v: 17}) +
      t(ox + 25, 320, "v populaci?", {barva: C.accent, tucne: true, v: 17});
  }
  return o;
}

// schema("prst", "test") nebo schema("prst", "ci"): dva panely vedle sebe
export function schema(levy, pravy) {
  const div = document.createElement("div");
  div.style.cssText = "max-width:700px;margin:0.5em 0;";
  div.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block" font-family="inherit">${panel(levy, 0)}${panel(pravy, PW)}</svg>`;
  return div;
}

// rozhodovací matice testu: skutečnost (řádky) × výsledek testu (sloupce)
// bez rámečků, jen plochy: správně modře, chyby šedě, síla testu akcentem
export function matice() {
  const x0 = 170, cw = 235, ch = 88, y0 = 70;
  const bunky = [
    [{a: "nic neděláme", b: "správně", barva: C.primary, b2: C.primary}, {a: "léčíme zdravého", b: "chyba 1. druhu (α)", barva: C.context, b2: C.text}],
    [{a: "neléčíme nemocného", b: "chyba 2. druhu (β)", barva: C.context, b2: C.text}, {a: "léčíme nemocného", b: "správně: síla (1 − β)", barva: C.accent, b2: C.accent}]
  ];
  let o = t(x0 + cw, 20, "výsledek testu", {barva: C.context, v: 15, kotva: "middle"}) + t(8, 20, "skutečnost", {barva: C.context, v: 15});
  ["zdravý (nezamítáme H₀)", "nemocný (zamítáme H₀)"].forEach((h, c) => { o += t(x0 + c * (cw + 6) + cw / 2, 52, h, {tucne: true, kotva: "middle", v: 16}); });
  [["zdravý", "H₀ platí"], ["nemocný", "H₁ platí"]].forEach(([a, b], r) => {
    o += t(x0 - 12, y0 + r * (ch + 6) + 38, a, {tucne: true, kotva: "end", v: 17}) + t(x0 - 12, y0 + r * (ch + 6) + 60, b, {barva: C.context, kotva: "end", v: 15});
  });
  bunky.forEach((rad, r) => rad.forEach((b, c) => {
    const x = x0 + c * (cw + 6), y = y0 + r * (ch + 6);
    o += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${b.barva}" fill-opacity="0.22"/>` +
      t(x + cw / 2, y + 38, b.a, {tucne: true, kotva: "middle", v: 17}) + t(x + cw / 2, y + 62, b.b, {barva: b.b2, tucne: true, kotva: "middle", v: 16});
  }));
  const div = document.createElement("div");
  div.style.cssText = "max-width:700px;margin:0.5em 0;";
  div.innerHTML = `<svg viewBox="0 0 ${x0 + 2 * cw + 10} 275" width="100%" style="display:block" font-family="inherit">${o}</svg>`;
  return div;
}

// plocha pod křivkou mezi u1 a u2 (u v rozsahu −3 až 3)
const plocha = (x0, y0, w, h, u1, u2, barva, op) => {
  const b = [];
  for (let i = 0; i <= 30; i++) {
    const u = u1 + ((u2 - u1) * i) / 30;
    b.push(`${(x0 + ((u + 3) / 6) * w).toFixed(1)},${(y0 - h * Math.exp(-u * u / 2)).toFixed(1)}`);
  }
  b.push(`${(x0 + ((u2 + 3) / 6) * w).toFixed(1)},${y0}`, `${(x0 + ((u1 + 3) / 6) * w).toFixed(1)},${y0}`);
  return `<polygon points="${b.join(" ")}" fill="${barva}" fill-opacity="${op}"/>`;
};

// tři podoby alternativní hypotézy: pravostranná, levostranná, oboustranná (zamítací obor šedě)
export function alternativy() {
  const k = 1.645, kk = 1.96, w = 190, y0 = 120, h = 70;
  const panely = [
    {nadpis: "pravostranný", h1: "H₁: μ > μ₀", vety: "linka sype víc", ob: [[k, 3]], pop: ["α"], px: [k + 0.1]},
    {nadpis: "levostranný", h1: "H₁: μ < μ₀", vety: "linka sype méně", ob: [[-3, -k]], pop: ["α"], px: [-k - 0.1]},
    {nadpis: "oboustranný", h1: "H₁: μ ≠ μ₀", vety: "liší se, na směru nezáleží", ob: [[kk, 3], [-3, -kk]], pop: ["α/2", "α/2"], px: [kk + 0.1, -kk - 0.1]}
  ];
  let o = "";
  panely.forEach((p, i) => {
    const x0 = 15 + i * 220;
    o += t(x0, 22, p.nadpis, {tucne: true, v: 18}) +
      plocha(x0, y0, w, h, -3, 3, C.primary, 0.25) +
      p.ob.map(([a, b]) => plocha(x0, y0, w, h, a, b, C.context, 0.7)).join("") +
      `<polyline points="${Array.from({length: 61}, (_, j) => { const u = -3 + j / 10; return `${(x0 + ((u + 3) / 6) * w).toFixed(1)},${(y0 - h * Math.exp(-u * u / 2)).toFixed(1)}`; }).join(" ")}" fill="none" stroke="${C.text}" stroke-width="2"/>` +
      `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.context}" stroke-width="1"/>` +
      p.pop.map((q, j) => t(x0 + ((p.px[j] + 3) / 6) * w + (p.px[j] > 0 ? 3 : -3), y0 - 22, q, {barva: C.text, v: 14, tucne: true, kotva: p.px[j] > 0 ? "start" : "end"})).join("") +
      t(x0, 148, p.h1, {tucne: true, v: 16}) + t(x0, 170, p.vety, {barva: C.context, v: 14});
  });
  const div = document.createElement("div");
  div.style.cssText = "max-width:700px;margin:0.5em 0;";
  div.innerHTML = `<svg viewBox="0 0 660 185" width="100%" style="display:block" font-family="inherit">${o}</svg>`;
  return div;
}
