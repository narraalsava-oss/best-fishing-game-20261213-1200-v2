// Fish painting: one detailed body plan bent per species — gradient
// flank, scale arcs, stripes / spots / bands, rayed fins, gill curve,
// highlighted eye — plus the special silhouettes (sawfish rostrum,
// whipray disc, knifefish ribbon, mudskipper eyes, threadfin filaments).
// Also the underwater shadow, splash rings and spray particles.
import { rarityOf } from './species-table.js';

function bodyPath(ctx, len, depth) {
  const h = len * depth;
  ctx.beginPath();
  ctx.moveTo(-len * 0.5, 0);                                   // tail joint
  ctx.bezierCurveTo(-len * 0.28, -h * 0.95, len * 0.18, -h, len * 0.42, -h * 0.42);
  ctx.bezierCurveTo(len * 0.52, -h * 0.16, len * 0.52, h * 0.16, len * 0.42, h * 0.42);
  ctx.bezierCurveTo(len * 0.18, h, -len * 0.28, h * 0.95, -len * 0.5, 0);
  ctx.closePath();
}

function tailFin(ctx, len, depth, color, fork) {
  const h = len * depth;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-len * 0.46, 0);
  ctx.quadraticCurveTo(-len * 0.72, -h * (fork ? 1.25 : 0.95), -len * 0.78, -h * (fork ? 1.15 : 0.8));
  ctx.quadraticCurveTo(-len * 0.64, 0, -len * 0.78, h * (fork ? 1.15 : 0.8));
  ctx.quadraticCurveTo(-len * 0.72, h * (fork ? 1.25 : 0.95), -len * 0.46, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,40,50,0.25)';
  ctx.lineWidth = Math.max(1, len * 0.006);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(-len * 0.48, 0);
    ctx.lineTo(-len * 0.74, i * h * 0.42);
    ctx.stroke();
  }
}

function dorsalFin(ctx, len, depth, color) {
  const h = len * depth;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-len * 0.22, -h * 0.82);
  ctx.quadraticCurveTo(len * 0.02, -h * 1.45, len * 0.24, -h * 0.78);
  ctx.quadraticCurveTo(len * 0.0, -h * 0.95, -len * 0.22, -h * 0.82);
  ctx.fill();
}

function pectoralFin(ctx, len, depth, color, flap) {
  const h = len * depth;
  ctx.save();
  ctx.translate(len * 0.16, h * 0.28);
  ctx.rotate(0.7 + (flap || 0) * 0.35);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-len * 0.16, h * 0.5, -len * 0.05, h * 0.95);
  ctx.quadraticCurveTo(len * 0.08, h * 0.45, 0, 0);
  ctx.fill();
  ctx.restore();
}

