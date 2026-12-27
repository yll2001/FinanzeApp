import { Pressable, StyleSheet, View } from 'react-native';
import { useColors } from '@/theme';

/** Pikat e një prezantimi me faqe. */
export function Dots({ count, current, onSelect, labelFor }: { count: number; current: number; onSelect: (i: number) => void; labelFor: (i: number) => string }) {
  const c = useColors();
  return (
    <View style={styles.row}>
      {Array.from({ length: count }, (_, i) => (
        <Pressable key={i} hitSlop={12} accessibilityRole="button" accessibilityLabel={labelFor(i)} aria-current={i === current} onPress={() => onSelect(i)} style={[styles.dot, i === current && styles.wide, { backgroundColor: i === current ? c.accent : c.line }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingBottom: 10 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  wide: { width: 26 },
});
