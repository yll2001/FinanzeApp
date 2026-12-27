import { Pressable, StyleSheet, View } from 'react-native';
import { isIos, useColors } from '@/theme';
import type { ToggleControlProps } from './toggle.types';

/** Vetëm parapamja në web; në pajisje përdoren çelësat nativë. */
export function ToggleControl({ value, onChange, accessibilityLabel }: ToggleControlProps) {
  const c = useColors();
  return (
    <Pressable
      role="switch"
      aria-checked={value}
      accessibilityLabel={accessibilityLabel}
      onPress={() => onChange(!value)}
      style={[styles.track, { backgroundColor: value ? (isIos ? '#30b158' : c.accent) : c.surface3, justifyContent: value ? 'flex-end' : 'flex-start' }]}>
      <View style={[styles.thumb, isIos && styles.iosThumb, { backgroundColor: value ? (isIos ? '#ffffff' : c.onAccent) : isIos ? '#ffffff' : c.muted }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { width: 56, height: 32, borderRadius: 16, padding: 3, flexDirection: 'row', alignItems: 'center' },
  thumb: { width: 24, height: 24, borderRadius: 13 },
  iosThumb: { width: 34, height: 26 },
});
