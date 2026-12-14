// Interface painting: title chip, the permanent catch-log side panel
// (counted catch, coins, quest, last catches, rigged gear), bottom
// bar, one fight banner inside the tension card, cast power meter,
// rarity catch card, species journal grid and the tackle shop. Gold is
// reserved for coins and rewards; rarity colour lives on frames.
import { SPECIES, speciesById, rarityOf } from './species-table.js';
import { spotById, timeById, tideLabel, tideArrow } from './spots-tides-times.js';
import { TACKLE, tackleById, shopRowState } from './tackle-shop.js';
import { journalEntries, speciesFoundCount } from './catch-log.js';
import { questProgressText } from './daily-quest.js';
import { fightBanner } from './tension-fight.js';
import { ZONE_LABELS } from './cast-and-bite.js';
import { roundRect, SCENE_W } from './render-sky-water.js';
import { drawFish } from './render-fish.js';

export const PANEL_X = 980;
const INK = '#17323a';
const TEAL = '#0f6e7d';
const GOLD = '#c47b00';
const CREAM = '#fff6df';

function font(ctx, size, weight) {
  ctx.font = (weight || 700) + ' ' + size + 'px system-ui, "Segoe UI", sans-serif';
}

function fitText(ctx, text, x, y, maxWidth, size, weight, color, align) {
  let s = size;
  font(ctx, s, weight);
  while (ctx.measureText(text).width > maxWidth && s > 9) {
    s -= 1;
    font(ctx, s, weight);
  }
  ctx.fillStyle = color;
  ctx.textAlign = align || 'left';
  ctx.fillText(text, x, y);
  return s;
}

export function coinsText(n) {
  return n.toLocaleString('en-US');
}

