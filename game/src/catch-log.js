// The permanent catch log and species journal: every landed fish is
// counted, weighed, priced and remembered. The journal grid sells the
// collection goal — rarity frames for found species, silhouettes with a
// habitat hint for the ones still out there.
import { SPECIES, speciesById } from './species-table.js';
import { spotById, timeById } from './spots-tides-times.js';

export function createCatchLog() {
  return {
    entries: [],          // newest first: {speciesId,name,kg,price,isNew,spot,time}
    seenSpecies: [],      // species ids ever landed
    bestKg: {},           // speciesId -> heaviest landed
    caughtCount: {},      // speciesId -> times landed
    coinsToday: 0,
    totalKg: 0,
  };
}

export function recordCatch(state, sp, kg, price) {
  const isNew = !state.log.seenSpecies.includes(sp.id);
  const entry = {
    speciesId: sp.id, name: sp.name, kg, price, isNew,
    spot: state.spot, time: state.time,
  };
  state.log.entries.unshift(entry);
  if (isNew) state.log.seenSpecies.push(sp.id);
  state.log.caughtCount[sp.id] = (state.log.caughtCount[sp.id] || 0) + 1;
  if (!state.log.bestKg[sp.id] || kg > state.log.bestKg[sp.id]) state.log.bestKg[sp.id] = kg;
  state.log.coinsToday += price;
  state.log.totalKg = Math.round((state.log.totalKg + kg) * 10) / 10;
  state.coins += price;
  return entry;
}

export function journalEntries(state) {
  return SPECIES.map(sp => {
    const found = state.log.seenSpecies.includes(sp.id);
    return {
      sp,
      found,
      count: state.log.caughtCount[sp.id] || 0,
      bestKg: state.log.bestKg[sp.id] || 0,
      hint: spotById(sp.spots[0]).name + ' · ' + timeById(sp.times[0]).name,
    };
  });
}

export function speciesFoundCount(state) {
  return state.log.seenSpecies.length;
}

export function lastCatchSummary(state) {
  const e = state.log.entries[0];
  if (!e) return 'No fish yet today';
  return speciesById(e.speciesId).name + ' ' + e.kg.toFixed(1) + ' kg · +' + e.price;
}
