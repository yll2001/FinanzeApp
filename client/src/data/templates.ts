import type { Branch, ExtraItem, Machine, Material, Trade, Unit } from '@/types';
import { uid } from '@/utils/id';

type TemplateKey = Trade | 'gastro' | 'clean';

interface Template {
  /** [sasia, njësia, çmimi, mbetjet %] */
  materials: [number, Unit, number, number][];
  /** [orët, €/orë] */
  machines: [number, number][];
  /** [sasia, njësia, çmimi, shpesh harrohet] */
  items: [number, Unit, number, 0 | 1][];
}

/** Zërat tipikë për çdo zanat dhe degë. Emrat vijnë nga përkthimet `tpl.<çelësi>.*`. */
const TEMPLATES: Record<TemplateKey, Template> = {
  shk: {
    materials: [[100, 'm', 0.85, 5], [24, 'Stk', 0.6, 0], [18, 'Stk', 8.9, 0], [12, 'm', 9.5, 8]],
    machines: [[4, 4.5], [3, 6], [2, 7]],
    items: [[1, 'pausch', 45, 1], [1, 'pausch', 40, 1], [1, 'pausch', 35, 1], [1, 'pausch', 25, 1]],
  },
  maler: {
    materials: [[6, 'Stk', 62, 0], [30, 'm²', 4.2, 10], [40, 'm', 1.9, 8], [4, 'Stk', 18, 5]],
    machines: [[4, 9], [3, 6]],
    items: [[1, 'pausch', 38, 1], [2, 'Tag', 45, 1], [1, 'pausch', 60, 1], [1, 'pausch', 30, 1]],
  },
  tischler: {
    materials: [[6, 'm²', 78, 12], [1, 'pausch', 145, 0], [1, 'pausch', 40, 0]],
    machines: [[3, 35], [2, 8], [1.5, 10]],
    items: [[1, 'pausch', 60, 0], [1, 'pausch', 25, 1], [1, 'pausch', 20, 1]],
  },
  gala: {
    materials: [[40, 'Stk', 8.5, 5], [6, 't', 32, 8], [25, 'm²', 29, 7]],
    machines: [[8, 38], [4, 9]],
    items: [[2, 'm³', 35, 1], [1, 'pausch', 80, 1], [1, 'pausch', 60, 1]],
  },
  dach: {
    materials: [[180, 'Stk', 1.4, 5], [0.8, 'm³', 520, 10], [60, 'm²', 2.3, 10]],
    machines: [[8, 30], [4, 5]],
    items: [[1, 'pausch', 650, 1], [1, 'pausch', 80, 1], [1, 'Stk', 390, 1]],
  },
  fliesen: {
    materials: [[22, 'm²', 39, 10], [8, 'Stk', 16, 5], [3, 'Stk', 14, 5]],
    machines: [[4, 7], [2, 3]],
    items: [[1, 'pausch', 30, 1], [1, 'pausch', 25, 1], [1, 'pausch', 95, 1]],
  },
  gastro: {
    materials: [[0.18, 'kg', 24, 5], [0.25, 'kg', 4.5, 8], [0.12, 'kg', 8, 10], [1, 'Stk', 1.9, 5], [1, 'Stk', 0.6, 10]],
    machines: [[8, 6]],
    items: [[1, 'pausch', 120, 1], [1, 'pausch', 45, 1], [1, 'pausch', 60, 1]],
  },
  clean: {
    materials: [[5, 'l', 4.2, 0], [3, 'l', 5.5, 0], [1, 'pausch', 38, 0], [1, 'pausch', 25, 0]],
    machines: [[4, 12], [10, 1.5]],
    items: [[1, 'pausch', 20, 1], [1, 'pausch', 15, 1]],
  },
};

const keyFor = (branch: Branch, trade: Trade | ''): TemplateKey | null =>
  branch === 'hw' ? trade || null : branch === 'free' ? null : branch;

export const hasTemplate = (branch: Branch, trade: Trade | '') => keyFor(branch, trade) !== null;

export interface TemplateRows {
  materials: Material[];
  machines: Machine[];
  items: ExtraItem[];
}

export function templateRows(branch: Branch, trade: Trade | ''): TemplateRows {
  const key = keyFor(branch, trade);
  if (!key) return { materials: [], machines: [], items: [] };
  const tpl = TEMPLATES[key];
  return {
    materials: tpl.materials.map(([q, unit, p, v], i) => ({ id: uid(), k: `tpl.${key}.m${i}`, name: null, q, unit, p, v })),
    machines: tpl.machines.map(([h, rate], i) => ({ id: uid(), k: `tpl.${key}.g${i}`, name: null, h, rate })),
    items: tpl.items.map(([q, unit, p, hidden], i) => ({ id: uid(), k: `tpl.${key}.k${i}`, name: null, q, unit, p, hidden: hidden === 1, on: true })),
  };
}
