// Vyprávěcí geometrické animace (přehrávač scén z assets/scenes.js):
//   corr  – korelace jako úhel, regrese jako kolmý průmět, Pythagorova věta pro rozptyl (dvě veličiny)
//   df    – proč se výběrový rozptyl dělí n − 1 (tři pozorování jako bod ve 3D, odchylky v rovině)
//   sum   – součet a průměr nezávislých veličin jako kolmé vektory (úhlopříčka krychle)
//   import {corrScenes, corrDraw, dfScenes, dfDraw, sumScenes, sumDraw} from "../assets/scene-geom.js"

import {PAL, seg, cl, f2, project3, vm} from "./scenes.js";

const lerp = (a, b, t) => a + (b - a) * t;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const sn = (v) => (Math.abs(v) < 5e-9 ? 0 : v);

// =====================================================================================
// corr: dvě veličiny jako vektory, σ_X = 3, σ_Y = 4, ρ = 0,6 (pravoúhlý trojúhelník 3-4-5)
// =====================================================================================
export const corrScenes = [
  {title: "Veličiny jsou vektory", cap: "Od každého pozorování odečteme průměr: odchylky tvoří vektor. Jeho délka je směrodatná odchylka.", dur: 7},
  {title: "Korelace je kosinus úhlu", cap: "Jak se vektor Y otáčí vzhledem k X, mění se korelace: stejný směr +1, kolmé 0, opačný −1.", dur: 14},
  {title: "Předpověď je kolmý průmět", cap: "Nejlepší lineární předpověď Y z X je bod na přímce X nejblíž k Y, tedy patní bod kolmice.", dur: 9},
  {title: "Pythagorova věta pro rozptyl", cap: "Rozptyl Y se rozpadne na rozptyl předpovědi a rozptyl chyby: čtverce nad stranami pravoúhlého trojúhelníku.", dur: 11},
  {title: "Co z obrázku plyne", cap: "Úhel řekne všechno o lineární souvislosti, ale jen o ní.", dur: 11}
];

