// Přehrávač vyprávěcích animací po scénách (plátno 960 × 540, popisek, tlačítka Zpět / Pauza / Další a tečky).
// Barvy se berou z palety JHRules (assets/jhrules.js), takže animace sedí v obou režimech knihy.
//
// Použití v OJS buňce kapitoly (cesta je relativní k souboru kapitoly):
//   import {scenePlayer} from "../assets/scenes.js"
//   scenePlayer({scenes: [{title, cap, dur}], draw: (kit, scene, t, P) => {...}, invalidation})
// draw dostane sadu kreslicích pomůcek `kit`, číslo scény, čas scény t (0 až 1) a funkci
// P(k, a, b): plynulý náběh 0 → 1 v úseku <a, b> scény k (před scénou 0, po scéně 1).

import {C} from "./jhrules.js";
import {speedButton, speedFactor} from "./anim.js";   // společná rychlost animací v celé knize

export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (t) => t * t * (3 - 2 * t);
export const seg = (t, a, b) => ease(cl((t - a) / (b - a)));
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
export const mix = (a, b, t) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};
export const f2 = (v) => v.toFixed(2).replace(".", ",");
export const f2z = (v) => f2(Math.abs(v) < 5e-9 ? 0 : v);

// paleta scén: modrá a šedá, akcent jen na jednu klíčovou veličinu
export const PAL = {
  fg: C.text, mute: C.context, grid: C.grid, axis: C.contextLight,
  blue: C.primary, accent: C.accent, warn: C.warning,
  g: [C.text, C.context, C.contextLight]
};

const MATH = 'Georgia, "Times New Roman", serif';

// sada kreslicích pomůcek nad jedním plátnem
export function makeKit(ctx, SANS) {
  const text = (s, x, y, size, col, al = "left", w = "normal", alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${w} ${size}px ${SANS}`; ctx.fillStyle = col; ctx.textAlign = al;
    ctx.fillText(s, x, y); ctx.restore();
  };
  // '_x' = dolní index, '~x' = rovný text, '*x' = stojatá tučná (vektor, matice), jinak kurzíva (skalár)
  const rich = (parts, x, y, size, col, al = "left", alpha = 1) => {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = col; ctx.textAlign = "left";
    const it = parts.map((p) => {
      const sub = p[0] === "_", sans = p[0] === "~", bold = p[0] === "*", s = (sub || sans || bold) ? p.slice(1) : p, sz = sub ? size * 0.68 : size;
      ctx.font = bold ? `600 ${size}px ${SANS}` : sans ? `normal ${size}px ${SANS}` : (sub ? "normal " : "italic ") + sz + "px " + MATH;
      return {s, sub, f: ctx.font, w: ctx.measureText(s).width};
    });
    const tw = it.reduce((a, i) => a + i.w, 0);
    let cx = al === "center" ? x - tw / 2 : al === "right" ? x - tw : x;
    it.forEach((i) => { ctx.font = i.f; ctx.fillText(i.s, cx, y + (i.sub ? size * 0.2 : 0)); cx += i.w; });
    ctx.restore();
  };
  const line = (x1, y1, x2, y2, col, w = 2, dash = null, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  };
  const arrow = (a, b, col, w, f = 1, dash = null, alpha = 1) => {
    if (f <= 0 || Math.hypot(b[0] - a[0], b[1] - a[1]) < 4) return;
    const x2 = a[0] + (b[0] - a[0]) * f, y2 = a[1] + (b[1] - a[1]) * f;
    line(a[0], a[1], x2, y2, col, w, dash, alpha);
    const an = Math.atan2(y2 - a[1], x2 - a[0]), hl = 12;
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(an - 0.4), y2 - hl * Math.sin(an - 0.4));
    ctx.lineTo(x2 - hl * Math.cos(an + 0.4), y2 - hl * Math.sin(an + 0.4));
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  const dot = (x, y, col, alpha = 1, r = 6.5) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.strokeStyle = PAL.fg; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  };
  const rightAngle = (p, u, v, r = 12, col = PAL.fg, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
    ctx.moveTo(p[0] + u[0] * r, p[1] + u[1] * r);
    ctx.lineTo(p[0] + (u[0] + v[0]) * r, p[1] + (u[1] + v[1]) * r);
    ctx.lineTo(p[0] + v[0] * r, p[1] + v[1] * r); ctx.stroke(); ctx.restore();
  };
  const poly = (pts, fill, fa, stroke, sa, w = 1.5) => {
    ctx.save(); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    ctx.globalAlpha = fa; ctx.fillStyle = fill; ctx.fill();
    ctx.globalAlpha = sa; ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); ctx.restore();
  };
  const arc = (cx, cy, r, a0, a1, col, w = 1.8, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = w;
    ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1, a1 < a0); ctx.stroke(); ctx.restore();
  };
  // matice (nebo sloupcový vektor) s čísly v závorkách; (x, y) je levý horní roh, vrací šířku a výšku
  const matrix = (rows, x, y, size = 15, col = PAL.fg, alpha = 1, d = 2) => {
    if (alpha <= 0) return {w: 0, h: 0};
    const fm = (v) => (typeof v === "number" ? v.toFixed(d).replace(".", ",").replace("-", "−") : String(v));
    ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${size}px ${SANS}`; ctx.fillStyle = col; ctx.textAlign = "right";
    const nc = rows[0].length, gap = 12, pad = 8;
    const cw = Array.from({length: nc}, (_, j) => Math.max(...rows.map((r) => ctx.measureText(fm(r[j])).width)));
    const rh = size * 1.4, w = cw.reduce((a, b) => a + b, 0) + gap * (nc - 1) + 2 * pad, h = rows.length * rh + 4;
    rows.forEach((r, i) => { let cx = x + pad; r.forEach((v, j) => { cx += cw[j]; ctx.fillText(fm(v), cx, y + (i + 1) * rh - 4); cx += gap; }); });
    ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + 6, y + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w - 6, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - 6, y + h); ctx.stroke();
    ctx.restore();
    return {w, h};
  };
  const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return {ctx, text, rich, line, arrow, dot, rightAngle, poly, arc, matrix, unit, mid};
}

