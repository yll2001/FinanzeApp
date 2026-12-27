import { useMemo } from 'react';
import { useAppStore } from '@/store/app-store';
import type { CalcContext } from '@/utils/calc';

/** Të dhënat që i duhen çdo llogaritjeje: cilësimet, kostot fikse dhe punonjësit. */
export function useCalcContext(): CalcContext {
  const company = useAppStore((s) => s.company);
  const settings = useAppStore((s) => s.settings);
  const fixed = useAppStore((s) => s.fixed);
  const employees = useAppStore((s) => s.employees);
  return useMemo(() => ({ company, settings, fixed, employees }), [company, settings, fixed, employees]);
}
