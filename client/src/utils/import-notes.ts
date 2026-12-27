import type { Unit } from '@/types';
import { parseNumber } from './number';

export interface ImportedRow {
  name: string;
  q: number;
  unit: Unit;
  p: number;
}

const UNIT_ALIASES: Record<string, Unit> = {
  stk: 'Stk', stück: 'Stk', st: 'Stk', pcs: 'Stk', copë: 'Stk', cope: 'Stk',
  'm²': 'm²', m2: 'm²', qm: 'm²', 'm³': 'm³', m3: 'm³', cbm: 'm³', lfm: 'm', m: 'm',
  kg: 'kg', t: 't', l: 'l', liter: 'l', litra: 'l', h: 'h', std: 'h', orë: 'h',
  pausch: 'pausch', psch: 'pausch', paushall: 'pausch', tag: 'Tag', tage: 'Tag', ditë: 'Tag',
};

const NUM = '(\\d+(?:[.,]\\d+)?)';
const UNIT = `(${Object.keys(UNIT_ALIASES).sort((a, b) => b.length - a.length).join('|')})`;
const PRICE_WITH_EURO = new RegExp(`\\s*(?:à|a|je|@|zu|für|per|nga)?\\s*${NUM}\\s*(?:€|eur|euro)\\.?\\s*(?:\\/\\s*\\S+)?$`, 'i');
const PRICE_WITH_MARK = new RegExp(`\\s+(?:à|@|je|nga)\\s*${NUM}$`, 'i');
const PRICE_DECIMAL = /\s(\d+[.,]\d{1,2})$/;
const QTY_FIRST = new RegExp(`^${NUM}\\s*(?:x|×)?\\s*(?:${UNIT}(?=[\\s.]|$))?\\.?\\s+(.+)$`, 'i');
const QTY_LAST = new RegExp(`^(.+?)\\s+${NUM}\\s*(?:x|×)?\\s*(?:${UNIT}(?=[\\s.]|$))?\\.?$`, 'i');

const unitOf = (raw: string | undefined): Unit => (raw ? (UNIT_ALIASES[raw.toLowerCase()] ?? 'Stk') : 'Stk');

function parseLine(raw: string, defaultUnit: Unit): ImportedRow | null {
  let rest = raw.replace(/^[-*•·\s]+/, '').trim();
  if (!rest) return null;
  let p = 0;
  const price = rest.match(PRICE_WITH_EURO) ?? rest.match(PRICE_WITH_MARK) ?? rest.match(PRICE_DECIMAL);
  if (price) {
    p = parseNumber(price[1]);
    rest = rest.slice(0, price.index).trim();
  }

  let row: ImportedRow = { name: rest, q: 1, unit: defaultUnit, p };
  const first = rest.match(QTY_FIRST);
  const last = first ? null : rest.match(QTY_LAST);
  if (first) row = { name: first[3], q: parseNumber(first[1]), unit: unitOf(first[2]), p };
  else if (last && !p && !last[3]) row = { ...row, name: last[1], p: parseNumber(last[2]) };
  else if (last) row = { name: last[1], q: parseNumber(last[2]), unit: unitOf(last[3]), p };

  row.name = row.name.replace(/\s*[,;:–-]\s*$/, '').trim();
  return row.name ? { ...row, q: row.q || 1 } : null;
}

/** „3 Stk Silikon 6,90 €“ → { name: 'Silikon', q: 3, unit: 'Stk', p: 6.9 }; një zë për rresht. */
export const parseNotes = (text: string, defaultUnit: Unit): ImportedRow[] =>
  text.split(/\n+/).flatMap((line) => parseLine(line, defaultUnit) ?? []);
