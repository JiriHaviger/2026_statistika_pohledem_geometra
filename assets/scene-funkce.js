// Vyprávěcí animace „Vektory a funkce vedle sebe“ (přehrávač scén z assets/scenes.js).
// Vlevo se pracuje s vektory, vpravo ve stejné podobě s funkcemi:
// souřadnice, součet, násobek, báze, směs rozdělení a kolmý průmět.
//   import {funkceScenes, funkceDraw} from "../assets/scene-funkce.js"

import {PAL, f2, vm} from "./scenes.js";

export const funkceScenes = [
  {title: "Funkce je vektor s mnoha souřadnicemi", cap: "Vektor má několik souřadnic. Funkce má hodnotu v každém bodě, tedy nekonečně mnoho souřadnic.", dur: 9},
  {title: "Součet", cap: "Vektory se sčítají po souřadnicích, funkce po bodech. Je to týž předpis.", dur: 8},
  {title: "Násobek číslem", cap: "Číslo natáhne všechny souřadnice vektoru, a stejně natáhne i funkci.", dur: 8},
  {title: "Báze: skládání z jednodušších dílů", cap: "Vektor se složí ze základních směrů, funkce z jednoduchých funkcí (například 1, x, x²).", dur: 11},
  {title: "Směs rozdělení je lineární kombinace", cap: "Pravděpodobnostní vektor i hustota se dají složit z jednodušších rozdělení s vahami, které dávají součet jedna.", dur: 10},
  {title: "Kolmý průmět", cap: "Nejbližší bod přímky k vektoru a nejbližší přímka k funkci: vektor projekce je kolmý, platí Pythagorova věta.", dur: 12}
];

// levý panel (vektory) a pravý panel (funkce)
const L = {x0: 50, w: 400}, R = {x0: 510, w: 400};
const YC = 300, SC = 50;                                  // nulová čára a měřítko (px na jednotku)
const N = 6;                                              // počet souřadnic vektoru
const xs = (i) => L.x0 + (i + 0.5) * L.w / N;             // poloha i-té souřadnice vektoru
const fx = (x) => R.x0 + x * R.w;                         // x z <0, 1> na plátno

const f0 = (x) => 1.5 * Math.sin(2.6 * Math.PI * x) + 0.4;
const fa = (x) => 1.2 * Math.sin(2.2 * Math.PI * x);
const fb = (x) => 0.8 + 0.4 * Math.cos(3 * Math.PI * x);
const sample = (f) => Array.from({length: N}, (_, i) => f((i + 0.5) / N));

const norm = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));

// integrál na <0, 1> složeným lichoběžníkovým pravidlem
const integ = (g, n = 400) => { let s = 0; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 0.5 : 1) * g(i / n); return s / n; };

function curve(K, f, from, to, col, w, alpha = 1, yc = YC, sc = SC, xmap = fx, frac = 1) {
  const {ctx} = K;
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  const n = 140, last = Math.round(n * frac);
  for (let i = 0; i <= last; i++) {
    const x = from + (to - from) * i / n;
    const px = xmap(x), py = yc - f(x) * sc;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.stroke(); ctx.restore();
}

function bars(K, vals, col, off, alpha = 1, scale = 1, wd = 13, yc = YC, sc = SC) {
  const {ctx} = K;
  vals.forEach((v, i) => {
    const x = xs(i) + off;
    K.line(x, yc, x, yc - v * scale * sc, col, wd, null, alpha);
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, yc - v * scale * sc, 3.5, 0, 7); ctx.fill(); ctx.restore();
  });
}

function heads(K, a = 1) {
  K.text("vektor", L.x0 + L.w / 2, 140, 21, PAL.fg, "center", "600", a);
  K.text("funkce", R.x0 + R.w / 2, 140, 21, PAL.fg, "center", "600", a);
  K.line(480, 120, 480, 520, PAL.grid, 1.5);
}

function baseline(K, yc = YC) {
  K.line(L.x0, yc, L.x0 + L.w, yc, PAL.axis, 1.2);
  K.line(R.x0, yc, R.x0 + R.w, yc, PAL.axis, 1.2);
}

