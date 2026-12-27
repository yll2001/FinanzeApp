import { StyleSheet } from 'react-native';
import type { Label } from '@/i18n/translate';
import { Surface } from './surface';
import { Txt } from './text';

interface Props {
  label: Label;
  value: string;
  note?: string;
  color?: string;
  wide?: boolean;
}

/** Një shifër me emrin e saj. */
export function Stat({ label, value, note, color, wide }: Props) {
  return (
    <Surface kind="inner" style={[styles.box, wide && styles.wide]}>
      <Txt variant="small" text={label} style={styles.label} />
      <Txt variant="figure" text={value} color={color} style={styles.value} />
      {note && <Txt variant="small" text={note} />}
    </Surface>
  );
}

const styles = StyleSheet.create({
  box: { flexGrow: 1, flexBasis: '45%', gap: 2 },
  wide: { flexBasis: '100%' },
  label: { fontWeight: '600' },
  value: { fontSize: 23, lineHeight: 29 },
});
