// The tension fight: hold to reel while the fish rests, let go when it
// runs or head-shakes. Reeling through a run pegs the tension and the
// line snaps; leaving slack too long drops the hook. Stamina drains
// when you gain line, and a tired fish rolls and leaps where you can
// see its weight. Gear bends every number here.
import { gearStats } from './tackle-shop.js';
import { RARITY_ORDER } from './species-table.js';

const PHASE_PLANS = {
  steady: [['rest', 2.2], ['run', 1.1], ['rest', 2.0], ['shake', 0.9]],
  runner: [['run', 1.6], ['rest', 1.5], ['run', 1.3], ['rest', 1.8], ['shake', 0.8]],
  shaker: [['shake', 1.0], ['rest', 1.7], ['shake', 1.1], ['run', 1.0], ['rest', 1.6]],
};

export function startFight(state, sp, kg) {
  const rarityBoost = RARITY_ORDER.indexOf(sp.rarity);
  state.phase = 'fight';
  state.fight = {
    sp,
    kg,
    distance: 0.82,                    // 1 = far out, 0 = at the jetty
    stamina: 100,
    tension: 34,
    phase: 'run',                      // the hook-set surge
    phaseT: 0,
    step: 0,
    holding: false,
    pegged: 0,                         // seconds pinned at max tension
    slack: 0,                          // seconds with a loose line
    leapT: -1,                         // >=0 while airborne
    roll: 0,
    reelClickT: 0,
    splashT: 0,
    strength: 0.75 + kg * 0.055 + rarityBoost * 0.16,
  };
  state.message = 'Hooked! ' + sp.name + ' — reel at REST, let go on the RUN.';
  state.messageT = 3.4;
  state.events.push('splash');
}

function nextPhase(state) {
  const f = state.fight;
  const plan = PHASE_PLANS[f.sp.fight] || PHASE_PLANS.steady;
  f.step = (f.step + 1) % plan.length;
  const [phase, dur] = plan[f.step];
  f.phase = phase;
  f.phaseT = dur * (0.8 + state.rng() * 0.5) * (f.stamina < 35 ? 0.75 : 1);
  if (phase === 'run' && f.stamina < 62 && f.leapT < 0 && state.rng() < 0.75) {
    f.leapT = 0;
    state.events.push('splash');
  }
  if (phase !== 'rest') state.events.push('strain');
}

export function fightBanner(fight) {
  if (!fight) return '';
  if (fight.phase === 'run') return 'RUN! Let go!';
  if (fight.phase === 'shake') return 'HEAD-SHAKE! Let go!';
  return 'REST — reel now!';
}

// Advances the fight one tick. Returns 'landed' | 'snapped' | 'slipped'
// | null. The caller settles coins/log/quest on 'landed'.
export function updateFight(state, dt, holding) {
  const f = state.fight;
  if (!f) return null;
  const stats = gearStats(state);
  f.holding = holding;
  f.phaseT -= dt;
  if (f.phaseT <= 0) nextPhase(state);
  if (f.leapT >= 0) {
    f.leapT += dt * 1.15;
    if (f.leapT >= 1) { f.leapT = -1; f.splashT = 0.5; state.events.push('splash'); }
  }
  f.splashT = Math.max(0, f.splashT - dt);
  f.roll = f.stamina < 40 ? Math.min(1, f.roll + dt * 0.8) : Math.max(0, f.roll - dt);

  const tired = 1 - f.stamina / 160; // tired fish pull weaker
  if (holding) {
    const surge = f.phase === 'run' ? 2.15 : f.phase === 'shake' ? 1.55 : 0.72;
    f.tension += dt * 34 * surge * f.strength * tired * stats.strain;
    const gain = f.phase === 'rest' ? 0.115 : f.phase === 'shake' ? 0.02 : -0.01;
    f.distance -= dt * gain * stats.wind;
    f.stamina -= dt * (f.phase === 'rest' ? 9.5 : 4.5) * stats.wind;
    f.reelClickT -= dt;
    if (f.reelClickT <= 0) {
      f.reelClickT = Math.max(0.05, 0.16 - f.tension / 900);
      state.events.push('reelClick');
    }
  } else {
    f.tension -= dt * 46;
    if (f.phase === 'run') f.distance += dt * 0.075 * f.strength * tired;
    if (f.phase === 'shake') f.distance += dt * 0.03;
    f.stamina -= dt * 1.6;
  }
  f.tension = Math.max(0, Math.min(100, f.tension));
  f.distance = Math.max(0, Math.min(1, f.distance));
  f.stamina = Math.max(0, f.stamina);

  if (f.tension >= 99) f.pegged += dt; else f.pegged = Math.max(0, f.pegged - dt * 2);
  if (f.pegged > 0.55) return 'snapped';

  if (f.tension < 7 && f.phase !== 'run') f.slack += dt;
  else f.slack = Math.max(0, f.slack - dt * 2.5);
  if (f.slack > 2.1) return 'slipped';

  if (f.distance <= 0.10 && f.stamina < 42) return 'landed';
  if (f.distance <= 0.03) return 'landed';
  return null;
}

export function fightFishPosition(state, time) {
  const f = state.fight;
  const x = 500 + f.distance * 400;
  let y = 512 + Math.sin(time * 2.2) * 5;
  let angle = -0.12;
  if (f.leapT >= 0) {
    const t = f.leapT;
    y = 512 - Math.sin(t * Math.PI) * 168;
    angle = -0.85 + t * 1.5;
  } else if (f.roll > 0) {
    angle = -0.12 + f.roll * 0.5 * Math.sin(time * 3.1);
    y -= f.roll * 16;
  }
  return { x, y, angle };
}