export function corrDraw(K, scene, t, P) {
  const {text, rich, line, arrow, rightAngle, poly, arc, unit, mid, ctx} = K;
  const th0 = Math.acos(0.6);
  const sX = 3, sY = 4;
  const O = [240, 440];
  const kk = scene === 3 ? 40 : 52;
  const Xend = [O[0] + sX * kk, O[1]];
  const yAt = (th) => [O[0] + sY * kk * Math.cos(th), O[1] - sY * kk * Math.sin(th)];
  const axisLine = () => line(O[0] - 30, O[1], 900, O[1], PAL.grid, 1);

  // úhel ve scéně 2: drží, pak 0 → π a zpět
  let th = th0;
  if (scene === 1) {
    if (t < 0.12) th = th0;
    else if (t < 0.24) th = lerp(th0, 0, seg(t, 0.12, 0.24));
    else if (t < 0.72) th = lerp(0, Math.PI, seg(t, 0.24, 0.72));
    else if (t < 0.92) th = lerp(Math.PI, th0, seg(t, 0.72, 0.92));
  }
  const Y = yAt(th);

  if (scene === 0) {
    axisLine();
    arrow(O, Xend, PAL.blue, 5, P(0, 0.05, 0.4));
    arrow(O, Y, PAL.mute, 5, P(0, 0.35, 0.7));
    rich(["X"], Xend[0] + 12, Xend[1] + 5, 22, PAL.blue, "left", P(0, 0.35, 0.5));
    rich(["Y"], Y[0] + 8, Y[1] - 8, 22, PAL.mute, "left", P(0, 0.65, 0.8));
    rich(["σ", "_X", " = 3"], O[0] + sX * kk / 2, O[1] + 30, 18, PAL.blue, "center", P(0, 0.45, 0.6));
    rich(["σ", "_Y", " = 4"], (O[0] + Y[0]) / 2 - 36, (O[1] + Y[1]) / 2, 18, PAL.mute, "right", P(0, 0.75, 0.9));
    text("délka vektoru = směrodatná odchylka", 520, 220, 19, PAL.fg, "left", "normal", P(0, 0.6, 0.8));
    text("rozptyl = druhá mocnina délky", 520, 252, 19, PAL.fg, "left", "normal", P(0, 0.7, 0.9));
    text("nulový vektor = žádné kolísání", 520, 284, 19, PAL.mute, "left", "normal", P(0, 0.8, 0.95));
    return;
  }
  if (scene === 1) {
    axisLine();
    arrow(O, Xend, PAL.blue, 5);
    arrow(O, Y, PAL.mute, 5);
    rich(["X"], Xend[0] + 12, Xend[1] + 5, 22, PAL.blue, "left");
    rich(["Y"], Y[0] + 8, Y[1] - 8, 22, PAL.mute, "left");
    const r = 46;
    arc(O[0], O[1], r, 0, -th, PAL.fg, 2);
    const rho = Math.cos(th);
    rich(["ρ = cos θ = " + f2(sn(rho)).replace("-", "−")], 620, 210, 26, PAL.accent, "left");
    text("úhel θ = " + Math.round(th * 180 / Math.PI) + "°", 620, 244, 18, PAL.mute, "left");
    // ukazatel korelace od −1 do 1
    const gx0 = 620, gx1 = 900, gy = 290;
    line(gx0, gy, gx1, gy, PAL.axis, 2);
    [-1, 0, 1].forEach((v) => { const x = lerp(gx0, gx1, (v + 1) / 2); line(x, gy - 6, x, gy + 6, PAL.axis, 2); text(v === 0 ? "0" : v > 0 ? "+1" : "−1", x, gy + 26, 14, PAL.mute, "center"); });
    const mx = lerp(gx0, gx1, (rho + 1) / 2);
    ctx.save(); ctx.fillStyle = PAL.accent; ctx.beginPath(); ctx.arc(mx, gy, 7, 0, 7); ctx.fill(); ctx.restore();
    const deg = th * 180 / Math.PI;
    const lab = Math.abs(deg) < 7 ? "stejný směr: ρ = +1" : Math.abs(deg - 90) < 7 ? "kolmé: ρ = 0 (bez přímkové souvislosti)" : Math.abs(deg - 180) < 7 ? "opačný směr: ρ = −1" : "";
    text(lab, 620, 350, 16, PAL.fg, "left", "600", lab ? 1 : 0);
    return;
  }
  // scény 3 a 4 mají pevný úhel
  const H = [O[0] + sY * kk * Math.cos(th0), O[1]];
  const Yf = yAt(th0);
  if (scene === 2) {
    axisLine();
    arrow(O, Xend, PAL.blue, 5);
    arrow(O, Yf, PAL.mute, 5);
    rich(["X"], Xend[0] + 12, Xend[1] + 5, 22, PAL.blue, "left");
    rich(["Y"], Yf[0] + 8, Yf[1] - 8, 22, PAL.mute, "left");
    line(Yf[0], Yf[1], H[0], H[1], PAL.fg, 2, [6, 5], P(2, 0.1, 0.4));
    arrow(O, H, PAL.accent, 6, P(2, 0.35, 0.65));
    rightAngle(H, [-1, 0], [0, -1], 14, PAL.fg, P(2, 0.4, 0.55));
    rich(["ŷ"], (O[0] + H[0]) / 2, O[1] + 34, 22, PAL.accent, "center", P(2, 0.55, 0.7));
    rich(["e"], H[0] + 14, (H[1] + Yf[1]) / 2, 22, PAL.fg, "left", P(2, 0.55, 0.7));
    text("ŷ předpověď: složka Y ve směru X (délka 2,4)", 520, 190, 18, PAL.accent, "left", "normal", P(2, 0.6, 0.8));
    text("e chyba: složka Y kolmá na X (délka 3,2)", 520, 224, 18, PAL.fg, "left", "normal", P(2, 0.7, 0.88));
    text("e ⊥ X: chyba už s X nesouvisí", 520, 270, 18, PAL.mute, "left", "normal", P(2, 0.8, 0.95));
    return;
  }
  if (scene === 3) {
    const sq = (A, B, R) => {
      const d = [B[0] - A[0], B[1] - A[1]]; let n = [-d[1], d[0]];
      if (n[0] * (R[0] - A[0]) + n[1] * (R[1] - A[1]) > 0) n = [-n[0], -n[1]];
      return {pts: [A, B, [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]], c: [(A[0] + B[0]) / 2 + n[0] / 2, (A[1] + B[1]) / 2 + n[1] / 2]};
    };
    const sa = P(3, 0.15, 0.4);
    const S1 = sq(O, H, Yf), S2 = sq(H, Yf, O), S3 = sq(O, Yf, H);
    if (sa > 0) {
      poly(S1.pts, PAL.accent, 0.16 * sa, PAL.accent, sa);
      poly(S2.pts, PAL.fg, 0.16 * sa, PAL.fg, sa);
      poly(S3.pts, PAL.mute, 0.16 * sa, PAL.mute, sa);
    }
    arrow(O, H, PAL.accent, 4); arrow(H, Yf, PAL.fg, 4); arrow(O, Yf, PAL.mute, 4);
    rightAngle(H, [-1, 0], [0, -1], 12, PAL.fg);
    const la = P(3, 0.45, 0.6);
    rich(["σ²", "_ŷ"], S1.c[0], S1.c[1] - 2, 20, PAL.accent, "center", la); text("5,76", S1.c[0], S1.c[1] + 20, 17, PAL.accent, "center", "normal", la);
    rich(["σ²", "_e"], S2.c[0], S2.c[1] - 2, 20, PAL.fg, "center", la); text("10,24", S2.c[0], S2.c[1] + 20, 17, PAL.fg, "center", "normal", la);
    rich(["σ²", "_Y"], S3.c[0], S3.c[1] - 2, 22, PAL.mute, "center", la); text("16", S3.c[0], S3.c[1] + 22, 18, PAL.mute, "center", "normal", la);
    rich(["16 = 5,76 + 10,24"], 540, 210, 24, PAL.fg, "left", P(3, 0.6, 0.75));
    text("rozptyl Y = předpověď + chyba", 540, 246, 17, PAL.mute, "left", "normal", P(3, 0.65, 0.8));
    rich(["R² = 5,76 / 16 = 0,36 = cos² θ"], 540, 310, 22, PAL.accent, "left", P(3, 0.78, 0.92));
    text("korelace 0,6 vysvětluje 36 % rozptylu Y", 540, 346, 17, PAL.mute, "left", "normal", P(3, 0.85, 0.97));
    return;
  }
  // scéna 4: shrnutí
  {
    const a1 = P(4, 0.05, 0.2), a2 = P(4, 0.3, 0.45), a3 = P(4, 0.6, 0.75);
    rich(["R² = cos² θ"], 80, 170, 26, PAL.accent, "left", a1);
    text("Druhá mocnina kosinu úhlu je podíl rozptylu, který jedna veličina vysvětluje druhou.", 80, 202, 17, PAL.fg, "left", "normal", a1);
    const c = [240, 330];
    arrow(c, [c[0] + 160, c[1]], PAL.blue, 5, a2);
    arrow(c, [c[0], c[1] - 160], PAL.mute, 5, a2);
    rightAngle(c, [1, 0], [0, -1], 16, PAL.fg, a2);
    rich(["ρ = 0"], 470, 292, 24, PAL.fg, "left", a2);
    text("kolmé vektory: průmět je nulový, přímka X o Y nic neříká", 470, 324, 17, PAL.fg, "left", "normal", a2);
    rich(["kolmé ≠ nezávislé"], 80, 470, 24, PAL.warn, "left", a3);
    text("Úhel měří jen přímkovou souvislost. Například Y = X² je při souměrném X kolmé na X, a přitom je X plně určeno.", 80, 502, 16, PAL.fg, "left", "normal", a3);
  }
}

