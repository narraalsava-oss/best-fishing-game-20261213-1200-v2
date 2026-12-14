// The sixteen mangrove species of ARUS PAGI: rarity ladder, habitat
// (spot + time + tide + cast zone), temperament, fight style, weight,
// price, and the colours/pattern the fish renderer paints from.

export const RARITIES = {
  common:    { id: 'common',    label: 'Common',    frame: '#9aa5a1', glow: 'rgba(154,165,161,0.35)', weight: 100 },
  uncommon:  { id: 'uncommon',  label: 'Uncommon',  frame: '#3fae5a', glow: 'rgba(63,174,90,0.40)',   weight: 55 },
  rare:      { id: 'rare',      label: 'Rare',      frame: '#2f7fe0', glow: 'rgba(47,127,224,0.45)',  weight: 26 },
  epic:      { id: 'epic',      label: 'Epic',      frame: '#9b4de0', glow: 'rgba(155,77,224,0.50)',  weight: 11 },
  legendary: { id: 'legendary', label: 'Legendary', frame: '#e8a812', glow: 'rgba(232,168,18,0.55)',  weight: 4 },
};

export const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

// pattern: scales | stripes | spots | bands | plain | ribbon | ray | saw
// temperament: calm (spooks if you twitch) | active (wants a twitch)
// fight: steady | runner | shaker
export const SPECIES = [
  { id: 'mullet', name: 'Greenback Mullet', rarity: 'common', spots: ['flat', 'jetty'], times: ['morning', 'midday', 'dusk'], tide: 'rising', zone: 'shallows', temperament: 'calm', fight: 'steady', kg: [0.4, 1.8], pricePerKg: 16, bait: 'worm', depth: 0.30, colors: { back: '#4d7a52', side: '#b9cdb4', belly: '#f2f4e4', fin: '#7d9b76', accent: '#33523a' }, pattern: 'scales' },
  { id: 'archer', name: 'Spotted Archerfish', rarity: 'common', spots: ['roots'], times: ['morning', 'midday'], tide: 'any', zone: 'shallows', temperament: 'active', fight: 'shaker', kg: [0.3, 1.1], pricePerKg: 34, bait: 'lure', depth: 0.42, colors: { back: '#8a7a4a', side: '#e3d9b8', belly: '#faf3dc', fin: '#c9b578', accent: '#4a3d22' }, pattern: 'spots' },
  { id: 'flathead', name: 'Sand Flathead', rarity: 'common', spots: ['flat'], times: ['midday', 'dusk'], tide: 'falling', zone: 'flat', temperament: 'calm', fight: 'steady', kg: [0.6, 2.6], pricePerKg: 22, bait: 'shrimp', depth: 0.22, colors: { back: '#8a6b45', side: '#c8ab7d', belly: '#efe3c8', fin: '#a98a5c', accent: '#5d452a' }, pattern: 'spots' },
  { id: 'milkfish', name: 'Silver Milkfish', rarity: 'common', spots: ['flat', 'channel'], times: ['dawn', 'morning', 'midday'], tide: 'rising', zone: 'flat', temperament: 'active', fight: 'runner', kg: [0.8, 3.2], pricePerKg: 18, bait: 'worm', depth: 0.28, colors: { back: '#5d7d8a', side: '#cfdde2', belly: '#ffffff', fin: '#93aeb8', accent: '#3d5561' }, pattern: 'scales' },
  { id: 'queenfish', name: 'Silver Queenfish', rarity: 'uncommon', spots: ['channel', 'jetty'], times: ['dawn', 'morning', 'dusk'], tide: 'any', zone: 'channel', temperament: 'active', fight: 'runner', kg: [1.2, 4.5], pricePerKg: 24, bait: 'lure', depth: 0.30, colors: { back: '#3e6b8a', side: '#bcd6e2', belly: '#f4fafc', fin: '#7fa8bc', accent: '#274a61' }, pattern: 'spots' },
  { id: 'threadfin', name: 'Blue Threadfin', rarity: 'uncommon', spots: ['flat', 'channel'], times: ['morning', 'dusk'], tide: 'rising', zone: 'flat', temperament: 'active', fight: 'shaker', kg: [1.0, 4.0], pricePerKg: 26, bait: 'shrimp', depth: 0.34, colors: { back: '#2e5f9e', side: '#8fc3e8', belly: '#eaf6ff', fin: '#5b97cc', accent: '#1d4068' }, pattern: 'stripes' },
  { id: 'snapper', name: 'Golden Snapper', rarity: 'uncommon', spots: ['roots', 'jetty'], times: ['dusk', 'night', 'dawn'], tide: 'any', zone: 'flat', temperament: 'calm', fight: 'steady', kg: [1.0, 4.2], pricePerKg: 28, bait: 'crab', depth: 0.40, colors: { back: '#c96a2e', side: '#f0b35e', belly: '#fdeecb', fin: '#e08a3e', accent: '#8a451a' }, pattern: 'scales' },
  { id: 'mudskipper', name: 'Bulge-Eye Mudskipper', rarity: 'uncommon', spots: ['roots', 'flat'], times: ['midday'], tide: 'falling', zone: 'shallows', temperament: 'active', fight: 'shaker', kg: [0.2, 0.7], pricePerKg: 55, bait: 'worm', depth: 0.36, colors: { back: '#5d6b3a', side: '#a8b078', belly: '#eef0d8', fin: '#7d8c52', accent: '#39441f' }, pattern: 'spots' },
  { id: 'jack', name: 'Crimson Mangrove Jack', rarity: 'rare', spots: ['roots', 'jetty'], times: ['dawn', 'dusk', 'night'], tide: 'rising', zone: 'flat', temperament: 'active', fight: 'runner', kg: [1.5, 6.0], pricePerKg: 30, bait: 'crab', depth: 0.42, colors: { back: '#a8231a', side: '#e04a2a', belly: '#ffb37a', fin: '#c93a20', accent: '#6e130d' }, pattern: 'bands' },
  { id: 'cod', name: 'Mottled Estuary Cod', rarity: 'rare', spots: ['roots', 'channel'], times: ['night', 'dusk'], tide: 'falling', zone: 'channel', temperament: 'calm', fight: 'steady', kg: [2.0, 8.0], pricePerKg: 26, bait: 'crab', depth: 0.44, colors: { back: '#4a4238', side: '#8a7a5e', belly: '#d8c9a8', fin: '#6b5d47', accent: '#2e2820' }, pattern: 'spots' },
  { id: 'tarpon', name: 'Chrome Tarpon', rarity: 'rare', spots: ['channel', 'jetty'], times: ['dawn', 'night'], tide: 'rising', zone: 'channel', temperament: 'active', fight: 'runner', kg: [3.0, 11.0], pricePerKg: 22, bait: 'lure', depth: 0.36, colors: { back: '#2e4a5e', side: '#a8c8d8', belly: '#ffffff', fin: '#6b93a8', accent: '#1a2f3d' }, pattern: 'scales' },
  { id: 'knifefish', name: 'Clown Knifefish', rarity: 'rare', spots: ['roots'], times: ['night', 'dawn'], tide: 'any', zone: 'shallows', temperament: 'calm', fight: 'shaker', kg: [0.8, 3.0], pricePerKg: 40, bait: 'shrimp', depth: 0.30, colors: { back: '#7a8a99', side: '#c3ced6', belly: '#f2f6f8', fin: '#93a5b3', accent: '#22282e' }, pattern: 'ribbon' },
  { id: 'barramundi', name: 'Silver Barramundi', rarity: 'epic', spots: ['roots', 'channel'], times: ['dawn', 'dusk', 'night'], tide: 'rising', zone: 'channel', temperament: 'active', fight: 'runner', kg: [3.0, 12.0], pricePerKg: 24, bait: 'lure', depth: 0.40, colors: { back: '#46606e', side: '#b8ccd4', belly: '#fdfdf4', fin: '#7d99a6', accent: '#2c4049' }, pattern: 'scales' },
  { id: 'trevally', name: 'Giant Trevally', rarity: 'epic', spots: ['channel', 'jetty'], times: ['morning', 'midday'], tide: 'rising', zone: 'channel', temperament: 'active', fight: 'runner', kg: [4.0, 16.0], pricePerKg: 20, bait: 'lure', depth: 0.46, colors: { back: '#33526b', side: '#7fa3ba', belly: '#e8f2f6', fin: '#527a94', accent: '#1d3347' }, pattern: 'plain' },
  { id: 'whipray', name: 'Mangrove Whipray', rarity: 'epic', spots: ['flat', 'channel'], times: ['dusk', 'night'], tide: 'falling', zone: 'flat', temperament: 'calm', fight: 'steady', kg: [3.0, 14.0], pricePerKg: 18, bait: 'crab', depth: 0.16, colors: { back: '#6b5a44', side: '#9a8464', belly: '#f0e6d2', fin: '#7d6a4f', accent: '#453a2a' }, pattern: 'ray' },
  { id: 'sawfish', name: 'River Sawfish', rarity: 'legendary', spots: ['channel'], times: ['dawn', 'night'], tide: 'rising', zone: 'channel', temperament: 'calm', fight: 'runner', kg: [8.0, 26.0], pricePerKg: 16, bait: 'crab', depth: 0.20, colors: { back: '#43563f', side: '#8fa583', belly: '#eef2dc', fin: '#67785e', accent: '#2c3a2a' }, pattern: 'saw' },
];