export function drawTitleChip(ctx, state) {
  const spot = spotById(state.spot);
  const time = timeById(state.time);
  const bait = tackleById(state.gear.bait);
  ctx.save();
  ctx.fillStyle = 'rgba(255,246,223,0.94)';
  roundRect(ctx, 18, 16, 470, 84, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,50,58,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();
  font(ctx, 34, 900);
  ctx.fillStyle = '#d9542e';
  ctx.textAlign = 'left';
  ctx.fillText('ARUS PAGI', 36, 56);
  const titleW = ctx.measureText('ARUS PAGI').width;
  font(ctx, 17, 700);
  ctx.fillStyle = TEAL;
  ctx.fillText('mangrove morning fishing', 44 + titleW, 56);
  fitText(ctx, spot.name + '  ·  ' + time.name + ' ' + time.clock + '  ·  ' +
    tideLabel(state.tide) + ' ' + tideArrow(state.tide) + '  ·  ' + bait.name,
    36, 86, 436, 17, 700, INK);
  ctx.restore();
}

export function drawSidePanel(ctx, state) {
  const x = PANEL_X;
  ctx.save();
  ctx.fillStyle = CREAM;
  ctx.fillRect(x, 0, 300, 720);
  ctx.fillStyle = '#e8d9b8';
  ctx.fillRect(x, 0, 4, 720);
  const px = x + 20;
  const pw = 260;

  font(ctx, 17, 900);
  ctx.fillStyle = '#d9542e';
  ctx.textAlign = 'left';
  ctx.fillText('CATCH LOG', px, 34);
  font(ctx, 15, 700);
  ctx.fillStyle = TEAL;
  ctx.textAlign = 'right';
  ctx.fillText('Day ' + state.day, x + 280, 34);
  ctx.textAlign = 'left';

  font(ctx, 36, 900);
  ctx.fillStyle = INK;
  const catchLabel = 'Catch ' + state.log.entries.length;
  ctx.fillText(catchLabel, px, 76);
  const cw = ctx.measureText(catchLabel).width;
  font(ctx, 18, 800);
  ctx.fillStyle = TEAL;
  ctx.fillText('Species ' + speciesFoundCount(state) + '/16', px + cw + 12, 76);

  fitText(ctx, coinsText(state.log.coinsToday) + ' coins today', px, 112, pw, 30, 900, GOLD);
  font(ctx, 17, 700);
  ctx.fillStyle = INK;
  ctx.fillText('Wallet ' + coinsText(state.coins) + ' coins', px, 138);

  // Daily quest box — the day's goal, always visible.
  ctx.fillStyle = '#fdf0d2';
  roundRect(ctx, px, 152, pw, 62, 12);
  ctx.fill();
  ctx.strokeStyle = state.quest.done ? '#3fae5a' : '#e0b45a';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  font(ctx, 14, 900);
  ctx.fillStyle = state.quest.done ? '#2c7d44' : GOLD;
  ctx.fillText(state.quest.done ? '★ DAILY QUEST DONE' : '★ DAILY QUEST', px + 12, 174);
  fitText(ctx, questProgressText(state.quest), px + 12, 198, pw - 24, 15.5, 700, INK);

  font(ctx, 16, 900);
  ctx.fillStyle = TEAL;
  ctx.fillText('LAST CATCHES', px, 244);
  let ry = 262;
  const rows = state.log.entries.slice(0, 4);
  if (rows.length === 0) {
    font(ctx, 16, 600);
    ctx.fillStyle = '#5d7378';
    ctx.fillText('No fish yet — first cast!', px, ry + 16);
    ry += 46;
  }
  for (const e of rows) {
    const sp = speciesById(e.speciesId);
    ctx.fillStyle = rarityOf(sp).frame;
    ctx.beginPath(); ctx.arc(px + 9, ry + 8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(23,50,58,0.35)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    fitText(ctx, e.name, px + 26, ry + 15, 168, 17.5, 800, INK);
    font(ctx, 15, 600);
    ctx.fillStyle = '#5d7378';
    ctx.fillText(e.kg.toFixed(1) + ' kg · ' + rarityOf(sp).label, px + 26, ry + 36);
    font(ctx, 18, 900);
    ctx.fillStyle = GOLD;
    ctx.textAlign = 'right';
    ctx.fillText('+' + e.price, x + 280, ry + 20);
    ctx.textAlign = 'left';
    ry += 48;
  }

  const gearY = 472;
  ctx.strokeStyle = '#e0d2ac';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(px, gearY - 22); ctx.lineTo(x + 280, gearY - 22); ctx.stroke();
  font(ctx, 16, 900);
  ctx.fillStyle = TEAL;
  ctx.fillText('RIGGED GEAR', px, gearY);
  font(ctx, 17.5, 700);
  ctx.fillStyle = INK;
  ctx.fillText(tackleById(state.gear.rod).name, px, gearY + 28);
  ctx.fillText(tackleById(state.gear.reel).name, px, gearY + 54);
  ctx.fillText(tackleById(state.gear.bait).name + '  (B to swap)', px, gearY + 80);

  ctx.strokeStyle = '#e0d2ac';
  ctx.beginPath(); ctx.moveTo(px, gearY + 100); ctx.lineTo(x + 280, gearY + 100); ctx.stroke();
  fitText(ctx, '16 species · 4 spots · 5 times · tide', px, gearY + 126, pw, 16.5, 800, TEAL);
  font(ctx, 15, 600);
  ctx.fillStyle = '#5d7378';
  ctx.fillText('1–4 spot · T wait · S shop', px, gearY + 152);
  ctx.fillText('L journal · R reset · M mute', px, gearY + 176);
  ctx.restore();
}

export function drawBottomBar(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#0b3d44';
  ctx.fillRect(0, 676, SCENE_W, 44);
  const hints = {
    idle: 'Hold SPACE / mouse to charge your cast',
    charging: 'Release in the gold band for a perfect channel cast!',
    casting: 'Cast away…',
    waiting: 'Read the shadow: twitch active fish, never twitch calm ones — strike on "!"',
    fight: 'Hold SPACE to reel at REST · let go on RUN / HEAD-SHAKE · slack drops the hook',
    landed: 'SPACE to cast again · S shop · L journal',
  };
  const hint = state.shopOpen
    ? '↑↓ choose tackle · ENTER buy / rig · S close shop'
    : state.journalOpen
      ? 'Species journal — rarity frames, silhouettes show where to hunt · L close'
      : hints[state.phase] || hints.idle;
  fitText(ctx, hint, 20, 705, 700, 18, 700, '#eaf6f4');
  font(ctx, 18, 900);
  ctx.fillStyle = '#ffd65a';
  ctx.textAlign = 'right';
  ctx.fillText('Catch ' + state.log.entries.length + ' · ' + coinsText(state.log.coinsToday) + ' coins today', SCENE_W - 18, 705);
  ctx.restore();
}

export function drawMessageToast(ctx, state) {
  if (!state.message || state.messageT <= 0) return;
  ctx.save();
  font(ctx, 19, 800);
  const w = Math.min(760, ctx.measureText(state.message).width + 44);
  const x = (SCENE_W - w) / 2;
  ctx.fillStyle = 'rgba(11,45,54,0.88)';
  roundRect(ctx, x, 116, w, 42, 21);
  ctx.fill();
  fitText(ctx, state.message, SCENE_W / 2, 144, w - 32, 19, 800, '#ffffff', 'center');
  ctx.restore();
}

// One card, one banner: the fight instruction lives inside the tension
// card, zone labels sit inside their segments, the marker never covers
// a word.
export function drawTensionCard(ctx, state) {
  const f = state.fight;
  if (!f) return;
  const x = 268, y = 588, w = 444, h = 80;
  ctx.save();
  ctx.fillStyle = 'rgba(255,246,223,0.96)';
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = f.phase === 'rest' ? '#3fae5a' : '#d93a2e';
  ctx.lineWidth = 3;
  ctx.stroke();
  font(ctx, 16, 900);
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText('LINE TENSION', x + 18, y + 26);
  font(ctx, 21, 900);
  ctx.fillStyle = f.phase === 'rest' ? '#2c7d44' : '#c22e20';
  ctx.textAlign = 'right';
  ctx.fillText(fightBanner(f), x + w - 18, y + 27);
  ctx.textAlign = 'left';

  const barX = x + 18, barY = y + 36, barW = w - 36, barH = 22;
  const zones = [
    { to: 0.55, color: '#3fae5a', label: 'SAFE' },
    { to: 0.82, color: '#f0a832', label: 'STRAIN' },
    { to: 1.0, color: '#d93a2e', label: 'SNAP!' },
  ];
  let from = 0;
  for (const z of zones) {
    ctx.fillStyle = z.color;
    ctx.fillRect(barX + barW * from, barY, barW * (z.to - from), barH);
    from = z.to;
  }
  // Marker first, zone words on top: the needle can never eat a label.
  const markerX = barX + barW * (f.tension / 100);
  ctx.fillStyle = '#17323a';
  ctx.fillRect(markerX - 2, barY - 4, 4, barH + 8);
  ctx.beginPath();
  ctx.moveTo(markerX - 8, barY - 12); ctx.lineTo(markerX + 8, barY - 12); ctx.lineTo(markerX, barY - 4);
  ctx.closePath(); ctx.fill();
  font(ctx, 14, 900);
  ctx.textAlign = 'center';
  from = 0;
  for (const z of zones) {
    const zw = barW * (z.to - from);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(23,50,58,0.45)';
    ctx.strokeText(z.label, barX + barW * from + zw / 2, barY + 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(z.label, barX + barW * from + zw / 2, barY + 16);
    from = z.to;
  }
  ctx.textAlign = 'left';

  // Fish stamina strip.
  font(ctx, 13, 700);
  ctx.fillStyle = '#5d7378';
  ctx.fillText('fish stamina', barX, y + h - 6);
  ctx.fillStyle = '#e4dcc4';
  ctx.fillRect(barX + 92, y + h - 15, barW - 92, 8);
  ctx.fillStyle = '#9b4de0';
  ctx.fillRect(barX + 92, y + h - 15, (barW - 92) * (f.stamina / 100), 8);
  ctx.restore();
}

export function drawPowerMeter(ctx, state, reach) {
  const c = state.cast;
  if (!c || !c.target) return;
  const x = 268, y = 596, w = 444, h = 72;
  ctx.save();
  ctx.fillStyle = 'rgba(255,246,223,0.96)';
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,50,58,0.25)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  font(ctx, 16, 900);
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText('CAST POWER', x + 18, y + 26);
  font(ctx, 19, 900);
  ctx.fillStyle = TEAL;
  ctx.textAlign = 'right';
  ctx.fillText(ZONE_LABELS[c.target.zone] + (c.target.perfect ? ' · PERFECT!' : ''), x + w - 18, y + 27);
  ctx.textAlign = 'left';
  const barX = x + 18, barY = y + 36, barW = w - 36, barH = 20;
  ctx.fillStyle = '#e4dcc4';
  ctx.fillRect(barX, barY, barW, barH);
  // Gold perfect band + rod reach cap.
  ctx.fillStyle = '#ffd65a';
  ctx.fillRect(barX + barW * 0.78, barY, barW * 0.10, barH);
  ctx.fillStyle = 'rgba(23,50,58,0.35)';
  ctx.fillRect(barX + barW * (reach / 100), barY - 3, 3, barH + 6);
  const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  grad.addColorStop(0, '#3fae5a');
  grad.addColorStop(0.6, '#f0a832');
  grad.addColorStop(1, '#d93a2e');
  ctx.fillStyle = grad;
  ctx.fillRect(barX, barY, barW * (c.power / 100), barH);
  font(ctx, 12.5, 700);
  ctx.fillStyle = '#5d7378';
  ctx.fillText('rod reach', barX + barW * (reach / 100) - 24, y + h - 4);
  ctx.restore();
}

// Rarity chip floating by the fish during a fight or on the catch card.
export function drawRarityChip(ctx, sp, kg, x, y) {
  const r = rarityOf(sp);
  const label = '★ ' + r.label.toUpperCase() + '  ' + sp.name + ' · ' + kg.toFixed(1) + ' kg';
  ctx.save();
  font(ctx, 18, 900);
  const w = ctx.measureText(label).width + 36;
  const cx = Math.max(12, Math.min(SCENE_W - w - 12, x - w / 2));
  ctx.fillStyle = 'rgba(255,246,223,0.96)';
  roundRect(ctx, cx, y, w, 36, 18);
  ctx.fill();
  ctx.strokeStyle = r.frame;
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.fillText(label, cx + w / 2, y + 24);
  ctx.restore();
}

export function drawCatchCard(ctx, state, t) {
  const landed = state.landed;
  if (!landed) return;
  const { sp, entry } = landed;
  const r = rarityOf(sp);
  const x = 34, y = 128, w = 404, h = 344;
  ctx.save();
  ctx.shadowColor = r.glow;
  ctx.shadowBlur = 34;
  ctx.fillStyle = 'rgba(255,250,238,0.97)';
  roundRect(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = r.frame;
  ctx.lineWidth = 5;
  ctx.stroke();

  font(ctx, 16, 900);
  ctx.fillStyle = r.frame;
  ctx.textAlign = 'left';
  ctx.fillText('★ ' + r.label.toUpperCase() + ' CATCH', x + 24, y + 36);
  if (entry.isNew) {
    font(ctx, 15, 900);
    const label = 'NEW SPECIES!';
    const bw = ctx.measureText(label).width + 24;
    ctx.fillStyle = '#d9542e';
    roundRect(ctx, x + w - bw - 20, y + 14, bw, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w - bw / 2 - 20, y + 35);
    ctx.textAlign = 'left';
  }

  drawFish(ctx, sp, x + w / 2 + 16, y + 132, 238, -0.06, { glow: true, flap: Math.sin(t * 5) * 0.6 });

  fitText(ctx, sp.name, x + w / 2, y + 238, w - 40, 31, 900, INK, 'center');
  font(ctx, 21, 800);
  ctx.fillStyle = TEAL;
  ctx.textAlign = 'center';
  ctx.fillText(entry.kg.toFixed(1) + ' kg  ·  ' + spotById(entry.spot).name + '  ·  ' + timeById(entry.time).name, x + w / 2, y + 272);
  font(ctx, 30, 900);
  ctx.fillStyle = GOLD;
  ctx.fillText('+' + entry.price + ' coins', x + w / 2, y + 312);
  ctx.restore();
}

const SHORT_NAMES = {
  mullet: 'Mullet', archer: 'Archerfish', flathead: 'Flathead', milkfish: 'Milkfish',
  queenfish: 'Queenfish', threadfin: 'Threadfin', snapper: 'Snapper', mudskipper: 'Mudskipper',
  jack: 'Mangrove Jack', cod: 'Estuary Cod', tarpon: 'Tarpon', knifefish: 'Knifefish',
  barramundi: 'Barramundi', trevally: 'Trevally', whipray: 'Whipray', sawfish: 'Sawfish',
};

// The collection grid: rarity frames, found fish in colour, silhouettes
// with a habitat hint for the rest.
export function drawJournalGrid(ctx, state, x, y, w, h, compact) {
  const entries = journalEntries(state);
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,238,0.97)';
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,50,58,0.28)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  font(ctx, compact ? 17 : 21, 900);
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText('SPECIES JOURNAL', x + 18, y + (compact ? 28 : 34));
  font(ctx, compact ? 15 : 18, 800);
  ctx.fillStyle = TEAL;
  ctx.textAlign = 'right';
  ctx.fillText(speciesFoundCount(state) + ' / 16 found', x + w - 18, y + (compact ? 28 : 34));
  ctx.textAlign = 'left';

  const gridY = y + (compact ? 40 : 48);
  const cellW = (w - 36 - 18) / 4;
  const cellH = (h - (gridY - y) - 16 - 18) / 4;
  entries.forEach((e, i) => {
    const cx = x + 18 + (i % 4) * (cellW + 6);
    const cy = gridY + Math.floor(i / 4) * (cellH + 6);
    const r = rarityOf(e.sp);
    ctx.fillStyle = e.found ? '#ffffff' : 'rgba(23,50,58,0.06)';
    roundRect(ctx, cx, cy, cellW, cellH, 10);
    ctx.fill();
    ctx.strokeStyle = r.frame;
    ctx.lineWidth = e.found ? 3 : 2;
    if (!e.found) ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    const fishLen = cellW * 0.60;
    if (e.found) {
      drawFish(ctx, e.sp, cx + cellW / 2 + fishLen * 0.08, cy + cellH * (compact ? 0.38 : 0.34), fishLen, -0.05, {});
    } else {
      drawFish(ctx, e.sp, cx + cellW / 2 + fishLen * 0.08, cy + cellH * (compact ? 0.38 : 0.34), fishLen, -0.05, { silhouette: true, alpha: 0.8 });
    }
    if (compact) {
      // Mini grid: one clean line per cell, nothing clipped.
      if (e.found) fitText(ctx, SHORT_NAMES[e.sp.id], cx + cellW / 2, cy + cellH - 8, cellW - 6, 11.5, 800, INK, 'center');
      else fitText(ctx, '???', cx + cellW / 2, cy + cellH - 8, cellW - 6, 12, 900, '#8a9aa0', 'center');
    } else {
      const nameY = cy + cellH * 0.74;
      if (e.found) {
        fitText(ctx, SHORT_NAMES[e.sp.id], cx + cellW / 2, nameY, cellW - 8, 15, 800, INK, 'center');
        fitText(ctx, 'x' + e.count + ' · best ' + e.bestKg.toFixed(1) + ' kg', cx + cellW / 2, nameY + 17, cellW - 8, 13, 600, '#5d7378', 'center');
      } else {
        fitText(ctx, '???', cx + cellW / 2, nameY, cellW - 8, 16, 900, '#8a9aa0', 'center');
        const hint = e.hint.replace('Mangrove Roots', 'Roots').replace('Sand Flat', 'Flat').replace('Deep Channel', 'Channel').replace('Jetty Pilings', 'Pilings');
        fitText(ctx, hint, cx + cellW / 2, nameY + 17, cellW - 6, 12.5, 700, r.frame, 'center');
      }
    }
  });
  ctx.restore();
}

export function drawShop(ctx, state) {
  const x = 24, y = 116, w = 932, h = 540;
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,238,0.97)';
  roundRect(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,50,58,0.3)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  font(ctx, 26, 900);
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText('TACKLE SHOP', x + 24, y + 40);
  font(ctx, 17, 700);
  ctx.fillStyle = '#5d7378';
  ctx.fillText('gear that changes the cast, the strain and the bite', x + 24, y + 66);
  font(ctx, 22, 900);
  ctx.fillStyle = GOLD;
  ctx.textAlign = 'right';
  ctx.fillText(coinsText(state.coins) + ' coins', x + w - 24, y + 40);
  ctx.textAlign = 'left';

  const listX = x + 24, listY = y + 84, listW = 560;
  const rowH = 43;
  TACKLE.forEach((item, i) => {
    const ry = listY + i * rowH;
    const row = shopRowState(state, item);
    const selected = state.shopSel === i;
    if (selected) {
      ctx.fillStyle = '#fdf0d2';
      roundRect(ctx, listX - 8, ry - 4, listW + 16, rowH - 4, 10);
      ctx.fill();
      ctx.strokeStyle = '#e0b45a';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    font(ctx, 13, 900);
    ctx.fillStyle = TEAL;
    ctx.fillText(item.family.toUpperCase(), listX, ry + 16);
    fitText(ctx, item.name, listX + 52, ry + 17, 238, 18, 800, INK);
    fitText(ctx, item.effect, listX + 52, ry + 35, 330, 13.5, 600, '#5d7378');
    font(ctx, 17, 900);
    ctx.textAlign = 'right';
    if (row.equipped) {
      ctx.fillStyle = '#2c7d44';
      ctx.fillText('RIGGED', listX + listW, ry + 24);
    } else if (row.owned) {
      ctx.fillStyle = TEAL;
      ctx.fillText('OWNED', listX + listW, ry + 24);
    } else {
      ctx.fillStyle = row.affordable ? GOLD : '#b0552e';
      ctx.fillText(coinsText(item.price) + ' c', listX + listW, ry + 24);
    }
    ctx.textAlign = 'left';
  });

  font(ctx, 15, 700);
  ctx.fillStyle = '#5d7378';
  ctx.fillText('↑↓ choose · ENTER buy / rig · S close', listX, y + h - 18);

  // Journal mini-grid beside the shelves: the collection goal in frame.
  drawJournalGrid(ctx, state, x + 616, y + 84, 292, 424, true);
  ctx.restore();
}

export { SPECIES };
