// Sféra z-skórů čtyř hodnot: vyprávěcí animace a ukázka s bodem, kterým se dá pohybovat.
//   import {sphereScenes, sphereDraw, sphereExplorer} from "../assets/scene-sfera.js"
//
// Čtyři z-skóry se zapíší třemi čísly (a, b, c) s a² + b² + c² = 1:
//   z = a·(1, 1, −1, −1) + b·(1, −1, 1, −1) + c·(1, −1, −1, 1)
// šikmost je 6abc, špičatost 1 + 4(a²b² + a²c² + b²c²).

import {PAL, seg, project3, makeKit} from "./scenes.js";
import {C} from "./jhrules.js";

const MAX_SKEW = 2 / Math.sqrt(3);

export const zFour = ([a, b, c]) => [a + b + c, a - b - c, -a + b - c, -a - b + c];
export const skewFour = ([a, b, c]) => 6 * a * b * c;
export const kurtFour = ([a, b, c]) => 1 + 4 * (a * a * b * b + a * a * c * c + b * b * c * c);
export const direction = (u, v) => {
  const U = u * Math.PI / 180, V = v * Math.PI / 180;
  return [Math.cos(V) * Math.cos(U), Math.cos(V) * Math.sin(U), Math.sin(V)];
};

const normalize = (p) => { const l = Math.hypot(...p) || 1; return p.map((v) => v / l); };
const lerp = (a, b, t) => a + (b - a) * t;
const fix = (v, d = 2) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace(".", ",").replace("-", "−");

// směr k pozorovateli v projekci project3 (kladná hloubka = přivrácená strana)
const toViewer = (cam) => [-Math.sin(cam.az) * Math.cos(cam.el), -Math.cos(cam.az) * Math.cos(cam.el), Math.sin(cam.el)];
const depth = (p, cam) => toViewer(cam).reduce((s, v, i) => s + v * p[i], 0);

