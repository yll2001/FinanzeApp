import { StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { Surface } from './surface';
import { Txt } from './text';

/** Rreshti i shumës në fund të një seksioni. */
export function TotalRow({ label, detail, value }: { label: Label; detail?: string; value: string }) {
  return (
    <Surface kind="inner" style={styles.row}>
      <View style={styles.text}>
        <Txt variant="label" text={label} />
        {detail && <Txt variant="note" text={detail} />}
      </View>
      <Txt variant="amount" text={value} />
    </Surface>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 16 },
  text: { flex: 1 },
});
