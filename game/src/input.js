// Keyboard and mouse: one hold button (SPACE or mouse) charges the
// cast, twitches, strikes and reels; letter/number keys move spot,
// bait, shop, journal, time and reset. Key repeat is filtered so a
// held key is one press, and the shop takes arrows + ENTER.
export function bindInput(canvas, actions) {
  const held = new Set();

  function press(code) {
    if (held.has(code)) return;
    held.add(code);
    actions.onPress(code);
  }
  function release(code) {
    if (!held.has(code)) return;
    held.delete(code);
    actions.onRelease(code);
  }

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(code)) e.preventDefault();
    if (e.repeat) return;
    press(code);
  });
  window.addEventListener('keyup', (e) => release(e.code));

  canvas.addEventListener('mousedown', (e) => {
    e.preventDefault();
    press('Mouse');
  });
  window.addEventListener('mouseup', () => release('Mouse'));
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    press('Mouse');
  }, { passive: false });
  window.addEventListener('touchend', () => release('Mouse'));

  return {
    isHolding() {
      return held.has('Space') || held.has('Mouse');
    },
  };
}

export function isActionPress(code) {
  return code === 'Space' || code === 'Mouse';
}
