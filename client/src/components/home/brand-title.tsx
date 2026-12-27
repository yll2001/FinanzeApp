import { StyleSheet, View } from 'react-native';
import { Txt } from '@/components/ui';
import type { Label } from '@/i18n/translate';
import { byKit, useColors } from '@/theme';

/** Shenja „K“ me titull. */
export function BrandTitle({ title }: { title: Label }) {
  const c = useColors();
  return (
    <View style={styles.row}>
      <View style={[styles.mark, { backgroundColor: c.accent }]}>
        <Txt variant="strong" text="K" color={c.onAccent} />
      </View>
      <Txt variant="strong" text={title} style={styles.title} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 9, flexShrink: 1 },
  mark: { width: 29, height: 29, borderRadius: byKit({ ios: 9, android: 14 }), borderBottomStartRadius: byKit({ ios: 9, android: 4 }), alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 17, flexShrink: 1 },
});
