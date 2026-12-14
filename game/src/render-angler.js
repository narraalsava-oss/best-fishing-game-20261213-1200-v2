// The angler, big and detailed: straw hat with a band, shaded shirt,
// rolled sleeves, arms on the grip, a visible reel — leaning into the
// fight while the rod bends hard with tension and the line runs taut
// (or sags) to the bobber or the fish.
import { DECK_Y } from './render-mangrove.js';

export const ANGLER_X = 252;
export const FEET_Y = DECK_Y - 16;

function limb(ctx, x0, y0, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(x1, y1, x2, y2);
  ctx.stroke();
}

// pose: {lean, rodAngle, bend, target:{x,y}|null, tension01, castSwing}
export function drawAnglerAndRod(ctx, state, t, pose) {
  const lean = pose.lean || 0;
  const bob = Math.sin(t * 1.8) * 1.6;
  const hipX = ANGLER_X + lean * 16;
  const hipY = FEET_Y - 96 + bob;
  const shoulderX = hipX + 12 + lean * 30;
  const shoulderY = hipY - 78;
  const headX = shoulderX + 10 + lean * 10;
  const headY = shoulderY - 30;

  // Shadow on the deck.
  ctx.fillStyle = 'rgba(40,26,16,0.30)';
  ctx.beginPath();
  ctx.ellipse(ANGLER_X + 16, FEET_Y + 4, 62, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs: back leg braced, front leg bent into the lean.
  const skin = '#a86a42';
  const skinShade = '#8a5433';
  limb(ctx, hipX - 6, hipY, ANGLER_X - 34, FEET_Y - 48, ANGLER_X - 44, FEET_Y - 4, 17, skinShade);
  limb(ctx, hipX + 10, hipY, ANGLER_X + 38 + lean * 10, FEET_Y - 52, ANGLER_X + 52 + lean * 8, FEET_Y - 4, 17, skin);
  // Sandals.
  ctx.fillStyle = '#5d4030';
  ctx.beginPath(); ctx.ellipse(ANGLER_X - 38, FEET_Y - 2, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(ANGLER_X + 58 + lean * 8, FEET_Y - 2, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Shorts.
  ctx.fillStyle = '#2e5a6b';
  ctx.beginPath();
  ctx.moveTo(hipX - 24, hipY - 26);
  ctx.lineTo(hipX + 26, hipY - 24);
  ctx.lineTo(hipX + 34, hipY + 16);
  ctx.lineTo(hipX + 6, hipY + 18);
  ctx.lineTo(hipX - 2, hipY - 2);
  ctx.lineTo(hipX - 16, hipY + 16);
  ctx.lineTo(hipX - 30, hipY + 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#244856';
  ctx.fillRect(hipX - 24, hipY - 26, 50, 8);

  // Torso: shirt with shading and a fold line, leaning with the fight.
  const shirtGrad = ctx.createLinearGradient(hipX - 26, 0, shoulderX + 30, 0);
  shirtGrad.addColorStop(0, '#c94a28');
  shirtGrad.addColorStop(0.55, '#e86a3a');
  shirtGrad.addColorStop(1, '#f28a52');
  ctx.fillStyle = shirtGrad;
  ctx.beginPath();
  ctx.moveTo(hipX - 26, hipY - 22);
  ctx.quadraticCurveTo(hipX - 30 + lean * 22, hipY - 62, shoulderX - 20, shoulderY - 8);
  ctx.quadraticCurveTo(shoulderX + 6, shoulderY - 20, shoulderX + 26, shoulderY - 4);
  ctx.quadraticCurveTo(shoulderX + 24, hipY - 44, hipX + 26, hipY - 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,40,18,0.45)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(shoulderX - 8, shoulderY + 6);
  ctx.quadraticCurveTo(shoulderX - 2 + lean * 8, hipY - 48, hipX + 4, hipY - 24);
  ctx.stroke();
  // Collar.
  ctx.fillStyle = '#a83a20';
  ctx.beginPath();
  ctx.moveTo(shoulderX - 4, shoulderY - 16);
  ctx.lineTo(shoulderX + 22, shoulderY - 12);
  ctx.lineTo(shoulderX + 8, shoulderY + 2);
  ctx.closePath();
  ctx.fill();

  // Head in profile with a straw hat.
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(headX, headY, 19, 22, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); // nose
  ctx.moveTo(headX + 16, headY + 2);
  ctx.lineTo(headX + 24, headY + 8);
  ctx.lineTo(headX + 15, headY + 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c1c12'; // hair at the back
  ctx.beginPath();
  ctx.ellipse(headX - 12, headY - 2, 9, 15, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1410'; // eye
  ctx.beginPath(); ctx.arc(headX + 10, headY - 2, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,45,25,0.7)'; // smile / grit
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(headX + 10, headY + 10, 6, 0.15, Math.PI * 0.75);
  ctx.stroke();
  // Hat: wide brim + crown + band.
  ctx.fillStyle = '#e8c87a';
  ctx.beginPath();
  ctx.ellipse(headX + 2, headY - 17, 40, 10, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9b45e';
  ctx.beginPath();
  ctx.ellipse(headX + 2, headY - 19, 40, 9, -0.06, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#eeda96';
  ctx.beginPath();
  ctx.moveTo(headX - 20, headY - 18);
  ctx.quadraticCurveTo(headX - 16, headY - 44, headX + 2, headY - 45);
  ctx.quadraticCurveTo(headX + 20, headY - 44, headX + 24, headY - 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1f6f6a';
  ctx.fillRect(headX - 20, headY - 26, 44, 8);

  // Rod geometry: grip in both hands, blank bending toward the target.
  const gripX = shoulderX + 52 + lean * 14;
  const gripY = shoulderY + 34;
  const rodLen = 318;
  const angle = pose.rodAngle;
  const straightTipX = gripX + Math.cos(angle) * rodLen;
  const straightTipY = gripY + Math.sin(angle) * rodLen;
  const bend = pose.bend || 0;
  let tipX = straightTipX, tipY = straightTipY;
  if (pose.target && bend > 0) {
    tipX += (pose.target.x - straightTipX) * bend * 0.34;
    tipY += (pose.target.y - straightTipY) * bend * 0.34 + bend * 26;
  }
  const ctrlX = gripX + Math.cos(angle) * rodLen * 0.55;
  const ctrlY = gripY + Math.sin(angle) * rodLen * 0.55;

  // Back arm to the butt, front arm to the grip (rolled sleeves).
  limb(ctx, shoulderX - 6, shoulderY + 4, shoulderX + 22, shoulderY + 44, gripX - 26, gripY + 12, 15, skinShade);
  limb(ctx, shoulderX + 14, shoulderY + 2, shoulderX + 44, shoulderY + 30, gripX, gripY, 15, skin);
  ctx.fillStyle = '#d9542e';
  ctx.beginPath(); ctx.ellipse(shoulderX + 16, shoulderY + 8, 15, 12, 0.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(shoulderX - 4, shoulderY + 10, 14, 11, 0.7, 0, Math.PI * 2); ctx.fill();
  // Hands.
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(gripX, gripY, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(gripX - 26, gripY + 12, 8.5, 0, Math.PI * 2); ctx.fill();

  // Rod blank, cork grip, guides.
  ctx.strokeStyle = '#3d2c1e';
  ctx.lineCap = 'round';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(gripX - 44, gripY + 19);
  ctx.lineTo(gripX + 16, gripY - 6);
  ctx.stroke();
  ctx.strokeStyle = '#c9a06a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(gripX - 30, gripY + 13);
  ctx.lineTo(gripX + 10, gripY - 4);
  ctx.stroke();
  const blankGrad = ctx.createLinearGradient(gripX, gripY, tipX, tipY);
  blankGrad.addColorStop(0, '#7a4a2e');
  blankGrad.addColorStop(1, '#4a2e1e');
  ctx.strokeStyle = blankGrad;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(gripX + 8, gripY - 4);
  ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230,235,240,0.9)';
  ctx.lineWidth = 1.8;
  for (const f of [0.3, 0.52, 0.72, 0.88]) {
    const gx = quadAt(gripX + 8, ctrlX, tipX, f);
    const gy = quadAt(gripY - 4, ctrlY, tipY, f);
    ctx.beginPath(); ctx.arc(gx, gy + 5, 4.2 - f * 1.6, 0, Math.PI * 2); ctx.stroke();
  }

  // Reel under the grip, handle spinning while reeling.
  const reelX = gripX - 6, reelY = gripY + 20;
  ctx.fillStyle = '#2c3e4a';
  ctx.beginPath(); ctx.ellipse(reelX, reelY, 15, 12, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c8d4dc';
  ctx.beginPath(); ctx.ellipse(reelX, reelY, 9, 7, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c85a';
  ctx.beginPath(); ctx.arc(reelX, reelY, 3.4, 0, Math.PI * 2); ctx.fill();
  const spin = pose.reeling ? t * 14 : 0.8;
  ctx.strokeStyle = '#2c3e4a';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(reelX, reelY);
  ctx.lineTo(reelX + Math.cos(spin) * 17, reelY + Math.sin(spin) * 17);
  ctx.stroke();
  ctx.fillStyle = '#8a4a2e';
  ctx.beginPath();
  ctx.arc(reelX + Math.cos(spin) * 19, reelY + Math.sin(spin) * 19, 4.6, 0, Math.PI * 2);
  ctx.fill();

  // Line from tip to target: taut when tension is high, sagging when slack.
  if (pose.target) {
    const tension = pose.tension01 || 0;
    const sag = (1 - tension) * 46;
    const midX = (tipX + pose.target.x) / 2;
    const midY = (tipY + pose.target.y) / 2 + sag;
    ctx.strokeStyle = tension > 0.72 ? 'rgba(255,240,210,0.95)' : 'rgba(240,248,250,0.85)';
    ctx.lineWidth = tension > 0.72 ? 2.2 : 1.7;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.quadraticCurveTo(midX, midY, pose.target.x, pose.target.y);
    ctx.stroke();
  }

  return { tipX, tipY, gripX, gripY };
}

function quadAt(a, c, b, f) {
  const u = 1 - f;
  return u * u * a + 2 * u * f * c + f * f * b;
}

// The red-and-white bobber, dipping with nibbles and plunging on the bite.
export function drawBobber(ctx, x, y, dip, t) {
  const bobY = y + Math.sin(t * 2.6) * 2.4 + (dip || 0);
  ctx.save();
  ctx.translate(x, bobY);
  ctx.rotate(Math.sin(t * 2.2) * 0.12 + (dip || 0) * 0.012);
  ctx.fillStyle = '#f4f1e6';
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e03a2a';
  ctx.beginPath(); ctx.arc(0, 0, 11, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-4, -6, 3.4, 2.2, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a2a1e';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(0, -20); ctx.stroke();
  ctx.fillStyle = '#ffd65a';
  ctx.beginPath(); ctx.arc(0, -22, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  return bobY;
}
