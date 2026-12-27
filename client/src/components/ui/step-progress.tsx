import { useEffect, useState } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useI18n } from '@/hooks/use-i18n';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { byKit, useColors } from '@/theme';

interface Props {
  current: number;
  total: number;
  /** Kur jepet, çdo pjesë e shiritit çon te hapi i vet. */
  onSelect?: (step: number) => void;
  labels?: string[];
}

export function StepProgress({ current, total, onSelect, labels }: Props) {
  const c = useColors();
  const { rtl } = useI18n();
  const reducedMotion = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(current));
  useEffect(() => {
    Animated.timing(progress, { toValue: current, duration: reducedMotion ? 0 : 340, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }).start();
  }, [current, progress, reducedMotion]);
  return (
    <View style={styles.row}>
      {Array.from({ length: total }, (_, i) => (
        <Pressable
          key={i}
          disabled={!onSelect}
          onPress={() => onSelect?.(i)}
          hitSlop={{ top: 14, bottom: 14 }}
          accessibilityRole={onSelect ? 'button' : undefined}
          accessibilityLabel={labels?.[i]}
          style={[styles.part, { backgroundColor: byKit({ ios: c.surface3, android: c.accentSoft }) }]}>
          <Animated.View style={[styles.fill, { backgroundColor: c.accent, transformOrigin: rtl ? 'right' : 'left', transform: [{ scaleX: progress.interpolate({ inputRange: [i - 1, i], outputRange: [0, 1], extrapolate: 'clamp' }) }] }]} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: byKit({ ios: 6, android: 4 }) },
  part: { flex: 1, height: byKit({ ios: 6, android: 8 }), borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
});
