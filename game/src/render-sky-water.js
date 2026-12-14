// The diorama backdrop: gradient sky with a glowing sun and shaded
// clouds, then layered water — depth gradient, sun-glitter column,
// shimmer strokes, tree reflections, drifting ripples and the cast-zone
// bands. Everything is seeded so a frame is painterly but stable.
import { paletteFor, timeById } from './spots-tides-times.js';
import { ZONE_LABELS } from './cast-and-bite.js';

export const SCENE_W = 980;
export const HORIZON_Y = 298;
export const WATER_BOTTOM = 676;

export function seededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawCloud(ctx, x, y, scale, pal, rng) {
  const puffs = 7;
  for (let pass = 0; pass < 2; pass++) {
    ctx.fillStyle = pass === 0 ? pal.cloudShade : pal.cloudLight;
    const dy = pass === 0 ? 7 * scale : 0;
    for (let i = 0; i < puffs; i++) {
      const px = x + (i - puffs / 2) * 26 * scale + rng() * 10 * scale;
      const py = y + dy + Math.sin(i * 1.7) * 6 * scale;
      const r = (20 + rng() * 16) * scale * (1 - Math.abs(i - puffs / 2) / (puffs * 1.4));
      ctx.beginPath();
      ctx.ellipse(px, py, r * 1.5, r * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawSky(ctx, state, t) {
  const pal = paletteFor(state.time);
  const time = timeById(state.time);
  const grad = ctx.createLinearGradient(0, 0, 0, HORIZON_Y + 30);
  grad.addColorStop(0, pal.skyTop);
  grad.addColorStop(0.55, pal.skyMid);
  grad.addColorStop(1, pal.skyLow);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SCENE_W, HORIZON_Y + 30);

  if (state.time === 'night') {
    const rng = seededRng(4242);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 90; i++) {
      const sx = rng() * SCENE_W, sy = rng() * 240;
      ctx.globalAlpha = 0.35 + rng() * 0.6;
      ctx.fillRect(sx, sy, rng() < 0.12 ? 2.4 : 1.4, rng() < 0.12 ? 2.4 : 1.4);
    }
    ctx.globalAlpha = 1;
  }

  // Sun (or moon) with a wide soft glow.
  const sunX = time.sun[0] * SCENE_W;
  const sunY = 40 + time.sun[1] * (HORIZON_Y - 70);
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 190);
  glow.addColorStop(0, pal.sunGlow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 200, sunY - 200, 400, 400);
  ctx.fillStyle = pal.sun;
  ctx.beginPath();
  ctx.arc(sunX, sunY, state.time === 'night' ? 24 : 34, 0, Math.PI * 2);
  ctx.fill();
  if (state.time === 'night') {
    ctx.fillStyle = pal.skyMid;
    ctx.beginPath();
    ctx.arc(sunX + 11, sunY - 6, 20, 0, Math.PI * 2);
    ctx.fill();
  }

  const cloudRng = seededRng(777);
  const drift = (t * 4) % 60;
  drawCloud(ctx, 170 + drift * 0.4, 74, 1.15, pal, cloudRng);
  drawCloud(ctx, 520 + drift * 0.25, 52, 0.85, pal, cloudRng);
  drawCloud(ctx, 800 + drift * 0.5, 118, 1.0, pal, cloudRng);
  drawCloud(ctx, 330 + drift * 0.3, 140, 0.62, pal, cloudRng);

  // Distant birds, two-stroke wings.
  if (state.time !== 'night') {
    ctx.strokeStyle = 'rgba(30,55,70,0.65)';
    ctx.lineWidth = 2;
    const birdRng = seededRng(99);
    for (let i = 0; i < 5; i++) {
      const bx = 120 + birdRng() * 700 + Math.sin(t * 0.4 + i) * 8;
      const by = 60 + birdRng() * 90;
      const flap = Math.sin(t * 5 + i * 1.7) * 4;
      ctx.beginPath();
      ctx.moveTo(bx - 9, by + flap);
      ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 4, bx + 9, by + flap);
      ctx.stroke();
    }
  }
  return { sunX, sunY };
}

