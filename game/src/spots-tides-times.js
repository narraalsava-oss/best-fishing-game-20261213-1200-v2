// Four spots, five times of day, and the tide that turns between them.
// Each time owns a full sky/water palette so the whole diorama relights;
// each spot owns the accent the renderer draws (roots, sand, channel,
// pilings) and the water depth the cast zones land in.

export const SPOTS = [
  { id: 'roots',   name: 'Mangrove Roots',  key: '1', blurb: 'Shaded roots, ambush fish', depth: 0.55 },
  { id: 'flat',    name: 'Sand Flat',       key: '2', blurb: 'Bright shallows, sight fish', depth: 0.30 },
  { id: 'channel', name: 'Deep Channel',    key: '3', blurb: 'Dark water, big runners', depth: 0.90 },
  { id: 'jetty',   name: 'Jetty Pilings',   key: '4', blurb: 'Posts and shadow lines', depth: 0.65 },
];

export const TIMES = [
  { id: 'dawn',    name: 'Dawn',    clock: '05:50', sun: [0.78, 0.86] },
  { id: 'morning', name: 'Morning', clock: '08:15', sun: [0.72, 0.30] },
  { id: 'midday',  name: 'Midday',  clock: '12:40', sun: [0.52, 0.14] },
  { id: 'dusk',    name: 'Dusk',    clock: '18:20', sun: [0.80, 0.88] },
  { id: 'night',   name: 'Night',   clock: '21:05', sun: [0.76, 0.22] },
];

export function spotById(id) { return SPOTS.find(s => s.id === id) || SPOTS[0]; }
export function timeById(id) { return TIMES.find(t => t.id === id) || TIMES[1]; }
export function nextTimeId(id) {
  const i = TIMES.findIndex(t => t.id === id);
  return TIMES[(i + 1) % TIMES.length].id;
}

// Tide runs on its own clock: it rises for half a cycle, then falls.
// Waiting an hour (T) or landing fish advances it, so the HUD tide
// state genuinely opens and closes habitat windows during a day.
export function tideLabel(tide) {
  return tide === 'rising' ? 'Tide rising' : 'Tide falling';
}
export function tideArrow(tide) {
  return tide === 'rising' ? '▲' : '▼';
}

// Painterly palettes: sky top -> horizon, far/mid/near mangrove greens,
// water surface -> deep, sun core/glow, cloud light/shade, panel ink.
export const PALETTES = {
  dawn: {
    skyTop: '#7d9fd4', skyMid: '#e8b7a0', skyLow: '#fbe3b8',
    sun: '#fff3c4', sunGlow: 'rgba(255,196,110,0.55)',
    cloudLight: '#fff6ea', cloudShade: '#d9a8a0',
    farTree: '#8fb0a4', midTree: '#4d7d63', nearTree: '#2c5a3e', nearLeaf: '#3f7d50',
    waterTop: '#7fc4bd', waterMid: '#3d9a9e', waterDeep: '#1d6a74',
    sand: '#f0dcb2', sparkle: 'rgba(255,230,170,0.85)',
    mist: 'rgba(255,240,220,0.35)',
  },
  morning: {
    skyTop: '#4fa8e0', skyMid: '#9fd4f0', skyLow: '#e2f4f4',
    sun: '#fffbe8', sunGlow: 'rgba(255,244,180,0.50)',
    cloudLight: '#ffffff', cloudShade: '#bcd9ea',
    farTree: '#93bda6', midTree: '#4a8560', nearTree: '#27603c', nearLeaf: '#3d8a52',
    waterTop: '#5fd0c8', waterMid: '#22a3a8', waterDeep: '#0f6e7d',
    sand: '#f6e7bd', sparkle: 'rgba(255,255,240,0.9)',
    mist: 'rgba(240,252,250,0.25)',
  },
  midday: {
    skyTop: '#2f8fd8', skyMid: '#7cc4ee', skyLow: '#d8f2f2',
    sun: '#ffffff', sunGlow: 'rgba(255,252,210,0.45)',
    cloudLight: '#ffffff', cloudShade: '#a9cfe6',
    farTree: '#8ab89e', midTree: '#438257', nearTree: '#215c38', nearLeaf: '#37904e',
    waterTop: '#4fd4cc', waterMid: '#14a0a8', waterDeep: '#0a687c',
    sand: '#f9ecc4', sparkle: 'rgba(255,255,255,0.95)',
    mist: 'rgba(240,252,250,0.18)',
  },
  dusk: {
    skyTop: '#4a4a8a', skyMid: '#c96a6a', skyLow: '#f7b267',
    sun: '#ffd9a0', sunGlow: 'rgba(255,150,80,0.60)',
    cloudLight: '#f7c9a8', cloudShade: '#8a5a7d',
    farTree: '#6b7d78', midTree: '#3d5c4a', nearTree: '#22402e', nearLeaf: '#2f5c3c',
    waterTop: '#e8976a', waterMid: '#5d8a94', waterDeep: '#274e63',
    sand: '#e8c9a0', sparkle: 'rgba(255,200,140,0.9)',
    mist: 'rgba(247,190,150,0.28)',
  },
  night: {
    skyTop: '#101c3d', skyMid: '#24365e', skyLow: '#3d5a7d',
    sun: '#f4f7ff', sunGlow: 'rgba(200,220,255,0.35)',
    cloudLight: '#5d7396', cloudShade: '#2c3d5c',
    farTree: '#33504a', midTree: '#22402f', nearTree: '#142a1e', nearLeaf: '#1f4030',
    waterTop: '#2e5a74', waterMid: '#1a4058', waterDeep: '#0d2a3d',
    sand: '#8a94a4', sparkle: 'rgba(220,235,255,0.85)',
    mist: 'rgba(180,205,235,0.20)',
  },
};

export function paletteFor(timeId) {
  return PALETTES[timeId] || PALETTES.morning;
}
