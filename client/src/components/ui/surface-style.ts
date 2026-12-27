import { StyleSheet, type ViewStyle } from 'react-native';
import { radius, type Colors } from '@/theme';
import type { SurfaceKind } from './surface.types';

const shapes = StyleSheet.create({
  card: { borderRadius: radius.card, padding: 16 },
  hero: { borderRadius: radius.hero, padding: 18 },
  row: { borderRadius: radius.row, padding: 14 },
  inner: { borderRadius: radius.inner, padding: 12 },
  control: { borderRadius: radius.control },
});

export const surfaceShape = (kind: SurfaceKind): ViewStyle => shapes[kind];

/** Android: sipërfaqe tonale, pa vija dhe pa hije. */
export function tonalBackground(kind: SurfaceKind, c: Colors): string {
  if (kind === 'hero') return c.accentSoft;
  if (kind === 'inner' || kind === 'control') return c.surface2;
  return c.surface;
}
