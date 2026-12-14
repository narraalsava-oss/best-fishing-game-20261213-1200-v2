// All sound is synthesized with WebAudio — no audio files. Cast whoosh,
// bobber plip, nibble tick, bite splash, reel clicks that speed up with
// tension, line snap, catch chime and coin sparkle. M mutes everything.

export function createAudioSynth() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, gain, slideTo, delay) {
    if (muted) return;
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(gain || 0.12, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, gain, filterFreq, delay) {
    if (muted) return;
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0);
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buffer = ac.createBuffer(1, len, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq || 1200;
    const g = ac.createGain();
    g.gain.setValueAtTime(gain || 0.15, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(g).connect(ac.destination);
    src.start(t0);
  }

  const sounds = {
    cast() { noise(0.35, 0.10, 900); tone(320, 0.3, 'sine', 0.03, 720); },
    plip() { tone(880, 0.12, 'sine', 0.10, 420); noise(0.08, 0.05, 2400); },
    nibble() { tone(1240, 0.06, 'triangle', 0.06, 900); },
    bite() { noise(0.25, 0.22, 700); tone(520, 0.18, 'triangle', 0.12, 240); },
    splash() { noise(0.4, 0.20, 600); },
    reelClick() { tone(2100, 0.03, 'square', 0.025); },
    strain() { tone(180, 0.15, 'sawtooth', 0.035, 240); },
    snap() { noise(0.12, 0.25, 3200); tone(1400, 0.2, 'sawtooth', 0.08, 300); },
    slip() { tone(700, 0.25, 'sine', 0.08, 300); },
    catch() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, null, i * 0.09)); },
    coin() { tone(1568, 0.1, 'square', 0.05); tone(2093, 0.16, 'square', 0.05, null, 0.07); },
    buy() { tone(784, 0.12, 'triangle', 0.1); tone(1175, 0.18, 'triangle', 0.1, null, 0.09); },
    deny() { tone(220, 0.18, 'square', 0.06, 180); },
    tick() { tone(980, 0.05, 'triangle', 0.05); },
    quest() { [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.2, 'triangle', 0.1, null, i * 0.08)); },
    bird() { tone(2400, 0.12, 'sine', 0.03, 3100); tone(2700, 0.1, 'sine', 0.025, 2200, 0.16); },
  };

  return {
    play(name) { if (sounds[name]) sounds[name](); },
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
    unlock() { ensure(); },
  };
}