function paintScales(ctx, len, depth, accent) {
  const h = len * depth;
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.16;
  ctx.lineWidth = Math.max(1, len * 0.008);
  const r = len * 0.055;
  for (let row = -3; row <= 3; row++) {
    for (let col = -6; col <= 6; col++) {
      const cx = col * r * 1.55 + (row % 2 ? r * 0.7 : 0);
      const cy = row * r * 1.15;
      if (Math.abs(cy) > h * 0.92) continue;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function paintPattern(ctx, sp, len, depth) {
  const h = len * depth;
  const c = sp.colors;
  if (sp.pattern === 'stripes' || sp.pattern === 'bands') {
    ctx.fillStyle = c.accent;
    const n = sp.pattern === 'bands' ? 4 : 6;
    for (let i = 0; i < n; i++) {
      const x = -len * 0.38 + i * (len * 0.72 / n);
      ctx.globalAlpha = sp.pattern === 'bands' ? 0.30 : 0.38;
      ctx.beginPath();
      ctx.moveTo(x, -h);
      ctx.quadraticCurveTo(x + len * 0.05, 0, x, h);
      ctx.lineTo(x + len * 0.045, h);
      ctx.quadraticCurveTo(x + len * 0.095, 0, x + len * 0.045, -h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (sp.pattern === 'spots') {
    ctx.fillStyle = c.accent;
    const spots = [[-0.34, -0.3, 0.05], [-0.18, 0.25, 0.065], [-0.02, -0.42, 0.055], [0.1, 0.1, 0.07], [0.24, -0.28, 0.05], [-0.28, 0.5, 0.045], [0.02, 0.55, 0.05], [0.3, 0.32, 0.04], [-0.44, 0.05, 0.04]];
    for (const [fx, fy, fr] of spots) {
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.ellipse(fx * len, fy * h, fr * len, fr * len * 0.8, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  if (sp.pattern === 'scales' || sp.pattern === 'stripes' || sp.pattern === 'plain' || sp.pattern === 'saw') {
    paintScales(ctx, len, depth, c.accent);
  }
}

function specialSilhouette(ctx, sp, len, depth) {
  const c = sp.colors;
  const h = len * depth;
  if (sp.pattern === 'saw') {
    // Rostrum: a flat saw blade with teeth, unmistakable at thumbnail size.
    ctx.fillStyle = c.side;
    ctx.beginPath();
    ctx.moveTo(len * 0.44, -h * 0.16);
    ctx.lineTo(len * 0.98, -h * 0.05);
    ctx.lineTo(len * 0.98, h * 0.05);
    ctx.lineTo(len * 0.44, h * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f4f6e8';
    for (let i = 0; i < 9; i++) {
      const x = len * (0.52 + i * 0.052);
      const tooth = len * 0.045 * (1 - i * 0.05);
      ctx.beginPath();
      ctx.moveTo(x, -h * 0.10); ctx.lineTo(x + tooth * 0.4, -h * 0.10 - tooth); ctx.lineTo(x + tooth * 0.8, -h * 0.10);
      ctx.moveTo(x, h * 0.10); ctx.lineTo(x + tooth * 0.4, h * 0.10 + tooth); ctx.lineTo(x + tooth * 0.8, h * 0.10);
      ctx.fill();
    }
  }
  if (sp.id === 'threadfin') {
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = Math.max(1.4, len * 0.01);
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(len * 0.14, h * 0.35);
      ctx.quadraticCurveTo(-len * 0.1, h * (0.9 + i * 0.22), -len * 0.52, h * (0.7 + i * 0.3));
      ctx.stroke();
    }
  }
  if (sp.id === 'mudskipper') {
    for (const dx of [0.30, 0.40]) {
      ctx.fillStyle = c.side;
      ctx.beginPath(); ctx.arc(len * dx, -h * 0.72, len * 0.055, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c2416';
      ctx.beginPath(); ctx.arc(len * dx + len * 0.015, -h * 0.74, len * 0.028, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(len * dx + len * 0.028, -h * 0.78, len * 0.011, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (sp.pattern === 'ribbon') {
    ctx.fillStyle = c.accent;
    for (let i = 0; i < 6; i++) {
      const x = -len * 0.36 + i * len * 0.13;
      ctx.beginPath();
      ctx.ellipse(x, h * 0.28, len * 0.038, len * 0.038, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e8edf0';
      ctx.lineWidth = Math.max(1, len * 0.007);
      ctx.stroke();
    }
  }
}

// Draw one fish centred at (x, y), head toward +x before rotation.
// opts: {alpha, silhouette, glow, flap}
export function drawFish(ctx, sp, x, y, len, angle, opts) {
  const o = opts || {};
  const c = sp.colors;
  const depth = sp.depth;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle || 0);
  if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;

  if (o.glow) {
    const g = ctx.createRadialGradient(0, 0, len * 0.1, 0, 0, len * 0.85);
    g.addColorStop(0, rarityOf(sp).glow);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, len * 0.85, len * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (sp.pattern === 'ray') {
    // Whipray: a wide diamond disc with a whip tail, seen from the side.
    ctx.fillStyle = o.silhouette ? 'rgba(16,44,52,0.55)' : c.side;
    ctx.beginPath();
    ctx.moveTo(-len * 0.42, 0);
    ctx.quadraticCurveTo(-len * 0.1, -len * 0.34, len * 0.34, -len * 0.10);
    ctx.quadraticCurveTo(len * 0.52, 0, len * 0.34, len * 0.10);
    ctx.quadraticCurveTo(-len * 0.1, len * 0.30, -len * 0.42, 0);
    ctx.fill();
    ctx.strokeStyle = o.silhouette ? 'rgba(16,44,52,0.55)' : c.accent;
    ctx.lineWidth = Math.max(2, len * 0.014);
    ctx.beginPath();
    ctx.moveTo(-len * 0.42, 0);
    ctx.quadraticCurveTo(-len * 0.75, len * 0.10, -len * 1.05, -len * 0.06);
    ctx.stroke();
    if (!o.silhouette) {
      ctx.fillStyle = c.accent;
      for (const [fx, fy] of [[-0.1, -0.12], [0.08, -0.16], [0.2, -0.05], [-0.22, 0.02]]) {
        ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.ellipse(fx * len, fy * len, len * 0.045, len * 0.03, 0.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#141c22';
      ctx.beginPath(); ctx.arc(len * 0.36, -len * 0.05, len * 0.022, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    return;
  }

  const body = o.silhouette ? 'rgba(16,44,52,0.62)' : null;
  if (o.silhouette && sp.pattern === 'saw') {
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(len * 0.44, -len * depth * 0.16);
    ctx.lineTo(len * 0.98, -len * depth * 0.05);
    ctx.lineTo(len * 0.98, len * depth * 0.05);
    ctx.lineTo(len * 0.44, len * depth * 0.16);
    ctx.closePath();
    ctx.fill();
  }
  tailFin(ctx, len, depth, body || c.fin, sp.id === 'milkfish' || sp.id === 'queenfish');
  dorsalFin(ctx, len, depth, body || c.fin);

  bodyPath(ctx, len, depth);
  if (body) {
    ctx.fillStyle = body;
    ctx.fill();
  } else {
    const grad = ctx.createLinearGradient(0, -len * depth, 0, len * depth);
    grad.addColorStop(0, c.back);
    grad.addColorStop(0.45, c.side);
    grad.addColorStop(1, c.belly);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.save();
    bodyPath(ctx, len, depth);
    ctx.clip();
    paintPattern(ctx, sp, len, depth);
    // Lateral line + top sheen.
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = Math.max(1, len * 0.008);
    ctx.beginPath();
    ctx.moveTo(-len * 0.46, -len * depth * 0.08);
    ctx.quadraticCurveTo(0, -len * depth * 0.22, len * 0.4, -len * depth * 0.05);
    ctx.stroke();
    const sheen = ctx.createLinearGradient(0, -len * depth, 0, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0.28)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-len * 0.55, -len * depth, len * 1.1, len * depth);
    ctx.restore();
    bodyPath(ctx, len, depth);
    ctx.strokeStyle = 'rgba(18,38,46,0.35)';
    ctx.lineWidth = Math.max(1, len * 0.007);
    ctx.stroke();
  }

  if (!o.silhouette) {
    specialSilhouette(ctx, sp, len, depth);
    pectoralFin(ctx, len, depth, c.fin, o.flap);
    // Gill curve.
    ctx.strokeStyle = 'rgba(18,38,46,0.4)';
    ctx.lineWidth = Math.max(1.2, len * 0.01);
    ctx.beginPath();
    ctx.arc(len * 0.30, 0, len * depth * 0.78, -1.15, 1.15);
    ctx.stroke();
    // Mouth.
    ctx.beginPath();
    ctx.arc(len * 0.47, len * depth * 0.10, len * 0.045, 0.4, 2.2);
    ctx.stroke();
    // Eye with highlight.
    const ex = len * 0.38, ey = -len * depth * 0.34, er = Math.min(6.5, Math.max(2.2, len * 0.032));
    ctx.fillStyle = '#f7f3df';
    ctx.beginPath(); ctx.arc(ex, ey, er * 1.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#141c22';
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(ex + er * 0.35, ey - er * 0.4, er * 0.38, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawFishShadow(ctx, sp, x, y, len, angle, alpha) {
  drawFish(ctx, sp, x, y, len, angle, { silhouette: true, alpha: alpha === undefined ? 0.8 : alpha });
}

// Expanding elliptical rings where something broke the surface.
export function drawSplashRings(ctx, x, y, t, scale) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const p = (t + i / 3) % 1;
    ctx.strokeStyle = 'rgba(255,255,255,' + (0.75 * (1 - p)).toFixed(3) + ')';
    ctx.lineWidth = 2.4 - p * 1.4;
    ctx.beginPath();
    ctx.ellipse(x, y, (14 + p * 74) * (scale || 1), (4 + p * 17) * (scale || 1), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// Deterministic spray droplets arcing off a leaping fish.
export function drawSpray(ctx, x, y, t, count, spread) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < count; i++) {
    const seed = i * 37.7;
    const phase = (t * 0.9 + (seed % 1)) % 1;
    const vx = Math.sin(seed) * (spread || 90);
    const vy = -(60 + (Math.cos(seed * 1.3) * 0.5 + 0.5) * 130);
    const px = x + vx * phase;
    const py = y + vy * phase + 260 * phase * phase;
    const r = 2.2 + ((seed * 7) % 3.4);
    ctx.globalAlpha = 0.9 * (1 - phase * 0.7);
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