export function speciesById(id) {
  return SPECIES.find(s => s.id === id) || SPECIES[0];
}

export function rarityOf(sp) {
  return RARITIES[sp.rarity];
}

// Habitat weighting: a species only bites where it lives, but the cast
// zone, the tide and the bait each bend the odds hard. Bait never moves
// a species out of its habitat — it only pulls its favourites closer.
export function speciesWeight(sp, spot, time, tide, zone, baitId) {
  if (!sp.spots.includes(spot)) return 0;
  if (!sp.times.includes(time)) return 0;
  let w = RARITIES[sp.rarity].weight;
  if (sp.zone === zone) w *= 2.6; else w *= 0.35;
  if (sp.tide !== 'any') w *= sp.tide === tide ? 1.9 : 0.45;
  if (sp.bait === baitId) w *= 3.0;
  return w;
}

export function pickSpeciesForCast(rng, spot, time, tide, zone, baitId) {
  const pool = SPECIES
    .map(sp => ({ sp, w: speciesWeight(sp, spot, time, tide, zone, baitId) }))
    .filter(e => e.w > 0);
  if (pool.length === 0) {
    // Dead water for this hour: the mullet always patrols somewhere.
    const fallback = SPECIES.filter(sp => sp.rarity === 'common');
    return fallback[Math.floor(rng() * fallback.length)];
  }
  let total = 0;
  for (const e of pool) total += e.w;
  let roll = rng() * total;
  for (const e of pool) {
    roll -= e.w;
    if (roll <= 0) return e.sp;
  }
  return pool[pool.length - 1].sp;
}

export function rollWeightKg(rng, sp) {
  const [lo, hi] = sp.kg;
  const t = Math.pow(rng(), 1.35); // most fish mid-size, trophies rare
  return Math.round((lo + (hi - lo) * t) * 10) / 10;
}

export function priceForCatch(sp, kg, perfectCast) {
  const base = Math.round(kg * sp.pricePerKg + RARITY_ORDER.indexOf(sp.rarity) * 9);
  return perfectCast ? Math.round(base * 1.25) : base;
}
