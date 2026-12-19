// SVG artwork colours – all resolve to the design tokens defined in styles/styles.css.
const token = name => `var(--xmas-color-${name})`;

export const C = {
  brown: token('brown'),
  brownLight: token('brown-light'),
  cream: token('cream'),
  creamDark: token('cream-dark'),
  gold: token('gold'),
  goldDark: token('gold-dark'),
  green: token('green'),
  greenDark: token('green-dark'),
  ochre: token('ochre'),
  pink: token('pink'),
  red: token('red'),
  redBright: token('red-bright'),
  redDark: token('red-dark'),
  redDarkest: token('red-darkest'),
  skin: token('skin'),
  straw: token('straw'),
  white: token('white'),
  window: token('window')
};

// Small deterministic pseudo-random generator so the scenery is identical on every load.
export const seeded = seed => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};