// barva z libovolného zápisu CSS na trojici RGB
function rgb(color) {
  const cv = document.createElement("canvas"); cv.width = cv.height = 1;
  const x = cv.getContext("2d"); x.fillStyle = color; x.fillRect(0, 0, 1, 1);
  return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3);
}
const blend = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// obarvená sféra po bodech: mode "skew" (modrá – neutrální – oranžová) nebo "kurt" (neutrální – oranžová)
const buffers = new Map();
function sphereImage(size, cam, mode, amount) {
  let cv = buffers.get(size);
  if (!cv) { cv = document.createElement("canvas"); cv.width = cv.height = size; buffers.set(size, cv); }
  const ctx = cv.getContext("2d"), img = ctx.createImageData(size, size), px = img.data;
  const bg = rgb(C.bg), blue = rgb(C.primary), accent = rgb(C.accent), base = blend(bg, rgb(C.contextLight), 0.45);
  const s = Math.sin(cam.az), c = Math.cos(cam.az), se = Math.sin(cam.el), ce = Math.cos(cam.el);
  const ex = [c, -s, 0], ey = [s * se, c * se, ce], ez = toViewer(cam);
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const u = (i + 0.5) / size * 2 - 1, w = 1 - (j + 0.5) / size * 2, r2 = u * u + w * w;
      if (r2 > 1) continue;
      const h = Math.sqrt(1 - r2), p = [0, 1, 2].map((k) => u * ex[k] + w * ey[k] + h * ez[k]);
      let col = base;
      if (mode === "skew") { const t = skewFour(p) / MAX_SKEW; col = blend(base, t > 0 ? accent : blue, Math.min(Math.abs(t), 1) * amount); }
      if (mode === "kurt") col = blend(base, accent, Math.min((kurtFour(p) - 1) / (4 / 3), 1) * amount);
      col = blend(bg, col, 0.65 + 0.35 * h);   // lehké stínování k okraji, aby byla vidět koule
      const k = 4 * (j * size + i);
      px[k] = col[0]; px[k + 1] = col[1]; px[k + 2] = col[2]; px[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

// význačné body: rohy (jedna hodnota stranou), osy (dvě a dvě), středy hran (dvě stejné uprostřed)
const signs = [-1, 1];
const corners = signs.flatMap((i) => signs.flatMap((j) => signs.map((k) => normalize([i, j, k]))));
const poles = [0, 1, 2].flatMap((k) => signs.map((s) => [0, 1, 2].map((i) => (i === k ? s : 0))));
const edges = [[0, 1], [0, 2], [1, 2]].flatMap(([i, j]) => signs.flatMap((s) => signs.map((r) => normalize([0, 1, 2].map((k) => (k === i ? s : k === j ? r : 0))))));

function drawSphere(K, cam, o) {
  const {ctx, line, dot, text} = K, {cx, cy, R} = o;
  const view = {az: cam.az, el: cam.el, k: R, ox: cx, oy: cy};
  const pr = (p) => project3(p, view);
  ctx.save(); ctx.globalAlpha = o.alpha ?? 1; ctx.imageSmoothingEnabled = true;
  ctx.drawImage(sphereImage(o.pixels || 300, cam, o.mode, o.amount ?? 1), cx - R, cy - R, 2 * R, 2 * R);
  ctx.strokeStyle = C.context; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); ctx.restore();
  // tři hlavní kružnice a·b·c = 0: na nich jsou data souměrná
  if (o.circles) {
    [0, 1, 2].forEach((k) => {
      for (let n = 0; n < 90; n++) {
        const point = (m) => { const f = m * Math.PI / 45, q = [Math.cos(f), Math.sin(f)]; return [0, 1, 2].map((i) => (i === k ? 0 : q[i > k ? i - 1 : i])); };
        const a = point(n), b = point(n + 1);
        if (depth(a, cam) > 0) { const A = pr(a), B = pr(b); line(A[0], A[1], B[0], B[1], PAL.fg, 1.4, null, 0.55 * o.circles); }
      }
    });
  }
  // osy a, b, c
  ["a", "b", "c"].forEach((name, k) => {
    const q = [0, 0, 0]; q[k] = 1;
    if (depth(q, cam) > -0.15) {
      const A = pr(q), B = pr(q.map((v) => v * 1.2));
      line(A[0], A[1], B[0], B[1], PAL.mute, 2);
      text(name, B[0] + (B[0] - A[0]) * 0.5, B[1] + (B[1] - A[1]) * 0.5 + 5, 18, PAL.mute, "center");
    }
  });
  const marks = (list, alpha, color, r) => { if (alpha > 0) list.forEach((p) => { if (depth(p, cam) > 0.05) { const A = pr(p); dot(A[0], A[1], color(p), alpha, r); } }); };
  marks(corners, o.corners || 0, (p) => (skewFour(p) > 0 ? C.accent : C.primary), 6.5);
  marks(poles, o.poles || 0, () => C.bg, 6);
  marks(edges, o.edges || 0, () => C.context, 5);
  if (o.point) {
    const A = pr(o.point);
    if (depth(o.point, cam) >= -0.02) dot(A[0], A[1], PAL.accent, 1, 10);
    else { ctx.save(); ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(A[0], A[1], 10, 0, 7); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(A[0], A[1], 14, 0, 7); ctx.stroke(); ctx.restore();
  }
}

// čtyři z-skóry jako sloupky kolem nuly
function drawBars(K, z, x0, y0, step, scale, alpha = 1) {
  const {line, text, ctx} = K;
  line(x0 - 25, y0, x0 + 3 * step + 25, y0, PAL.axis, 1.5, null, alpha);
  z.forEach((v, i) => {
    const x = x0 + i * step;
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = v >= 0 ? C.accent : C.primary; ctx.fillRect(x - 13, Math.min(y0, y0 - v * scale), 26, Math.abs(v * scale)); ctx.restore();
    text(fix(v), x, v >= 0 ? y0 - v * scale - 8 : y0 - v * scale + 20, 15, PAL.fg, "center", "normal", alpha);
    text(String(i + 1), x, y0 + 2 * scale + 22, 14, PAL.mute, "center", "normal", alpha);
  });
}

export const sphereScenes = [
  {title: "Tři vzory pro čtyři hodnoty", cap: "Z-skóry čtyř hodnot se dají složit ze tří vzorů, které se sečtou na nulu.", dur: 10},
  {title: "Všechny tvary tvoří sféru", cap: "Délka z je pevná, proto a² + b² + c² = 1. Každý bod koule je jeden tvar dat.", dur: 12},
  {title: "Obarvení šikmostí", cap: "Oranžová kladná, modrá záporná. Na třech vyznačených kružnicích jsou data souměrná.", dur: 12},
  {title: "Rohy: jedna hodnota stranou", cap: "Osm rohů má největší šikmost i špičatost: tři hodnoty stejné a jedna daleko.", dur: 12},
  {title: "Osy: dvě a dvě", cap: "Barva teď ukazuje špičatost. Na šesti koncích os je nejmenší, rovna jedné.", dur: 12},
  {title: "Mezi nimi: dvě stejné uprostřed", cap: "Dvanáct bodů uprostřed mezi osami: souměrná data se špičatostí 2.", dur: 12}
];

const angles = (az, el) => ({az: az * Math.PI / 180, el: el * Math.PI / 180});
// plynulý přechod po sféře mezi zadanými body
const along = (points, t) => {
  const u = Math.min(t, 0.9999) * (points.length - 1), i = Math.floor(u), m = seg(u - i, 0.15, 0.75);
  return normalize(points[i].map((v, k) => lerp(v, points[i + 1][k], m)));
};

export function sphereDraw(K, scene, t, P) {
  const {text} = K;
  if (scene === 0) {
    const patterns = [["a", [1, 1, -1, -1]], ["b", [1, -1, 1, -1]], ["c", [1, -1, -1, 1]]];
    patterns.forEach(([name, p], j) => {
      const x = 120 + j * 300, a = P(0, 0.08 + 0.2 * j, 0.25 + 0.2 * j);
      text("vzor " + name, x + 75, 170, 22, PAL.fg, "center", "600", a);
      drawBars(K, p, x, 300, 50, 55, a);
      text("(" + p.map((v) => fix(v, 0)).join("; ") + ")", x + 75, 462, 18, PAL.mute, "center", "normal", a);
    });
    text("z = a · vzor a + b · vzor b + c · vzor c", 480, 515, 22, PAL.accent, "center", "600", P(0, 0.7, 0.85));
    return;
  }

  let cam = angles(210, 22), point, mode = null, extra = {};
  if (scene === 1) {
    cam = angles(190 + 45 * t, 22);
    point = along([direction(10, 10), direction(60, 55), direction(95, 5), direction(45, -30), direction(30, 25)], t);
  }
  if (scene === 2) {
    cam = angles(235 - 30 * seg(t, 0, 1), 22); mode = "skew";
    extra = {amount: P(2, 0.05, 0.3), circles: P(2, 0.3, 0.5)};
    point = along([direction(30, 25), direction(45, 0), direction(60, -30), direction(90, -10), direction(30, 25)], t);
  }
  if (scene === 3) {
    cam = angles(225 + 8 * Math.sin(2 * Math.PI * t), 14); mode = "skew";
    extra = {circles: 0.7, corners: P(3, 0, 0.15)};
    point = along([direction(30, 25), normalize([1, 1, 1]), normalize([1, 1, -1]), normalize([1, 1, 1])], t);
  }
  if (scene === 4) {
    cam = angles(225 + 20 * Math.sin(2 * Math.PI * t), 24); mode = "kurt";
    extra = {amount: P(4, 0, 0.2), circles: 0.5, poles: P(4, 0.1, 0.25)};
    point = along([normalize([1, 1, 1]), [1, 0, 0], [0, 1, 0], [0, 0, 1]], t);
  }
  if (scene === 5) {
    cam = angles(225 + 20 * Math.sin(2 * Math.PI * t), 24); mode = "kurt";
    extra = {circles: 0.5, poles: 1, edges: P(5, 0.05, 0.2), corners: P(5, 0.7, 0.85)};
    point = along([[0, 0, 1], normalize([1, 0, 1]), normalize([1, 1, 0]), normalize([0, 1, 1])], t);
  }
  drawSphere(K, cam, {cx: 300, cy: 325, R: 180, mode, point, ...extra});

  const z = zFour(point), x = 590;
  text("čtyři z-skóry zvoleného bodu", x, 130, 17, PAL.mute);
  drawBars(K, z, 640, 262, 80, 56);
  const [a, b, c] = point;
  text("a = " + fix(a) + ",  b = " + fix(b) + ",  c = " + fix(c), x, 420, 18, PAL.fg);
  if (scene === 1) text("a² + b² + c² = 1", x, 452, 20, PAL.accent, "left", "600");
  if (scene >= 2) {
    text("šikmost g₁ = 6abc = " + fix(skewFour(point)), x, 454, 20, scene < 4 ? PAL.accent : PAL.fg, "left", scene < 4 ? "600" : "normal");
    text("špičatost b₂ = " + fix(kurtFour(point)), x, 486, 20, scene >= 3 ? PAL.accent : PAL.fg, "left", scene >= 4 ? "600" : "normal");
  }
  if (scene === 5) text("8 rohů, 6 konců os, 12 bodů mezi nimi", x, 520, 16, PAL.mute, "left", "normal", P(5, 0.75, 0.9));
}

// natočení pohledu v ukázce přetrvá i po překreslení buňky (posunu posuvníku)
const explorerView = {az: 215, el: 22};

// sféra s jedním bodem; tažením myší nebo prstem se otáčí
export function sphereExplorer({point, mode, size}) {
  const W = 400, H = 400;
  const cv = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = `width:${size}px;max-width:100%;height:auto;display:block;cursor:grab;touch-action:none;`;
  const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
  const kit = makeKit(ctx, getComputedStyle(document.body).fontFamily || "Arial, sans-serif");
  const render = () => {
    ctx.clearRect(0, 0, W, H);
    drawSphere(kit, angles(explorerView.az, explorerView.el), {cx: 200, cy: 200, R: 155, mode, circles: 0.8, corners: 1, poles: 1, edges: 1, point});
  };
  let last = null;
  cv.onpointerdown = (e) => { last = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
  cv.onpointerup = () => { last = null; };
  cv.onpointermove = (e) => {
    if (!last) return;
    explorerView.az += (e.clientX - last[0]) * 0.5;
    explorerView.el = Math.max(-85, Math.min(85, explorerView.el + (e.clientY - last[1]) * 0.4));
    last = [e.clientX, e.clientY];
    render();
  };
  render();
  return cv;
}
