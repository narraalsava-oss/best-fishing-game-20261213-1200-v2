// Three depth layers of mangrove — pale far shore, mid trees with
// trunks, and near framing trees with branching roots, varied leaf
// clusters and hanging propagules — plus the detailed jetty: planks,
// posts with reflections, rope coil, bucket, tackle box, a moored
// boat at the pilings spot, a channel buoy, and a white egret.
import { paletteFor } from './spots-tides-times.js';
import { HORIZON_Y, SCENE_W, seededRng } from './render-sky-water.js';

function canopyBand(ctx, baseY, amp, color, seed, alpha) {
  const rng = seededRng(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-20, baseY + 60);
  let x = -20;
  while (x < SCENE_W + 40) {
    const w = 46 + rng() * 78;
    const peak = baseY - amp * (0.45 + rng() * 0.85);
    ctx.quadraticCurveTo(x + w * 0.3, peak, x + w * 0.62, baseY - amp * 0.28 * rng());
    ctx.quadraticCurveTo(x + w * 0.85, peak + amp * 0.34, x + w, baseY - amp * 0.18);
    x += w;
  }
  ctx.lineTo(SCENE_W + 20, baseY + 60);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function leafCluster(ctx, x, y, r, colors, rng, leafCount) {
  for (let i = 0; i < leafCount; i++) {
    const a = rng() * Math.PI * 2;
    const d = Math.pow(rng(), 0.6) * r;
    const lx = x + Math.cos(a) * d * 1.25;
    const ly = y + Math.sin(a) * d * 0.72;
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rng() * Math.PI);
    ctx.beginPath();
    ctx.ellipse(0, 0, 9 + rng() * 13, 4.5 + rng() * 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function mangroveTree(ctx, x, baseY, scale, pal, seed, near) {
  const rng = seededRng(seed);
  const trunkH = 118 * scale;
  const topY = baseY - trunkH;
  // Roots: arched stilts into the water.
  ctx.strokeStyle = near ? '#4a3626' : '#5d4a36';
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.lineWidth = (near ? 7 : 5) * scale * (1 - Math.abs(i) * 0.14);
    ctx.beginPath();
    ctx.moveTo(x + i * 7 * scale, baseY - 34 * scale);
    ctx.quadraticCurveTo(x + i * 26 * scale, baseY - 8 * scale, x + i * 38 * scale, baseY + 26 * scale);
    ctx.stroke();
  }
  // Trunk with a lean and two branches.
  const lean = (rng() - 0.5) * 26 * scale;
  ctx.lineWidth = 13 * scale;
  ctx.strokeStyle = '#5a4030';
  ctx.beginPath();
  ctx.moveTo(x, baseY - 26 * scale);
  ctx.quadraticCurveTo(x + lean * 0.4, baseY - trunkH * 0.55, x + lean, topY);
  ctx.stroke();
  ctx.lineWidth = 7 * scale;
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + lean * 0.7, baseY - trunkH * 0.72);
    ctx.quadraticCurveTo(x + lean + dir * 42 * scale, topY + 16 * scale, x + lean + dir * 66 * scale, topY - 6 * scale);
    ctx.stroke();
  }
  // Canopy: layered leaf clusters, never uniform circles.
  const leafColors = near
    ? [pal.nearTree, pal.nearLeaf, '#4da35e', '#2f7046', '#67b96f']
    : [pal.midTree, pal.nearLeaf, '#57915f'];
  leafCluster(ctx, x + lean, topY - 22 * scale, 74 * scale, leafColors, rng, near ? 90 : 52);
  leafCluster(ctx, x + lean - 58 * scale, topY + 2 * scale, 48 * scale, leafColors, rng, near ? 54 : 34);
  leafCluster(ctx, x + lean + 58 * scale, topY + 2 * scale, 50 * scale, leafColors, rng, near ? 54 : 34);
  // Hanging propagules (the pencil seedlings).
  if (near) {
    ctx.strokeStyle = '#7fae4e';
    ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const px = x + lean + (rng() - 0.5) * 150 * scale;
      const py = topY + 26 * scale + rng() * 22 * scale;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + 2, py + 17 * scale);
      ctx.stroke();
    }
  }
}

