import { ScrollView, StyleSheet } from 'react-native';
import type { Label } from '@/i18n/translate';
import { Chip } from './chip';

interface Props<T extends string> {
  value: T;
  options: { value: T; label: Label }[];
  onChange: (value: T) => void;
}

/** Filtra në një rresht që rrëshqet anash. */
export function Chips<T extends string>({ value, options, onChange }: Props<T>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row}>
      {options.map((o) => (
        <Chip key={o.value} label={o.label} selected={o.value === value} onPress={() => onChange(o.value)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { marginHorizontal: -20, flexGrow: 0 },
  row: { gap: 8, paddingHorizontal: 20, paddingVertical: 6 },
});