// =====================================================================================
// df: tři pozorování 3, 5, 10 jako bod ve 3D; odchylky od průměru leží v rovině (n − 1 = 2 rozměry)
// =====================================================================================
export const dfScenes = [
  {title: "Tři pozorování jsou jeden bod", cap: "Hodnoty 3, 5 a 10 jsou souřadnice jednoho vektoru y ve třech rozměrech, jedna osa na každé pozorování.", dur: 8},
  {title: "Průměr je kolmý průmět", cap: "Přímka stejných hodnot (1, 1, 1): nejbližší bod k y na ní je průměr, tedy bod (6, 6, 6). Spojnice je kolmá.", dur: 9},
  {title: "Odchylky leží v rovině", cap: "Vektor odchylek d = y − x̄·1 je kolmý na směr jedniček, proto leží v rovině a ta má jen n − 1 = 2 rozměry.", dur: 10},
  {title: "Pohled kolmo na rovinu", cap: "Natočíme pohled, aby rovina ležela v obrazovce. Tři osy pozorování se promítnou do tří paprsků po 120°.", dur: 10},
  {title: "Proč se dělí n − 1", cap: "Mnoho výběrů z normálního rozdělení: průměrná druhá mocnina délky odchylek je 2 σ², tedy (n − 1) σ², ne 3 σ².", dur: 12}
];

