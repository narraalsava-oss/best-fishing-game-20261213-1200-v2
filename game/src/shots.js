// Deterministic screenshot states (?shot=cover|cast|catch|shop).
// Each is a rich mid-game moment rendered by the real game code — a
// legendary fight at the leap, a shadow nibbling in the flat zone, a
// rarity catch card beside the journal grid, the shop at dusk —
// never an empty opening frame.
import { speciesById } from './species-table.js';

function seedLog(state, entries, coinsToday, wallet, seen) {
  state.log.entries = entries.map(([id, kg, price]) => ({
    speciesId: id, name: speciesById(id).name, kg, price,
    isNew: false, spot: state.spot, time: state.time,
  }));
  state.log.seenSpecies = seen;
  state.log.caughtCount = {};
  state.log.bestKg = {};
  for (const [id, kg] of entries) {
    state.log.caughtCount[id] = (state.log.caughtCount[id] || 0) + 1;
    if (!state.log.bestKg[id] || kg > state.log.bestKg[id]) state.log.bestKg[id] = kg;
  }
  for (const id of seen) {
    if (!state.log.caughtCount[id]) {
      state.log.caughtCount[id] = 1;
      state.log.bestKg[id] = speciesById(id).kg[0] + 0.6;
    }
  }
  state.log.coinsToday = coinsToday;
  state.coins = wallet;
}

export function applyShot(state, name) {
  state.frozen = true;
  state.message = '';
  state.messageT = 0;
  if (name === 'cover') {
    state.spot = 'channel';
    state.time = 'dawn';
    state.tide = 'rising';
    state.gear = { rod: 'rod-carbon', reel: 'reel-drag', bait: 'crab' };
    state.owned = ['rod-bamboo', 'rod-fibreglass', 'rod-carbon', 'reel-hand', 'reel-spin', 'reel-drag', 'shrimp', 'worm', 'lure', 'crab'];
    seedLog(state, [
      ['barramundi', 6.2, 159], ['jack', 4.1, 141], ['queenfish', 3.1, 80],
      ['threadfin', 2.6, 76], ['snapper', 3.8, 115], ['mullet', 1.4, 22], ['archer', 0.9, 40],
    ], 1240, 1480,
    ['barramundi', 'jack', 'queenfish', 'threadfin', 'snapper', 'mullet', 'archer', 'milkfish', 'flathead']);
    state.quest = {
      kind: 'rarity', minRarity: 'rare', target: 2, progress: 1,
      reward: 300, text: 'Land 2 Rare-or-better fish', done: false, day: 1,
    };
    state.phase = 'fight';
    state.fight = {
      sp: speciesById('sawfish'), kg: 18.4, distance: 0.52, stamina: 46,
      tension: 74, phase: 'run', phaseT: 9, step: 0, holding: false,
      pegged: 0, slack: 0, leapT: 0.42, roll: 0, reelClickT: 0, splashT: 0.4,
      strength: 1.9,
    };
  } else if (name === 'cast') {
    state.spot = 'flat';
    state.time = 'morning';
    state.tide = 'rising';
    state.gear = { rod: 'rod-fibreglass', reel: 'reel-spin', bait: 'lure' };
    state.owned = ['rod-bamboo', 'rod-fibreglass', 'reel-hand', 'reel-spin', 'shrimp', 'lure'];
    seedLog(state, [
      ['threadfin', 2.9, 84], ['queenfish', 2.4, 66], ['milkfish', 1.8, 32],
      ['flathead', 1.9, 48], ['archer', 0.7, 33],
    ], 263, 512,
    ['threadfin', 'queenfish', 'milkfish', 'flathead', 'archer', 'mullet']);
    state.quest = {
      kind: 'weight', target: 14, progress: 9.7, reward: 260,
      text: 'Fill the bucket: 14 kg of fish', done: false, day: 1,
    };
    state.phase = 'waiting';
    state.cast = { power: 62, dir: 1, t: 1, target: { power: 62, effective: 62, x: 724, y: 512, zone: 'flat', perfect: false } };
    state.wait = {
      sp: speciesById('threadfin'), kg: 3.4, stage: 'nibble', timer: 9,
      nibblesLeft: 1, dip: 9, twitches: 1, shadowOff: 84, biteWindow: 0, patience: 9,
    };
    state.message = 'Active shadow — tap SPACE to twitch on the nibble!';
    state.messageT = 99;
  } else if (name === 'catch') {
    state.spot = 'roots';
    state.time = 'morning';
    state.tide = 'rising';
    state.gear = { rod: 'rod-fibreglass', reel: 'reel-spin', bait: 'lure' };
    state.owned = ['rod-bamboo', 'rod-fibreglass', 'reel-hand', 'reel-spin', 'shrimp', 'worm', 'lure'];
    seedLog(state, [
      ['barramundi', 8.6, 224], ['jack', 3.2, 106], ['queenfish', 3.1, 80],
      ['archer', 0.9, 40], ['threadfin', 2.6, 76], ['snapper', 3.8, 115],
      ['mullet', 1.4, 22], ['milkfish', 2.2, 40],
    ], 1372, 1372,
    ['barramundi', 'jack', 'queenfish', 'archer', 'threadfin', 'snapper', 'mullet', 'milkfish', 'flathead']);
    state.quest = {
      kind: 'rarity', minRarity: 'rare', target: 2, progress: 2,
      reward: 300, text: 'Land 2 Rare-or-better fish', done: true, day: 1,
    };
    state.phase = 'landed';
    const sp = speciesById('barramundi');
    state.landed = { sp, entry: { ...state.log.entries[0], isNew: true } };
    state.journalOpen = true;
  } else if (name === 'shop') {
    state.spot = 'jetty';
    state.time = 'dusk';
    state.tide = 'falling';
    state.gear = { rod: 'rod-fibreglass', reel: 'reel-spin', bait: 'shrimp' };
    state.owned = ['rod-bamboo', 'rod-fibreglass', 'reel-hand', 'reel-spin', 'shrimp', 'worm', 'lure'];
    seedLog(state, [
      ['snapper', 4.1, 124], ['cod', 5.6, 163], ['jack', 2.8, 102],
      ['barramundi', 3.9, 111], ['queenfish', 2.2, 62], ['archer', 1.0, 43],
      ['threadfin', 2.2, 66], ['mullet', 1.6, 26], ['milkfish', 1.9, 34],
    ], 731, 1180,
    ['snapper', 'cod', 'jack', 'barramundi', 'queenfish', 'archer', 'threadfin', 'mullet', 'milkfish', 'flathead']);
    state.quest = {
      kind: 'species', speciesId: 'jack', target: 3, progress: 1,
      reward: 320, text: 'Land 3 Mangrove Jack before dusk', done: false, day: 1,
    };
    state.phase = 'idle';
    state.shopOpen = true;
    state.shopSel = 2;
  }
}