export function drawMangroveLayers(ctx, state, t) {
  const pal = paletteFor(state.time);
  // Far shore, misty and pale.
  canopyBand(ctx, HORIZON_Y - 6, 54, pal.farTree, 111, 0.85);
  ctx.fillStyle = pal.mist;
  ctx.fillRect(0, HORIZON_Y - 44, SCENE_W, 52);
  // Mid shore.
  canopyBand(ctx, HORIZON_Y + 8, 74, pal.midTree, 222, 0.96);
  // Mid trees left and centre, leaving the cast water open on the right.
  mangroveTree(ctx, 74, HORIZON_Y + 66, 0.92, pal, 31, false);
  mangroveTree(ctx, 452, HORIZON_Y + 40, 0.66, pal, 47, false);
  if (state.spot !== 'flat') mangroveTree(ctx, 640, HORIZON_Y + 30, 0.55, pal, 59, false);
  // Near framing trees: big at the right edge, one shoulder at left.
  mangroveTree(ctx, 952, HORIZON_Y + 150, 1.34, pal, 71, true);
  mangroveTree(ctx, -28, HORIZON_Y + 120, 1.05, pal, 83, true);
  if (state.spot === 'roots') {
    mangroveTree(ctx, 838, HORIZON_Y + 118, 0.95, pal, 97, true);
  }
}

export const DECK_Y = 468;
export const DECK_RIGHT = 438;

export function drawJetty(ctx, state, t) {
  const pal = paletteFor(state.time);
  // Posts first, with wobbly reflections.
  const postXs = [36, 138, 240, 342, 424];
  for (const px of postXs) {
    ctx.fillStyle = '#5d4230';
    ctx.fillRect(px - 9, DECK_Y, 18, 150);
    ctx.fillStyle = '#75553d';
    ctx.fillRect(px - 9, DECK_Y, 6, 150);
    ctx.fillStyle = 'rgba(70,48,32,0.35)';
    for (let i = 0; i < 7; i++) {
      const y = DECK_Y + 108 + i * 12;
      ctx.beginPath();
      ctx.ellipse(px + Math.sin(t * 2 + i + px) * 3, y, 13 - i, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Cross braces.
  ctx.strokeStyle = '#4e3727';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(36, DECK_Y + 96); ctx.lineTo(138, DECK_Y + 22);
  ctx.moveTo(240, DECK_Y + 96); ctx.lineTo(342, DECK_Y + 22);
  ctx.stroke();

  // Deck planks with grain and gaps.
  const deckGrad = ctx.createLinearGradient(0, DECK_Y - 16, 0, DECK_Y + 18);
  deckGrad.addColorStop(0, '#a87a52');
  deckGrad.addColorStop(1, '#7d5738');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, DECK_Y - 16, DECK_RIGHT, 34);
  ctx.strokeStyle = 'rgba(60,38,22,0.55)';
  ctx.lineWidth = 2;
  for (let x = 26; x < DECK_RIGHT; x += 44) {
    ctx.beginPath(); ctx.moveTo(x, DECK_Y - 16); ctx.lineTo(x, DECK_Y + 18); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,230,190,0.35)';
  ctx.beginPath(); ctx.moveTo(0, DECK_Y - 15); ctx.lineTo(DECK_RIGHT, DECK_Y - 15); ctx.stroke();
  const grain = seededRng(606);
  ctx.strokeStyle = 'rgba(90,58,34,0.4)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 22; i++) {
    const gx = grain() * DECK_RIGHT;
    const gy = DECK_Y - 10 + grain() * 22;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 18 + grain() * 30, gy); ctx.stroke();
  }

  // Rope coil, tackle box, bucket with a fish tail.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(392, DECK_Y - 20 - i * 4, 24 - i * 4, 8 - i, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#1f6f6a';
  ctx.fillRect(52, DECK_Y - 56, 76, 40);
  ctx.fillStyle = '#17534f';
  ctx.fillRect(52, DECK_Y - 56, 76, 12);
  ctx.fillStyle = '#e8c85a';
  ctx.fillRect(82, DECK_Y - 48, 16, 10);
  ctx.strokeStyle = '#123f3c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(66, DECK_Y - 56); ctx.quadraticCurveTo(90, DECK_Y - 76, 114, DECK_Y - 56);
  ctx.stroke();

  ctx.fillStyle = '#d9542e';
  ctx.beginPath();
  ctx.moveTo(330, DECK_Y - 52); ctx.lineTo(376, DECK_Y - 52);
  ctx.lineTo(370, DECK_Y - 14); ctx.lineTo(336, DECK_Y - 14);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b23f20';
  ctx.fillRect(330, DECK_Y - 52, 46, 8);
  // A tail flops out of the bucket.
  ctx.fillStyle = '#8fc3e8';
  ctx.save();
  ctx.translate(356, DECK_Y - 56);
  ctx.rotate(Math.sin(t * 6) * 0.18 - 0.3);
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(-16, -22); ctx.lineTo(4, -14); ctx.lineTo(18, -24); ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (state.spot === 'jetty') drawMooredBoat(ctx, state, t);
  if (state.spot === 'channel') drawChannelBuoy(ctx, t);
  if (state.spot === 'flat') drawSandTufts(ctx, pal, t);
  drawEgret(ctx, 424, DECK_Y - 16, t, state.time === 'night');
}