// vm("{c} = ({B}ᵀ{B})⁻¹ {B}ᵀ{y}") rozdělí řetězec na části pro rich(): text ve složených závorkách je vektor nebo matice
// (stojatá tučná), ostatní písmena jsou skalár (kurzíva), zbytek (čísla, znaky, mezery) je rovný text.
export function vm(str) {
  const parts = []; let kind = null, buf = "", bold = false;
  const flush = () => { if (buf) parts.push((kind === "b" ? "*" : kind === "p" ? "~" : "") + buf); buf = ""; };
  for (const ch of str) {
    if (ch === "{") { flush(); bold = true; continue; }
    if (ch === "}") { flush(); bold = false; continue; }
    const comb = /[\u0300-\u036f]/.test(ch);
    const k = bold ? "b" : comb ? kind : /[A-Za-z\u0370-\u03ff\u0177\u0233]/.test(ch) ? "i" : "p";
    if (k !== kind) { flush(); kind = k; }
    buf += ch;
  }
  flush();
  return parts;
}

// ortografická projekce 3D bodu: otočení kolem svislé osy (az), sklopení pohledu (el), měřítko k a střed (ox, oy)
export function project3(p, cam) {
  const c = Math.cos(cam.az), s = Math.sin(cam.az);
  const x = p[0] * c - p[1] * s, d = p[0] * s + p[1] * c;
  return [cam.ox + x * cam.k, cam.oy - (p[2] * Math.cos(cam.el) + d * Math.sin(cam.el)) * cam.k];
}