export function funkceDraw(K, scene, t, P) {
  const {text, rich, line, arrow, dot, rightAngle, matrix, ctx} = K;
  heads(K);
  const cap = (l, r, a = 1) => {
    text(l, L.x0 + L.w / 2, 488, 16, PAL.mute, "center", "normal", a);
    text(r, R.x0 + R.w / 2, 488, 16, PAL.mute, "center", "normal", a);
  };

  if (scene === 0) {
    baseline(K);
    const v = sample(f0);
    bars(K, v, PAL.blue, 0, P(0, 0.05, 0.3), 1);
    // souřadnice vektoru jako čísla
    const a = P(0, 0.25, 0.45);
    rich(vm("{v} = (" + v.map((q) => f2(q).replace("-", "−")).join("; ") + ")"), L.x0 + L.w / 2, 410, 15, PAL.blue, "center", a);
    text("6 souřadnic", L.x0 + L.w / 2, 440, 18, PAL.blue, "center", "normal", a);
    // funkce: body se zahušťují, nakonec je to spojitá křivka
    const nd = Math.round(6 + (90 - 6) * Math.pow(P(0, 0.4, 0.9), 2));
    const pts = Array.from({length: nd}, (_, i) => (i + 0.5) / nd);
    curve(K, f0, 0, 1, PAL.blue, 2, 0.35 * P(0, 0.7, 0.95));
    pts.forEach((x) => { ctx.save(); ctx.fillStyle = PAL.blue; ctx.beginPath(); ctx.arc(fx(x), YC - f0(x) * SC, nd > 40 ? 2 : 3.5, 0, 7); ctx.fill(); ctx.restore(); });
    text(nd + " hodnot", R.x0 + R.w / 2, 440, 18, PAL.blue, "center", "normal", P(0, 0.4, 0.55));
    cap("souřadnice jsou čísla v řadě", "hodnota f(x) je souřadnice v bodě x", P(0, 0.8, 0.95));
  }

  if (scene === 1) {
    baseline(K);
    const u = sample(fa), w = sample(fb), s = u.map((q, i) => q + w[i]);
    bars(K, u, PAL.blue, -16, 1, 1);
    bars(K, w, PAL.mute, 0, 1, 1);
    bars(K, s, PAL.accent, 16, P(1, 0.35, 0.65), 1);
    curve(K, fa, 0, 1, PAL.blue, 3);
    curve(K, fb, 0, 1, PAL.mute, 3);
    curve(K, (x) => fa(x) + fb(x), 0, 1, PAL.accent, 3.5, 1, YC, SC, fx, P(1, 0.35, 0.8));
    rich(vm("{u} + {v} = (u₁ + v₁, u₂ + v₂, …)"), L.x0 + L.w / 2, 440, 16, PAL.fg, "center", P(1, 0.5, 0.7));
    text("(f + g)(x) = f(x) + g(x)", R.x0 + R.w / 2, 440, 16, PAL.fg, "center", "normal", P(1, 0.5, 0.7));
    cap("modrý u, šedý v, oranžový součet", "modrá f, šedá g, oranžový součet", P(1, 0.7, 0.9));
  }

  if (scene === 2) {
    baseline(K);
    const c = 1 + 1.0 * P(2, 0.15, 0.4) - 1.5 * P(2, 0.55, 0.85);
    const u = sample(fa);
    bars(K, u, PAL.blue, -8, 1, 1);
    bars(K, u, PAL.accent, 8, 1, c);
    curve(K, fa, 0, 1, PAL.blue, 3);
    curve(K, (x) => c * fa(x), 0, 1, PAL.accent, 3.5);
    text("c = " + f2(c).replace("-", "−"), 480, 168, 22, PAL.accent, "center", "600");
    rich(vm("c {u} = (c u₁, c u₂, …)"), L.x0 + L.w / 2, 440, 16, PAL.fg, "center");
    text("(c f)(x) = c · f(x)", R.x0 + R.w / 2, 440, 16, PAL.fg, "center", "normal");
    cap("modrý u, oranžový c u", "modrá f, oranžová c f", P(2, 0.3, 0.5));
  }

  if (scene === 3) {
    // vlevo rovina s bází e1, e2 a vektorem w = 3 e1 + 2 e2
    const O = [130, 420], u = 62;
    const A = (a, b) => [O[0] + a * u, O[1] - b * u];
    line(O[0] - 10, O[1], O[0] + 280, O[1], PAL.axis, 1.2); line(O[0], O[1] + 10, O[0], O[1] - 220, PAL.axis, 1.2);
    arrow(A(0, 0), A(1, 0), PAL.blue, 4); arrow(A(0, 0), A(0, 1), PAL.blue, 4);
    rich(["*b", "_1"], A(1, 0)[0] + 6, A(1, 0)[1] + 22, 19, PAL.blue, "left");
    rich(["*b", "_2"], A(0, 1)[0] - 28, A(0, 1)[1] + 6, 19, PAL.blue, "left");
    const f1 = P(3, 0.1, 0.35), f2_ = P(3, 0.3, 0.55), f3 = P(3, 0.5, 0.75);
    arrow(A(0, 0), A(3, 0), PAL.mute, 3, f1, null, 0.9);
    arrow(A(3, 0), A(3, 2), PAL.mute, 3, f2_, null, 0.9);
    arrow(A(0, 0), A(3, 2), PAL.accent, 4.5, f3);
    rich(["*w"], A(3, 2)[0] + 10, A(3, 2)[1] - 6, 22, PAL.accent, "left", f3);
    rich(vm("{w} = 3 {b₁} + 2 {b₂}"), L.x0 + L.w / 2, 466, 18, PAL.fg, "center", P(3, 0.7, 0.85));
    text("souřadnice v bázi: (3; 2)", L.x0 + L.w / 2, 492, 16, PAL.mute, "center", "normal", P(3, 0.75, 0.9));

    // vpravo funkce 1 + 2x − 2x² složená z funkcí 1, x, x²
    const yc = 360, sc = 50;
    line(R.x0, yc, R.x0 + R.w, yc, PAL.axis, 1.2);
    const terms = [(x) => 1, (x) => 2 * x, (x) => -2 * x * x];
    terms.forEach((g, i) => curve(K, g, 0, 1, PAL.mute, 2.5, 0.9 * P(3, 0.1 + 0.15 * i, 0.3 + 0.15 * i), yc, sc));
    text("1", fx(1) + 8, yc - 1 * sc + 5, 16, PAL.mute, "left", "normal", P(3, 0.2, 0.35));
    text("2x", fx(1) + 8, yc - 2 * sc + 5, 16, PAL.mute, "left", "normal", P(3, 0.35, 0.5));
    text("−2x²", fx(1) + 8, yc + 2 * sc + 5, 16, PAL.mute, "left", "normal", P(3, 0.5, 0.65));
    curve(K, (x) => 1 + 2 * x - 2 * x * x, 0, 1, PAL.accent, 4.5, 1, yc, sc, fx, P(3, 0.55, 0.8));
    text("f = 1·1 + 2·x + (−2)·x²", R.x0 + R.w / 2, 466, 18, PAL.fg, "center", "normal", P(3, 0.7, 0.85));
    text("souřadnice v bázi 1, x, x²: (1; 2; −2)", R.x0 + R.w / 2, 492, 16, PAL.mute, "center", "normal", P(3, 0.75, 0.9));
    text("Taylorova řada je totéž s nekonečně mnoha členy", R.x0 + R.w / 2, 512, 14, PAL.mute, "center", "normal", P(3, 0.85, 1));
  }

  if (scene === 4) {
    // vlevo pravděpodobnostní vektory (3 souřadnice), vpravo hustoty
    const yc = 390, sc = 230;
    line(L.x0, yc, L.x0 + L.w, yc, PAL.axis, 1.2); line(R.x0, yc, R.x0 + R.w, yc, PAL.axis, 1.2);
    const p1 = [0.7, 0.2, 0.1], p2 = [0.1, 0.3, 0.6], w1 = 0.4, w2 = 0.6;
    const mix = p1.map((q, i) => w1 * q + w2 * p2[i]);
    const xs3 = (i) => L.x0 + (i + 0.5) * L.w / 3;
    const bar3 = (vals, col, off, alpha) => vals.forEach((v, i) => {
      line(xs3(i) + off, yc, xs3(i) + off, yc - v * sc, col, 20, null, alpha);
      text(f2(v), xs3(i) + off, yc - v * sc - 8, 13, col === PAL.accent ? PAL.fg : col, "center", "normal", alpha);
    });
    bar3(p1.map((q) => q * (0.4 + 0.6 * P(4, 0.1, 0.4))), PAL.blue, -26, 1);
    bar3(p2.map((q) => q * (0.4 + 0.6 * P(4, 0.1, 0.4))), PAL.mute, 0, 1);
    bar3(mix, PAL.accent, 26, P(4, 0.5, 0.8));
    const xm = (x) => R.x0 + (x + 4) / 8 * R.w;
    const g1 = (x) => norm(x, -1.2, 0.7), g2 = (x) => norm(x, 1.3, 0.8);
    curve(K, (x) => w1 * g1(x), -4, 4, PAL.blue, 3, 1, yc, 420, xm);
    curve(K, (x) => w2 * g2(x), -4, 4, PAL.mute, 3, 1, yc, 420, xm);
    curve(K, (x) => w1 * g1(x) + w2 * g2(x), -4, 4, PAL.accent, 4.5, 1, yc, 420, xm, P(4, 0.5, 0.85));
    text("0,4 · P₁ + 0,6 · P₂", L.x0 + L.w / 2, 440, 18, PAL.fg, "center", "normal", P(4, 0.6, 0.8));
    text("0,4 · f₁ + 0,6 · f₂", R.x0 + R.w / 2, 440, 18, PAL.fg, "center", "normal", P(4, 0.6, 0.8));
    cap("modrý P₁, šedý P₂, oranžová směs", "modrá f₁, šedá f₂, oranžová směs (váhy 0,4 a 0,6)", P(4, 0.75, 0.95));
    text("váhy jsou kladné a dávají součet 1, proto je směs opět rozdělení", 480, 520, 15, PAL.mute, "center", "normal", P(4, 0.85, 1));
  }

  if (scene === 5) {
    // vlevo vektor y a přímka se směrem a
    const O = [110, 440], u = 52, a = [2, 1], y = [3, 3.4];
    const A = (p) => [O[0] + p[0] * u, O[1] - p[1] * u];
    const dd = (p, q) => p[0] * q[0] + p[1] * q[1];
    const kf = dd(a, y) / dd(a, a), yh = [kf * a[0], kf * a[1]], e = [y[0] - yh[0], y[1] - yh[1]];
    line(O[0] - 10, O[1], O[0] + 300, O[1], PAL.axis, 1.2); line(O[0], O[1] + 10, O[0], O[1] - 270, PAL.axis, 1.2);
    line(A([-0.6, -0.3])[0], A([-0.6, -0.3])[1], A([5.2, 2.6])[0], A([5.2, 2.6])[1], PAL.blue, 3);
    arrow(A([0, 0]), A(y), PAL.mute, 3.5);
    rich(["*y"], A(y)[0] + 8, A(y)[1] - 6, 21, PAL.mute, "left");
    const f1 = P(5, 0.1, 0.4);
    arrow(A([0, 0]), A(yh), PAL.accent, 4.5, f1);
    line(A(y)[0], A(y)[1], A(yh)[0], A(yh)[1], PAL.fg, 2.2, [6, 5], P(5, 0.2, 0.5));
    rightAngle(A(yh), [-0.894, 0.447], [-0.447, -0.894], 11, PAL.fg, P(5, 0.45, 0.6));
    rich(["*ŷ"], A(yh)[0] + 10, A(yh)[1] + 20, 21, PAL.accent, "left", f1);
    rich(["*e"], (A(y)[0] + A(yh)[0]) / 2 - 22, (A(y)[1] + A(yh)[1]) / 2, 19, PAL.fg, "left", P(5, 0.3, 0.5));
    rich(["~přímka = všechny násobky ", "*a"], O[0] + 120, 468, 15, PAL.blue, "left", P(5, 0.1, 0.3));
    const n2 = (p) => dd(p, p);
    rich(vm("‖{y}‖² = " + f2(n2(y)) + " = " + f2(n2(yh)) + " + " + f2(n2(e))), L.x0 + L.w / 2, 494, 16, PAL.fg, "center", P(5, 0.7, 0.9));

    // vpravo funkce f(x) = x² a její průmět do funkcí tvaru c₁ + c₂ x
    const yc = 405, sc = 240, X0 = R.x0 + 20, W = R.w - 40, fxx = (x) => X0 + x * W;
    line(R.x0, yc, R.x0 + R.w, yc, PAL.axis, 1.2);
    const f = (x) => x * x, fh = (x) => x - 1 / 6;
    curve(K, f, 0, 1, PAL.mute, 3.5, 1, yc, sc, fxx);
    text("f(x) = x²", fxx(1) - 10, yc - sc - 8, 16, PAL.mute, "right");
    curve(K, fh, 0, 1, PAL.accent, 4.5, 1, yc, sc, fxx, P(5, 0.1, 0.45));
    text("f̂(x) = x − 1/6", fxx(0) + 4, yc - 0.62 * sc, 16, PAL.accent, "left", "normal", P(5, 0.4, 0.55));
    for (let i = 1; i <= 9; i++) {
      const x = i / 10;
      line(fxx(x), yc - f(x) * sc, fxx(x), yc - fh(x) * sc, PAL.fg, 1.4, [3, 3], P(5, 0.35, 0.6) * 0.8);
    }
    const nf = integ((x) => f(x) ** 2), nh = integ((x) => fh(x) ** 2), ne = integ((x) => (f(x) - fh(x)) ** 2);
    const ip1 = integ((x) => (f(x) - fh(x))), ipx = integ((x) => (f(x) - fh(x)) * x);
    const q = P(5, 0.65, 0.85);
    const z = (v) => f2(Math.abs(v) < 5e-4 ? 0 : v);
    text("e = f − f̂ je kolmá na 1 i na x: ⟨e, 1⟩ = " + z(ip1) + ", ⟨e, x⟩ = " + z(ipx), R.x0 + R.w / 2, 480, 14, PAL.fg, "center", "normal", q);
    text("‖f‖² = " + f2(nf) + " = " + f2(nh) + " + " + f2(ne), R.x0 + R.w / 2, 504, 16, PAL.fg, "center", "normal", P(5, 0.75, 0.92));
    text("průmět do funkcí tvaru c₁ + c₂ x", R.x0 + R.w / 2 - 30, 176, 16, PAL.mute, "center", "normal", P(5, 0.05, 0.25));
  }
}
