import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useI18n } from '@/hooks/use-i18n';
import type { Label } from '@/i18n/translate';
import { plain } from '@/i18n/translate';
import { isIos, useColors } from '@/theme';
import { round2 } from '@/utils/number';
import { Icon } from './icon';
import { NumberField } from './number-field';
import { Txt } from './text';

interface Props {
  label: Label;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  info?: ReactNode;
}

/** Numër me − dhe +, që të ndryshohet edhe me doreza pune. */
export function Stepper({ label, value, onChange, step = 1, min = 0, info }: Props) {
  const { tr } = useI18n();
  const c = useColors();
  const name = plain(label);
  const button = (direction: 1 | -1) => {
    const up = direction === 1;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={tr(up ? 'a11y.inc' : 'a11y.dec', { x: name })}
        onPress={() => onChange(Math.max(min, round2(value + direction * step)))}
        style={({ pressed }) => [
          styles.button,
          isIos ? styles.round : up ? styles.end : styles.start,
          { backgroundColor: up ? c.accentSoft : c.secondary },
          isIos && { borderWidth: 0.5, borderColor: c.line },
          pressed && { opacity: 0.6 },
        ]}>
        <Icon name={up ? 'plus' : 'minus'} size={20} color={up ? c.accentInk : c.text} />
      </Pressable>
    );
  };
  return (
    <View style={styles.wrap}>
      <Txt variant="label" text={label} />
      <View style={styles.row}>
        {button(-1)}
        <View style={styles.input}>
          <NumberField value={value} onChange={onChange} align="center" accessibilityLabel={name} />
        </View>
        {button(1)}
      </View>
      {info}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7 },
  row: { flexDirection: 'row', gap: isIos ? 8 : 4, alignItems: 'stretch' },
  input: { flex: 1 },
  button: { width: 56, minHeight: 54, alignItems: 'center', justifyContent: 'center' },
  round: { borderRadius: 28, width: 54, height: 54 },
  start: { borderTopStartRadius: 28, borderBottomStartRadius: 28, borderTopEndRadius: 8, borderBottomEndRadius: 8 },
  end: { borderTopEndRadius: 28, borderBottomEndRadius: 28, borderTopStartRadius: 8, borderBottomStartRadius: 8 },
});