export function scenePlayer({scenes, draw, invalidation, hold = 2.2}) {
  const W = 960, H = 540;
  const root = document.createElement("div");
  const SANS = (typeof getComputedStyle === "function" && getComputedStyle(document.body).fontFamily) || "Arial, sans-serif";
  const cv = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = `width:100%;height:auto;display:block;border:1px solid ${C.contextLight};border-radius:4px;`;
  const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
  const kit = makeKit(ctx, SANS);

  const ctl = document.createElement("div");
  ctl.style.cssText = "display:flex;gap:8px;align-items:center;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  const btnStyle = `font:inherit;font-size:15px;background:transparent;color:${C.text};border:1px solid ${C.contextLight};border-radius:4px;padding:6px 14px;cursor:pointer;`;
  const btn = (label) => {
    const b = document.createElement("button"); b.textContent = label; b.type = "button";
    b.style.cssText = btnStyle;
    return b;
  };
  const prev = btn("◀ Zpět"), play = btn("❚❚ Pauza"), next = btn("Další ▶"), speed = speedButton(btnStyle);
  play.style.cssText += `background:${C.primary};border-color:${C.primary};color:#fff;min-width:110px;`;
  const dots = document.createElement("span"); dots.style.cssText = "display:flex;gap:8px;margin-left:10px;";
  ctl.append(prev, play, next, speed, dots);
  root.append(cv, ctl);

  let scene = 0, el = 0, playing = true, userPaused = false, visible = false, dirty = true, stopped = false, last = performance.now();
  const dur = scenes.map((s) => s.dur);
  const dotEls = scenes.map((s, i) => {
    const d = document.createElement("button"); d.type = "button"; d.title = s.title;
    d.style.cssText = `width:12px;height:12px;border-radius:50%;border:none;padding:0;cursor:pointer;background:${C.contextLight};`;
    d.onclick = () => setScene(i); dots.append(d); return d;
  });
  const upd = () => {
    dotEls.forEach((d, i) => { d.style.background = i === scene ? C.primary : C.contextLight; });
    play.textContent = playing ? "❚❚ Pauza" : (scene === scenes.length - 1 && el >= dur[scene] ? "↻ Znovu" : "▶ Přehrát");
    dirty = true;
  };
  const setScene = (s) => { scene = cl(s, 0, scenes.length - 1); el = 0; upd(); };
  prev.onclick = () => setScene(scene - 1);
  next.onclick = () => setScene(scene + 1);
  play.onclick = () => {
    if (!playing && scene === scenes.length - 1 && el >= dur[scene]) { scene = 0; el = 0; }
    playing = !playing; userPaused = !playing; upd();
  };

  const header = (t) => {
    const a = seg(t, 0, 0.12);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = PAL.blue; ctx.fillRect(40, 24, 44, 4); ctx.restore();
    kit.text(scenes[scene].title, 40, 64, 30, PAL.fg, "left", "600", a);
    kit.text(scenes[scene].cap, 40, 92, 17, PAL.mute, "left", "normal", a);
  };

  const render = () => {
    ctx.clearRect(0, 0, W, H);
    const t = cl(el / dur[scene]);
    const P = (k, a, b) => scene > k ? 1 : scene < k ? 0 : seg(t, a, b);
    header(t);
    draw(kit, scene, t, P, el);
  };

  const tick = (now) => {
    if (stopped) return;
    const dt = Math.min((now - last) / 1000, 0.1); last = now;
    if (playing && visible) {
      el += dt * speedFactor();   // čas scény i pauza mezi scénami (hold) běží podle zvolené rychlosti
      if (el > dur[scene] + hold) {
        if (scene < scenes.length - 1) { scene++; el = 0; upd(); }
        else { playing = false; el = dur[scene]; upd(); }
      }
    }
    if (visible || dirty) { render(); dirty = false; }
    requestAnimationFrame(tick);
  };

  // animace běží jen tehdy, když je vidět (šetří výkon a nebliká mimo obrazovku)
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible && !userPaused) playing = true;
      dirty = true;
    }, {threshold: 0.25}).observe(root);
  } else visible = true;

  if (invalidation) invalidation.then(() => { stopped = true; });
  upd(); render(); requestAnimationFrame(tick);
  // pro ladění: nastaví scénu s a čas t (0 až 1) a animaci zastaví
  root.seek = (s, t = 1) => { scene = cl(s, 0, scenes.length - 1); el = t * dur[scene]; playing = false; userPaused = true; upd(); render(); };
  return root;
}
