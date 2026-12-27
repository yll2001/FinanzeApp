import { StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { plain } from '@/i18n/translate';
import { NumberField } from './number-field';
import { SliderControl } from './slider-control';
import { Txt } from './text';

interface Props {
  label: Label;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

/** Rrëshqitës për përqindje, i lidhur me një fushë numrash. */
export function Slider({ label, value, min, max, onChange }: Props) {
  const name = plain(label);
  return (
    <View style={styles.wrap}>
      <Txt variant="label" text={label} />
      <View style={styles.row}>
        <SliderControl value={value} min={min} max={max} onChange={onChange} accessibilityLabel={name} />
        <View style={styles.number}>
          <NumberField value={value} onChange={onChange} align="center" accessibilityLabel={name} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  number: { width: 84 },
});