// pseudonáhodná čísla se pevným základem (stejný obrázek při každém načtení)
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cloud = (() => {
  const r = rng(77), nrm = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const e1 = [1 / Math.SQRT2, -1 / Math.SQRT2, 0], e2 = [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)];
  return Array.from({length: 240}, () => {
    const z = [nrm(), nrm(), nrm()], m = (z[0] + z[1] + z[2]) / 3, d = z.map((v) => v - m);
    return {u: d[0] * e1[0] + d[1] * e1[1], v: d[0] * e2[0] + d[1] * e2[1] + d[2] * e2[2], q: d[0] * d[0] + d[1] * d[1] + d[2] * d[2]};
  });
})();
const cloudMean = cloud.reduce((s, p) => s + p.q, 0) / cloud.length;

export function dfDraw(K, scene, t, P) {
  const {text, rich, line, arrow, rightAngle, poly, unit, ctx} = K;
  const Tg = [5, 5, 5], c3 = [6, 6, 6], y3 = [3, 5, 10];
  const e1 = [1 / Math.SQRT2, -1 / Math.SQRT2, 0], e2 = [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)];
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cam = {az: 0.55 + 0.5 * (scene <= 2 ? t : 1), el: 0.5, k: 23, ox: 480, oy: 330};
  const A = (p) => project3([p[0] - Tg[0], p[1] - Tg[1], p[2] - Tg[2]], cam);
  const kB = 24, cB = [480, 318];
  const B = (p) => { const q = [p[0] - c3[0], p[1] - c3[1], p[2] - c3[2]]; return [cB[0] + dot3(q, e1) * kB, cB[1] - dot3(q, e2) * kB]; };
  const lam = scene === 3 ? seg(t, 0.2, 0.7) : scene >= 4 ? 1 : 0;
  const pos = (p) => lerp2(A(p), B(p), lam);

  const O3 = [0, 0, 0];
  const axisEnd = [[10.5, 0, 0], [0, 10.5, 0], [0, 0, 10.5]];
  const names = ["1. pozorování", "2. pozorování", "3. pozorování"];
  const axA = scene === 3 ? 1 - seg(t, 0.1, 0.3) * 0.0 : 1;

  if (scene <= 3) {
    // osy pozorování
    axisEnd.forEach((e, i) => {
      const a = pos(O3), b = pos(e);
      arrow(a, b, PAL.axis, 2, 1, null, scene === 4 ? 0 : 1);
      rich([names[i]], b[0] + (i === 0 ? 8 : i === 1 ? 8 : 6), b[1] + (i === 2 ? -8 : 14), 14, PAL.mute, "left", axA);
    });
  }
  const pO = pos(O3), pY = pos(y3), pC = pos(c3);

  if (scene === 0) {
    arrow(pO, pY, PAL.fg, 3.5, P(0, 0.25, 0.7));
    rich(vm("{y} = (3, 5, 10)"), pY[0] + 12, pY[1] - 6, 20, PAL.fg, "left", P(0, 0.6, 0.8));
    ctx.save(); ctx.fillStyle = PAL.fg; ctx.beginPath(); ctx.arc(pO[0], pO[1], 4, 0, 7); ctx.fill(); ctx.restore();
    text("tři pozorování = tři souřadnice", 920, 500, 16, PAL.mute, "right", "normal", P(0, 0.7, 0.9));
  } else if (scene <= 3) {
    arrow(pO, pY, PAL.fg, 2, 1, null, scene === 1 ? 1 : 0.55);
    // přímka jedniček
    line(pO[0], pO[1], pos([11, 11, 11])[0], pos([11, 11, 11])[1], PAL.axis, 1.5, [4, 5], P(1, 0, 0.2) * (scene === 3 ? 1 - lam : 1));
    text("směr 1 = (1, 1, 1)", pos([10.5, 10.5, 10.5])[0] + 10, pos([10.5, 10.5, 10.5])[1] + 4, 14, PAL.mute, "left", "normal", P(1, 0.1, 0.25) * (scene === 3 ? 1 - lam : 1));
    const fa = P(1, 0.3, 0.6);
    ctx.save(); ctx.globalAlpha = fa; ctx.fillStyle = PAL.blue; ctx.beginPath(); ctx.arc(pC[0], pC[1], 6, 0, 7); ctx.fill(); ctx.restore();
    rich(vm("x̄·{1} = (6, 6, 6)"), pC[0] - 14, pC[1] + 26, 17, PAL.blue, "right", fa * (scene === 3 ? 1 - lam : 1));
    if (scene >= 2) {
      // rovina kolmá na (1, 1, 1) procházející bodem x̄·1
      const corners = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => c3.map((v, i) => v + 7 * a * e1[i] + 7 * b * e2[i]));
      const pa = scene === 2 ? P(2, 0, 0.3) : 1 - lam;
      poly(corners.map(pos), PAL.blue, 0.1 * pa, PAL.blue, 0.55 * pa);
      text("rovina kolmá na 1: dimenze n − 1 = 2", 920, 500, 16, PAL.blue, "right", "normal", pa * (scene === 2 ? P(2, 0.2, 0.4) : 1));
    }
    if (scene === 1) {
      line(pY[0], pY[1], pC[0], pC[1], PAL.fg, 2, [6, 5], P(1, 0.45, 0.7));
      rightAngle(pC, unit(pC, pos([5, 5, 5])), unit(pC, pY), 12, PAL.fg, P(1, 0.65, 0.8));
      text("nejkratší vzdálenost = kolmice", 920, 500, 16, PAL.mute, "right", "normal", P(1, 0.7, 0.9));
    }
    if (scene >= 2) {
      arrow(pC, pY, PAL.accent, 4, scene === 2 ? P(2, 0.3, 0.7) : 1);
      rich(vm("{d} = {y} − x̄·{1} = (−3, −1, 4)"), pY[0] + 12, pY[1] - 8, 18, PAL.accent, "left", scene === 2 ? P(2, 0.6, 0.8) : 1);
      rich(["Σ ", "d", "_i", "~ = 0"], pC[0] - 14, pC[1] - 14, 16, PAL.fg, "right", scene === 2 ? P(2, 0.75, 0.9) : 1);
    }
    if (scene === 3) {
      const ra = seg(t, 0.7, 0.9);
      text("odchylky vidíme ve skutečné velikosti, d leží v rovině", 920, 500, 16, PAL.mute, "right", "normal", ra);
    }
  } else {
    // scéna 4: oblak výběrů v rovině (větší měřítko než u os)
    const kC = 62;
    const a = P(4, 0.05, 0.3);
    cloud.forEach((p, i) => {
      const al = a * seg(t, 0.05 + i / cloud.length * 0.25, 0.1 + i / cloud.length * 0.25);
      ctx.save(); ctx.globalAlpha = 0.65 * al; ctx.fillStyle = PAL.axis; ctx.beginPath();
      ctx.arc(cB[0] + p.u * kC, cB[1] - p.v * kC, 3.2, 0, 7); ctx.fill(); ctx.restore();
    });
    // kružnice o poloměru √2
    ctx.save(); ctx.globalAlpha = P(4, 0.5, 0.7); ctx.strokeStyle = PAL.accent; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.arc(cB[0], cB[1], Math.SQRT2 * kC, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = PAL.fg; ctx.beginPath(); ctx.arc(cB[0], cB[1], 4, 0, 7); ctx.fill(); ctx.restore();
    rich(["průměrná druhá mocnina délky odchylek = " + f2(cloudMean)], 480, 140, 22, PAL.accent, "center", P(4, 0.6, 0.78));
    text("n − 1 = 2, nikoli n = 3: odchylky mají jen dva rozměry volnosti", 480, 176, 17, PAL.fg, "center", "normal", P(4, 0.72, 0.9));
    text("Proto se druhá mocnina délky dělí n − 1 a výběrový rozptyl je nevychýlený.", 480, 506, 17, PAL.mute, "center", "normal", P(4, 0.85, 1));
  }
}

