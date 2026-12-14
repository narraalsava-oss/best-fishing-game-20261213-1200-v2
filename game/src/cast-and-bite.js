// Cast and bite: hold to charge a ping-pong power meter, release to
// throw into the shallows / flat / channel zone your rod can reach,
// then read the water. A shadow slides in, nibbles tease, and the real
// bite dips deep with a "!". Calm fish spook if you twitch; active fish
// only commit after a twitch on the nibble. Strike late and the bait
// is stolen; strike on a nibble and the shadow bolts.
import { pickSpeciesForCast, rollWeightKg } from './species-table.js';
import { gearStats } from './tackle-shop.js';

// Cast geometry: the jetty deck ends near x=430, open water runs to the
// side panel at x=980. Power maps onto that span; rod reach caps it.
export const WATER_LEFT = 452;
export const WATER_RIGHT = 948;
export const BOBBER_Y = 512;

export function zoneForPower(effectivePower) {
  if (effectivePower < 38) return 'shallows';
  if (effectivePower < 72) return 'flat';
  return 'channel';
}

export const ZONE_LABELS = {
  shallows: 'SHALLOWS',
  flat: 'FLAT',
  channel: 'CHANNEL',
};

export function castTargetFor(state, power) {
  const stats = gearStats(state);
  const effective = Math.min(power, stats.reach);
  const x = WATER_LEFT + (WATER_RIGHT - WATER_LEFT) * (effective / 100);
  const perfect = power >= 78 && power <= 88 && effective >= 72;
  return { power, effective, x, y: BOBBER_Y, zone: zoneForPower(effective), perfect };
}

export function startCharge(state) {
  state.phase = 'charging';
  state.cast = { power: 0, dir: 1, t: 0, target: null };
}

export function updateCharge(state, dt) {
  const c = state.cast;
  c.t += dt;
  c.power += c.dir * dt * 118; // full sweep in ~0.85 s, ping-pong
  if (c.power >= 100) { c.power = 100; c.dir = -1; }
  if (c.power <= 0) { c.power = 0; c.dir = 1; }
  c.target = castTargetFor(state, c.power);
}

export function releaseCast(state) {
  const target = castTargetFor(state, state.cast.power);
  state.cast.target = target;
  state.cast.flightT = 0;
  state.phase = 'casting';
  state.events.push('cast');
  return target;
}

export function updateCastFlight(state, dt) {
  state.cast.flightT += dt * 1.9;
  if (state.cast.flightT >= 1) {
    landBobber(state);
  }
}

// The bobber lands, the species for this cast is drawn from the habitat
// table, and its shadow starts sliding toward the bait.
export function landBobber(state) {
  const target = state.cast.target;
  const sp = pickSpeciesForCast(state.rng, state.spot, state.time, state.tide, target.zone, state.gear.bait);
  state.phase = 'waiting';
  state.wait = {
    sp,
    kg: rollWeightKg(state.rng, sp),
    stage: 'approach',       // approach -> nibble -> bite
    timer: 1.1 + state.rng() * 1.6 - (target.perfect ? 0.5 : 0),
    nibblesLeft: 1 + Math.floor(state.rng() * 2),
    dip: 0,
    twitches: 0,
    shadowOff: 150 + state.rng() * 90,
    biteWindow: 0,
    patience: 14,
  };
  state.events.push('plip');
  state.message = target.perfect
    ? 'Perfect cast into the ' + ZONE_LABELS[target.zone].toLowerCase() + ' — +25% value. Read the shadow…'
    : 'Cast into the ' + ZONE_LABELS[target.zone].toLowerCase() + '. Read the shadow…';
  state.messageT = 3.2;
}

export function updateWaiting(state, dt) {
  const w = state.wait;
  if (!w) return;
  w.patience -= dt;
  w.dip = Math.max(0, w.dip - dt * 26);
  if (w.stage === 'approach') {
    w.shadowOff = Math.max(26, w.shadowOff - dt * 55);
    w.timer -= dt;
    if (w.timer <= 0) {
      w.stage = 'nibble';
      w.timer = 0.55 + state.rng() * 0.5;
      w.dip = 7;
      state.events.push('nibble');
    }
  } else if (w.stage === 'nibble') {
    w.shadowOff = Math.max(14, w.shadowOff - dt * 22);
    w.timer -= dt;
    if (w.timer <= 0) {
      w.nibblesLeft -= 1;
      if (w.nibblesLeft > 0) {
        w.timer = 0.6 + state.rng() * 0.6;
        w.dip = 8;
        state.events.push('nibble');
      } else if (w.sp.temperament === 'active' && w.twitches === 0) {
        // Active fish circle until the lure moves. No twitch, no bite.
        w.nibblesLeft = 1;
        w.timer = 0.9;
        state.message = 'Active shadow — tap SPACE to twitch the lure!';
        state.messageT = 1.6;
      } else {
        w.stage = 'bite';
        w.biteWindow = 0.95;
        w.dip = 17;
        state.events.push('bite');
      }
    }
  } else if (w.stage === 'bite') {
    w.dip = 17;
    w.biteWindow -= dt;
    if (w.biteWindow <= 0) {
      state.phase = 'idle';
      state.wait = null;
      state.message = 'Too slow — the bait is stolen. Cast again.';
      state.messageT = 3;
      state.events.push('slip');
    }
  }
  if (w.patience <= 0 && state.phase === 'waiting') {
    state.phase = 'idle';
    state.wait = null;
    state.message = 'The shadow drifts away. Try another spot, bait or hour.';
    state.messageT = 3;
  }
}

// A press while waiting is either a twitch (tap during nibble) or the
// strike (press on the deep bite). Returns 'fight' when hooked.
export function pressWhileWaiting(state) {
  const w = state.wait;
  if (!w) return null;
  if (w.stage === 'bite') {
    return 'fight';
  }
  if (w.stage === 'nibble') {
    if (w.sp.temperament === 'calm') {
      state.phase = 'idle';
      state.wait = null;
      state.message = 'Spooked! Calm fish want a still bait — never twitch.';
      state.messageT = 3.2;
      state.events.push('splash');
      return 'spooked';
    }
    w.twitches += 1;
    w.dip = 10;
    state.events.push('nibble');
    state.message = 'Twitch! The shadow turns back…';
    state.messageT = 1.4;
    return 'twitch';
  }
  // Pressing during approach just lifts the bobber — a wasted cast.
  state.phase = 'idle';
  state.wait = null;
  state.message = 'Reeled in too soon. Let the shadow reach the bobber.';
  state.messageT = 2.6;
  return 'lifted';
}
