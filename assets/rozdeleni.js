// Pomocné funkce pro ukázky: hustoty a distribuční funkce rozdělení, která nejsou ve standardní knihovně d3/Plot.
// Použití v OJS: import {Phi, phi, chi2Pdf, tPdf, fPdf, tCdf, tQuantile, lgamma} from "../assets/rozdeleni.js"
// Přesnost stačí na ukázky (chyba řádu 1e-7), ne na tabulky.

// chybová funkce (Abramowitz–Stegun 7.1.26) a normální rozdělení N(0, 1)
export const erf = (x) => {
  const s = Math.sign(x), t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
};
export const Phi = (x) => 0.5 * (1 + erf(x / Math.SQRT2));
export const phi = (x) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);

// logaritmus gama funkce (Lanczosova aproximace)
export const lgamma = (z) => {
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
};

// hustota rozdělení chí-kvadrát s k stupni volnosti
export const chi2Pdf = (x, k) => x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgamma(k / 2));

// hustota Studentova rozdělení s v stupni volnosti
export const tPdf = (x, v) => Math.exp(lgamma((v + 1) / 2) - lgamma(v / 2) - 0.5 * Math.log(v * Math.PI) - ((v + 1) / 2) * Math.log(1 + x * x / v));

// hustota F rozdělení s d1 a d2 stupni volnosti
export const fPdf = (x, d1, d2) => {
  if (x <= 0) return 0;
  const lb = lgamma(d1 / 2) + lgamma(d2 / 2) - lgamma((d1 + d2) / 2);
  return Math.exp(0.5 * d1 * Math.log(d1 * x) + 0.5 * d2 * Math.log(d2) - 0.5 * (d1 + d2) * Math.log(d1 * x + d2) - Math.log(x) - lb);
};

// numerická integrace Simpsonovou metodou
export const simpson = (f, a, b, n = 400) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return s * h / 3;
};

// distribuční funkce Studentova rozdělení (integrace hustoty od 0, využívá symetrii)
export const tCdf = (x, v) => 0.5 + Math.sign(x) * simpson((u) => tPdf(u, v), 0, Math.abs(x), 600);

// kvantil Studentova rozdělení půlením intervalu
export const tQuantile = (p, v) => {
  let lo = -50, hi = 50;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (tCdf(mid, v) < p) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
};

// distribuční funkce chí-kvadrát (integrace hustoty, pro ukázky stačí)
export const chi2Cdf = (x, k) => x <= 0 ? 0 : simpson((u) => chi2Pdf(Math.max(u, 1e-12), k), 0, x, 2000);

// kvantil standardního normálního rozdělení půlením intervalu (pro ukázky stačí)
export const normQuantile = (p) => {
  let lo = -10, hi = 10;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (Phi(mid) < p) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
};
