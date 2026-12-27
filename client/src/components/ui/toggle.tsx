import { StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { plain } from '@/i18n/translate';
import { Txt } from './text';
import { ToggleControl } from './toggle-control';

/** Çelës po/jo me etiketë. */
export function Toggle({ label, value, onChange }: { label: Label; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <View style={styles.row}>
      <ToggleControl value={value} onChange={onChange} accessibilityLabel={plain(label)} />
      <View style={styles.text}>
        <Txt variant="strong" text={label} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  text: { flex: 1 },
});