export function drawWater(ctx, state, t, sunX) {
  const pal = paletteFor(state.time);
  const grad = ctx.createLinearGradient(0, HORIZON_Y, 0, WATER_BOTTOM);
  grad.addColorStop(0, pal.waterTop);
  grad.addColorStop(0.45, pal.waterMid);
  grad.addColorStop(1, pal.waterDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, HORIZON_Y, SCENE_W, WATER_BOTTOM - HORIZON_Y);

  // Spot character: bright sand shelf, dark channel band, root shade.
  if (state.spot === 'flat') {
    const sand = ctx.createRadialGradient(700, 560, 40, 700, 560, 360);
    sand.addColorStop(0, pal.sand);
    sand.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.ellipse(700, 575, 370, 120, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (state.spot === 'channel') {
    const deep = ctx.createLinearGradient(560, 0, 980, 0);
    deep.addColorStop(0, 'rgba(6,40,60,0)');
    deep.addColorStop(1, 'rgba(6,40,60,0.45)');
    ctx.fillStyle = deep;
    ctx.fillRect(560, HORIZON_Y, 420, WATER_BOTTOM - HORIZON_Y);
  }
  if (state.spot === 'roots') {
    const shade = ctx.createLinearGradient(700, 0, 980, 0);
    shade.addColorStop(0, 'rgba(10,50,40,0)');
    shade.addColorStop(1, 'rgba(10,50,40,0.38)');
    ctx.fillStyle = shade;
    ctx.fillRect(700, HORIZON_Y, 280, WATER_BOTTOM - HORIZON_Y);
  }

  // Shimmer strokes: short seeded dashes drifting with the current.
  const rng = seededRng(2024);
  ctx.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const y = HORIZON_Y + 12 + Math.pow(rng(), 1.25) * (WATER_BOTTOM - HORIZON_Y - 24);
    const len = 14 + rng() * 46 * (0.4 + (y - HORIZON_Y) / 380);
    const x = ((rng() * (SCENE_W + 120) + t * (6 + rng() * 10)) % (SCENE_W + 120)) - 60;
    ctx.strokeStyle = rng() < 0.5 ? 'rgba(255,255,255,0.20)' : 'rgba(8,60,80,0.16)';
    ctx.lineWidth = 1.6 + rng() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }

  // Sun glitter column under the sun.
  const glitter = seededRng(5150);
  ctx.fillStyle = pal.sparkle;
  for (let i = 0; i < 70; i++) {
    const y = HORIZON_Y + 8 + glitter() * (WATER_BOTTOM - HORIZON_Y - 20);
    const spread = 26 + (y - HORIZON_Y) * 0.34;
    const x = sunX + (glitter() - 0.5) * 2 * spread + Math.sin(t * 2.4 + i) * 5;
    const w = 5 + glitter() * 16;
    ctx.globalAlpha = 0.25 + glitter() * 0.65;
    ctx.beginPath();
    ctx.ellipse(x, y, w, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Slow current ripples.
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.6;
  const rip = seededRng(31337);
  for (let i = 0; i < 12; i++) {
    const rx = rip() * SCENE_W;
    const ry = HORIZON_Y + 40 + rip() * 300;
    const p = (t * 0.14 + rip()) % 1;
    ctx.globalAlpha = 0.5 * (1 - p);
    ctx.beginPath();
    ctx.ellipse(rx, ry, 12 + p * 46, 3 + p * 10, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

// Vertical wobbly reflection streaks under trees and jetty posts.
export function drawReflections(ctx, state, t, columns) {
  const pal = paletteFor(state.time);
  ctx.save();
  for (const col of columns) {
    const rng = seededRng(col.seed);
    for (let i = 0; i < 16; i++) {
      const y = HORIZON_Y + 8 + i * 13 + rng() * 6;
      const w = col.width * (1 - i / 22) * (0.6 + rng() * 0.6);
      const x = col.x + Math.sin(t * 1.8 + i * 1.3 + col.seed) * 4;
      ctx.fillStyle = col.color;
      ctx.globalAlpha = 0.20 * (1 - i / 18);
      ctx.beginPath();
      ctx.ellipse(x, y, w, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  return pal;
}

// Cast-zone bands on the water with labels, shown while charging or
// waiting so the distance choice reads in the frame.
export function drawCastZones(ctx, state, activeZone) {
  const bands = [
    { zone: 'shallows', x0: 452, x1: 640 },
    { zone: 'flat', x0: 640, x1: 806 },
    { zone: 'channel', x0: 806, x1: 948 },
  ];
  ctx.save();
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const band of bands) {
    const active = band.zone === activeZone;
    ctx.fillStyle = active ? 'rgba(255,214,90,0.30)' : 'rgba(255,255,255,0.10)';
    ctx.beginPath();
    ctx.ellipse((band.x0 + band.x1) / 2, 528, (band.x1 - band.x0) / 2, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = active ? 'rgba(255,214,90,0.95)' : 'rgba(255,255,255,0.45)';
    ctx.lineWidth = active ? 2.6 : 1.6;
    ctx.setLineDash(active ? [] : [7, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
    const label = ZONE_LABELS[band.zone];
    const tw = ctx.measureText(label).width + 18;
    ctx.fillStyle = active ? 'rgba(120,72,0,0.88)' : 'rgba(8,52,66,0.78)';
    roundRect(ctx, (band.x0 + band.x1) / 2 - tw / 2, 556, tw, 24, 12);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(label, (band.x0 + band.x1) / 2, 573);
  }
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
