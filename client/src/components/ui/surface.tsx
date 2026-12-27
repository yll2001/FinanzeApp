import { View, type ViewStyle } from 'react-native';
import { isIos, useColors } from '@/theme';
import { surfaceShape, tonalBackground } from './surface-style';
import type { SurfaceProps } from './surface.types';

/** Android (tonale) dhe parapamja në web, ku xhami i iOS-it imitohet me CSS. Në iPhone: surface.ios.tsx. */
export function Surface({ kind = 'card', tint, style, children }: SurfaceProps) {
  const c = useColors();
  if (isIos) {
    const floats = kind === 'control';
    const glass = {
      backgroundColor: tint ?? (floats ? c.glassTint : c.surface),
      boxShadow: `inset 1px 1px 1px -0.5px ${c.rim}, inset 0 0 0 0.5px ${c.line}${floats ? ', 0 1px 3px rgba(20,20,45,0.1), 0 10px 28px rgba(20,20,45,0.16)' : ''}`,
      backdropFilter: floats ? 'blur(16px) saturate(1.9)' : undefined,
    } as ViewStyle;
    return <View style={[surfaceShape(kind), glass, style]}>{children}</View>;
  }
  return <View style={[surfaceShape(kind), { backgroundColor: tint ?? tonalBackground(kind, c) }, style]}>{children}</View>;
}