function drawMooredBoat(ctx, state, t) {
  const bob = Math.sin(t * 1.6) * 4;
  ctx.save();
  ctx.translate(742, 478 + bob);
  ctx.rotate(Math.sin(t * 1.3) * 0.02);
  ctx.fillStyle = '#8a4a2e';
  ctx.beginPath();
  ctx.moveTo(-118, 0); ctx.lineTo(118, 0); ctx.lineTo(88, 40); ctx.lineTo(-84, 40);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a85f3a';
  ctx.fillRect(-118, -10, 236, 12);
  ctx.fillStyle = '#6e3a22';
  ctx.fillRect(-70, 2, 140, 9);
  ctx.strokeStyle = '#5d4230';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(58, -8); ctx.lineTo(58, -86); ctx.stroke();
  ctx.fillStyle = '#f2e4c4';
  ctx.beginPath();
  ctx.moveTo(62, -84); ctx.lineTo(62, -14); ctx.lineTo(108, -14);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // Mooring rope to the jetty.
  ctx.strokeStyle = 'rgba(90,64,40,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(DECK_RIGHT, DECK_Y - 8);
  ctx.quadraticCurveTo(540, 500, 628, 472 + bob);
  ctx.stroke();
}

function drawChannelBuoy(ctx, t) {
  const bob = Math.sin(t * 2.1) * 5;
  ctx.save();
  ctx.translate(872, 452 + bob);
  ctx.rotate(Math.sin(t * 1.7) * 0.08);
  ctx.fillStyle = '#d93a2e';
  ctx.beginPath();
  ctx.moveTo(-20, 16); ctx.lineTo(20, 16); ctx.lineTo(12, -22); ctx.lineTo(-12, -22);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-16, -6, 32, 9);
  ctx.fillStyle = '#8a1f18';
  ctx.fillRect(-3, -38, 6, 16);
  ctx.fillStyle = '#ffd65a';
  ctx.beginPath(); ctx.arc(0, -42, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawSandTufts(ctx, pal, t) {
  const rng = seededRng(808);
  ctx.strokeStyle = '#5d8a4a';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = 520 + rng() * 420;
    const y = 596 + rng() * 62;
    for (let b = -2; b <= 2; b++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + b * 5, y - 16, x + b * 9 + Math.sin(t * 2 + i) * 2, y - 26 - rng() * 10);
      ctx.stroke();
    }
  }
  ctx.fillStyle = pal.sand;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.ellipse(760, 648, 230, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

// A white egret standing sentinel on the end post.
export function drawEgret(ctx, x, deckY, t, night) {
  const sway = Math.sin(t * 0.9) * 2;
  ctx.save();
  ctx.translate(x, deckY);
  ctx.strokeStyle = night ? '#9db4c4' : '#e8e2d2';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-4, -34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(4, -34); ctx.stroke();
  // Body.
  ctx.fillStyle = night ? '#c4d4e2' : '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, -46, 30, 17, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = night ? '#a9bfd2' : '#e6eef2';
  ctx.beginPath();
  ctx.ellipse(-6, -48, 22, 12, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // Tail feathers.
  ctx.fillStyle = night ? '#c4d4e2' : '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-26, -52); ctx.lineTo(-48, -38); ctx.lineTo(-24, -36);
  ctx.closePath(); ctx.fill();
  // S-neck and head.
  ctx.strokeStyle = night ? '#c4d4e2' : '#ffffff';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(20, -52);
  ctx.quadraticCurveTo(34 + sway, -66, 26 + sway, -84);
  ctx.quadraticCurveTo(22 + sway, -94, 32 + sway, -96);
  ctx.stroke();
  ctx.fillStyle = night ? '#c4d4e2' : '#ffffff';
  ctx.beginPath(); ctx.arc(34 + sway, -96, 8.5, 0, Math.PI * 2); ctx.fill();
  // Long yellow dagger bill.
  ctx.fillStyle = '#e8b93a';
  ctx.beginPath();
  ctx.moveTo(40 + sway, -99); ctx.lineTo(74 + sway, -92); ctx.lineTo(40 + sway, -91);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c2a33';
  ctx.beginPath(); ctx.arc(36 + sway, -98, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
