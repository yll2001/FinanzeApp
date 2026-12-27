import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { surfaceShape } from './surface-style';
import type { SurfaceProps } from './surface.types';

const hasLiquidGlass = isGlassEffectAPIAvailable();

/** Liquid Glass i vërtetë në iOS 26+. Në iOS më të vjetër: sipërfaqe gjysmë e tejdukshme. */
export function Surface({ kind = 'card', tint, interactive, style, children }: SurfaceProps) {
  const { colors: c, mode } = useTheme();
  if (!hasLiquidGlass || kind === 'inner') {
    return (
      <View style={[surfaceShape(kind), { backgroundColor: tint ?? c.surface2, borderWidth: 0.5, borderColor: c.line }, style]}>
        {children}
      </View>
    );
  }
  return (
    <GlassView glassEffectStyle="regular" colorScheme={mode} tintColor={tint} isInteractive={interactive} style={[surfaceShape(kind), style]}>
      {children}
    </GlassView>
  );
}
