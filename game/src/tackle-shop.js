// The tackle shop: ten items in three families. Rods reach further cast
// zones, reel-and-line sets wind faster and strain slower, baits pull
// their favourite species. Every effect here is read by the cast, bite
// and fight code — nothing is decoration.

export const TACKLE = [
  { id: 'rod-bamboo',     family: 'rod',  name: 'Bamboo Rod',      price: 0,   effect: 'Reach 62 · soft bend',        reach: 62 },
  { id: 'rod-fibreglass', family: 'rod',  name: 'Fibreglass Rod',  price: 420, effect: 'Reach 82 · firmer strike',    reach: 82 },
  { id: 'rod-carbon',     family: 'rod',  name: 'Carbon Rod',      price: 980, effect: 'Reach 100 · channel casts',   reach: 100 },
  { id: 'reel-hand',      family: 'reel', name: 'Hand Line',       price: 0,   effect: 'Wind 1.0x · strain fast',     wind: 1.0,  strain: 1.25 },
  { id: 'reel-spin',      family: 'reel', name: 'Spin Reel + Braid', price: 380, effect: 'Wind 1.35x · strain slower', wind: 1.35, strain: 0.85 },
  { id: 'reel-drag',      family: 'reel', name: 'Drag Reel + Leader', price: 860, effect: 'Wind 1.6x · strain slowest', wind: 1.6,  strain: 0.62 },
  { id: 'shrimp', family: 'bait', name: 'Live Shrimp',  price: 0,   effect: 'Pulls threadfin, cod, knifefish' },
  { id: 'worm',   family: 'bait', name: 'Blood Worm',   price: 60,  effect: 'Pulls mullet, milkfish, mudskipper' },
  { id: 'lure',   family: 'bait', name: 'Silver Lure',  price: 150, effect: 'Pulls archer, queenfish, tarpon, barra' },
  { id: 'crab',   family: 'bait', name: 'Mud Crab',     price: 240, effect: 'Pulls jack, snapper, ray, sawfish' },
];

export function tackleById(id) {
  return TACKLE.find(t => t.id === id) || TACKLE[0];
}

export function gearStats(state) {
  const rod = tackleById(state.gear.rod);
  const reel = tackleById(state.gear.reel);
  return {
    reach: rod.reach || 62,
    wind: reel.wind || 1,
    strain: reel.strain || 1,
    bait: state.gear.bait,
  };
}

export function shopRowState(state, item) {
  const owned = state.owned.includes(item.id);
  const equipped = state.gear[item.family] === item.id;
  return { owned, equipped, affordable: state.coins >= item.price };
}

// Buy if unowned and affordable, otherwise equip. Returns a message for
// the HUD and a sound event name, or null when nothing changed.
export function buyOrEquip(state, item) {
  const row = shopRowState(state, item);
  if (row.equipped) return { message: item.name + ' is already rigged.', sound: 'tick' };
  if (!row.owned) {
    if (!row.affordable) return { message: 'Not enough coins for ' + item.name + '.', sound: 'deny' };
    state.coins -= item.price;
    state.owned.push(item.id);
    state.gear[item.family] = item.id;
    return { message: 'Bought and rigged: ' + item.name + '.', sound: 'buy' };
  }
  state.gear[item.family] = item.id;
  return { message: 'Rigged: ' + item.name + '.', sound: 'tick' };
}

// B cycles through owned baits only — you cannot rig what you never bought.
export function cycleBait(state) {
  const baits = TACKLE.filter(t => t.family === 'bait' && state.owned.includes(t.id));
  const i = baits.findIndex(t => t.id === state.gear.bait);
  const next = baits[(i + 1) % baits.length];
  state.gear.bait = next.id;
  return next;
}
