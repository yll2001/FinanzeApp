import Slider from '@expo/ui/community/slider';
import { Platform, StyleSheet } from 'react-native';
import { useColors } from '@/theme';
import type { SliderControlProps } from './slider-control.types';

/** Expo UI: SwiftUI në iOS, Jetpack Compose në Android. */
export function SliderControl({ value, min, max, onChange, accessibilityLabel }: SliderControlProps) {
  const c = useColors();
  return (
    <Slider
      style={styles.slider}
      value={Math.min(max, Math.max(min, value))}
      minimumValue={min}
      maximumValue={max}
      step={1}
      onValueChange={(v) => onChange(Math.round(v))}
      minimumTrackTintColor={c.accent}
      maximumTrackTintColor={Platform.OS === 'android' ? c.accentSoft : undefined}
      thumbTintColor={Platform.OS === 'android' ? c.accent : undefined}
      accessibilityLabel={accessibilityLabel}
    />
  );
}

const styles = StyleSheet.create({ slider: { flex: 1, height: 44 } });
