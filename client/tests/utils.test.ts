import { describe, expect, it } from 'vitest';
import type { TimeEntry } from '@/types';
import { entryHours } from '@/utils/hours';
import { parseNotes } from '@/utils/import-notes';
import { parseNumber } from '@/utils/number';

const entry = (patch: Partial<TimeEntry>): TimeEntry => ({
  id: 't', emp: '', order: '', date: '2026-01-01', type: 'work', mode: 'h', hours: 0, from: '', to: '', pause: 0, task: '', ...patch,
});

describe('entryHours', () => {
  it('zbret pushimin nga ora në orë', () => {
    expect(entryHours(entry({ mode: 'span', from: '07:00', to: '16:00', pause: 45 }))).toBe(8.25);
  });
  it('merr orët e shkruara', () => {
    expect(entryHours(entry({ hours: 3.5 }))).toBe(3.5);
  });
});

describe('parseNumber', () => {
  it('lexon presjen gjermane', () => {
    expect(parseNumber('12,5')).toBe(12.5);
    expect(parseNumber('')).toBe(0);
  });
});

describe('parseNotes', () => {
  it('nxjerr sasinë, njësinë, emrin dhe çmimin', () => {
    expect(parseNotes('3 Stk Silikon  6,90 €', 'Stk')).toEqual([expect.objectContaining({ q: 3, unit: 'Stk', name: 'Silikon', p: 6.9 })]);
  });
  it('kapërcen rreshtat bosh', () => {
    expect(parseNotes('\n\n', 'Stk')).toHaveLength(0);
  });
});
