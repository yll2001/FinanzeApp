import { Pressable, StyleSheet, View } from 'react-native';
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
          style={[styles.part, { backgroundColor: i <= current ? c.accent : byKit({ ios: c.surface3, android: c.accentSoft }) }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: byKit({ ios: 6, android: 4 }) },
  part: { flex: 1, height: byKit({ ios: 6, android: 8 }), borderRadius: 4 },
});
