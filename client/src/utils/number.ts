export const round2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

/** Pranon presjen dhe pikën: „1,65“ dhe „1.65“ janë njësoj. */
export function parseNumber(value: string | number | null | undefined): number {
  const n = parseFloat(String(value ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

export const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

export const sum = <T>(list: readonly T[], pick: (item: T) => number) => list.reduce((acc, item) => acc + pick(item), 0);