// =====================================================================================
// sum: kolmé vektory délky σ = 1; součet a průměr
// =====================================================================================
export const sumScenes = [
  {title: "Nezávislé veličiny jsou kolmé vektory", cap: "Tři nekorelované veličiny se směrodatnou odchylkou σ: tři navzájem kolmé vektory stejné délky, hrany krychle.", dur: 8},
  {title: "Součet je úhlopříčka", cap: "Pythagorova věta dvakrát: nejdřív úhlopříčka podstavy √2 σ, potom prostorová úhlopříčka √3 σ.", dur: 11},
  {title: "Součet n veličin roste jen jako √n", cap: "Kdyby vektory mířily stejným směrem, součet by měl délku nσ. Kolmé vektory dávají jen σ√n.", dur: 11},
  {title: "Průměr je zkrácený součet", cap: "Průměr tří veličin je součet vydělený třemi: úhlopříčka zkrácená na třetinu, délky σ/√3, tedy kratší než jedna veličina.", dur: 10},
  {title: "Čtyřikrát přesnější průměr", cap: "Délka průměru σ/√n klesá pomalu: čtvrtinu směrodatné odchylky dostaneme až u šestnácti veličin.", dur: 10}
];

export function sumDraw(K, scene, t, P) {
  const {text, rich, line, arrow, ctx} = K;
  const cam = {az: 0.75 + 0.3 * t, el: 0.5, k: 185, ox: 480, oy: 335};
  const T = [0.5, 0.5, 0.5];
  const pr = (p) => project3([p[0] - T[0], p[1] - T[1], p[2] - T[2]], cam);
  const V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], O3 = [0, 0, 0];
  const corners = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]];

  const cube = (al) => edges.forEach(([a, b]) => { const p = pr(corners[a]), q = pr(corners[b]); line(p[0], p[1], q[0], q[1], PAL.axis, 1.4, null, al * 0.75); });

  // pomocný graf v pixelech
  const chart = (x0, y0, x1, y1, xmax, ymax, xt, yt, xl, yl) => {
    const X = (v) => lerp(x0, x1, v / xmax), Yv = (v) => lerp(y1, y0, v / ymax);
    line(x0, y1, x1, y1, PAL.axis, 2); line(x0, y1, x0, y0, PAL.axis, 2);
    xt.forEach((v) => { line(X(v), y1, X(v), y1 + 5, PAL.axis, 2); text(String(v), X(v), y1 + 22, 14, PAL.mute, "center"); });
    yt.forEach((v) => { line(x0 - 5, Yv(v), x0, Yv(v), PAL.axis, 2); line(x0, Yv(v), x1, Yv(v), PAL.grid, 1); text(String(v).replace(".", ","), x0 - 10, Yv(v) + 5, 14, PAL.mute, "right"); });
    text(xl, x1, y1 + 44, 15, PAL.mute, "right"); text(yl, x0 + 6, y0 - 10, 15, PAL.mute, "left");
    return {X, Yv};
  };

  if (scene === 0) {
    cube(0.9 * P(0, 0, 0.2));
    V.forEach((v, i) => {
      arrow(pr(O3), pr(v), PAL.blue, 5, P(0, 0.1 + i * 0.18, 0.35 + i * 0.18));
      const q = pr(v);
      rich(["X", "_" + (i + 1)], q[0] + 12, q[1] + 6, 22, PAL.blue, "left", P(0, 0.3 + i * 0.18, 0.5 + i * 0.18));
    });
    text("každý vektor má délku σ (zde 1)", 920, 480, 16, PAL.mute, "right", "normal", P(0, 0.7, 0.9));
    text("pravé úhly = nulová korelace", 920, 504, 16, PAL.mute, "right", "normal", P(0, 0.8, 0.95));
    return;
  }
  if (scene === 1) {
    cube(0.5);
    V.forEach((v) => arrow(pr(O3), pr(v), PAL.blue, 3.5, 1, null, 0.7));
    const b = pr([1, 1, 0]), s = pr([1, 1, 1]), o = pr(O3);
    line(o[0], o[1], b[0], b[1], PAL.mute, 2.5, [6, 5], P(1, 0.1, 0.3));
    rich(["√2 σ"], (o[0] + b[0]) / 2 - 12, (o[1] + b[1]) / 2 + 26, 18, PAL.mute, "right", P(1, 0.25, 0.4));
    line(b[0], b[1], s[0], s[1], PAL.mute, 2.5, [6, 5], P(1, 0.35, 0.5));
    arrow(o, s, PAL.accent, 6, P(1, 0.5, 0.8));
    rich(["√3 σ"], (o[0] + s[0]) / 2 - 12, (o[1] + s[1]) / 2 - 12, 24, PAL.accent, "right", P(1, 0.75, 0.9));
    rich(["σ", "_součet", " = σ√3 ≈ 1,73 σ,   ne 3 σ"], 480, 140, 22, PAL.fg, "center", P(1, 0.8, 0.95));
    return;
  }
  if (scene === 2) {
    const {X, Yv} = chart(140, 150, 860, 450, 16, 16, [0, 4, 8, 12, 16], [0, 4, 8, 12, 16], "počet veličin n", "délka součtu (v násobcích σ)");
    const p = P(2, 0.1, 0.55);
    const ns = Array.from({length: 161}, (_, i) => i / 10 * p * 1);
    // rovnoběžné vektory: nσ
    line(X(0), Yv(0), X(16 * p), Yv(16 * p), PAL.mute, 2.5, [7, 5]);
    // kolmé vektory: σ√n
    ctx.save(); ctx.strokeStyle = PAL.blue; ctx.lineWidth = 3.5; ctx.beginPath();
    ns.forEach((v, i) => { const x = X(Math.min(v * 16 / 16, 16)), y = Yv(Math.sqrt(Math.min(v, 16))); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
    text("rovnoběžné vektory: nσ", X(7.6), Yv(13.4), 17, PAL.mute, "left", "normal", P(2, 0.35, 0.55));
    rich(["kolmé vektory: σ", "√n"], X(10), Yv(5.1), 19, PAL.blue, "left", P(2, 0.4, 0.6));
    const a2 = P(2, 0.62, 0.85);
    [[3, "3 veličiny: 3 σ proti 1,73 σ"], [9, "9 veličin: 9 σ proti 3 σ"]].forEach(([n, lab], i) => {
      const xs = X(n);
      ctx.save(); ctx.globalAlpha = a2; ctx.fillStyle = PAL.mute; ctx.beginPath(); ctx.arc(xs, Yv(n), 5, 0, 7); ctx.fill(); ctx.fillStyle = PAL.blue; ctx.beginPath(); ctx.arc(xs, Yv(Math.sqrt(n)), 6, 0, 7); ctx.fill(); ctx.restore();
      text(lab, xs + 12, Yv(n) + 24, 15, PAL.fg, "left", "normal", a2 * (i === 0 ? 1 : P(2, 0.75, 0.9)));
    });
    return;
  }
  if (scene === 3) {
    cube(0.5);
    const o = pr(O3), s = pr([1, 1, 1]), m = pr([1 / 3, 1 / 3, 1 / 3]);
    arrow(o, pr(V[0]), PAL.mute, 4, 1, null, 0.9);
    rich(["jedna veličina, délka σ"], pr(V[0])[0] + 12, pr(V[0])[1] - 6, 16, PAL.mute, "left", P(3, 0.1, 0.25));
    line(o[0], o[1], s[0], s[1], PAL.axis, 2.5, [6, 5], 0.8);
    rich(["součet, délka √3 σ"], s[0] - 10, s[1] - 12, 16, PAL.mute, "right", P(3, 0.1, 0.25));
    arrow(o, m, PAL.accent, 6, P(3, 0.3, 0.65));
    rich(["průměr, délka σ/√3 ≈ 0,58 σ"], m[0] - 14, m[1] + 6, 18, PAL.accent, "right", P(3, 0.6, 0.85));
    text("průměr je součet děleno 3", 920, 504, 16, PAL.mute, "right", "normal", P(3, 0.75, 0.95));
    return;
  }
  // scéna 4: sloupce σ/√n
  {
    const {X, Yv} = chart(140, 150, 860, 450, 16, 1, [0, 4, 8, 12, 16], [0, 0.25, 0.5, 0.75, 1], "počet veličin n", "délka průměru (v násobcích σ)");
    const data = [[1, 1], [2, 0.7071], [4, 0.5], [9, 1 / 3], [16, 0.25]];
    data.forEach(([n, v], i) => {
      const a = P(4, 0.1 + i * 0.12, 0.3 + i * 0.12), w = 26;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = n === 16 || n === 4 ? PAL.accent : PAL.blue; ctx.fillRect(X(n) - w / 2, Yv(v * a), w, Yv(0) - Yv(v * a)); ctx.restore();
      text(f2(v).replace(",00", ""), X(n), Yv(v) - 8, 15, PAL.fg, "center", "normal", a);
      text("n = " + n, X(n), Yv(0) + 40, 14, PAL.mute, "center", "normal", a);
    });
    rich(["čtyřikrát přesnější průměr = 16× víc veličin"], 480, 140, 22, PAL.accent, "center", P(4, 0.7, 0.9));
  }
}
