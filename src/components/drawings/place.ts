/** The CSS variables of an element of a drawing: place({ px: 4, i: 2 }) is "--px:4;--i:2". In a scene, p is the
 *  place in the mess, r the place in the order (x, y, r a rotation, s a scale), and i its turn to move. */
export const place = (vars: Record<string, string | number>): string =>
  Object.entries(vars).map(([name, value]) => `--${name}:${value}`).join(';');

/** One decimal is enough for a drawing. */
export const round = (value: number): number => Math.round(value * 10) / 10;
