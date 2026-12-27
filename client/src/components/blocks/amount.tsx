import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Icon, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { typography, useColors } from '@/theme';
import { parseNumber, round2 } from '@/utils/number';

interface Props {
  /** Emri për lexuesin e ekranit. */
  name: string;
  value: number;
  text: string;
  step?: number;
  onChange: (value: number) => void;
}

/** Numër brenda një rreshti, me − dhe +. Me një prekje mbi numrin mund edhe të shkruhet. */
export function Amount({ name, value, text, step = 1, onChange }: Props) {
  const { tr, f } = useI18n();
  const c = useColors();
  const [draft, setDraft] = useState<string | null>(null);
  const button = (direction: 1 | -1) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={tr(direction > 0 ? 'a11y.inc' : 'a11y.dec', { x: name })}
      onPress={() => {
        setDraft(null);
        onChange(Math.max(0, round2(value + direction * step)));
      }}
      style={({ pressed }) => [styles.button, { backgroundColor: direction > 0 ? c.accentSoft : c.surface3 }, pressed && { opacity: 0.6 }]}>
      <Icon name={direction > 0 ? 'plus' : 'minus'} size={18} color={direction > 0 ? c.accentInk : c.text} />
    </Pressable>
  );
  return (
    <View style={styles.row}>
      {button(-1)}
      {draft === null ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${name}: ${text}`} onPress={() => setDraft(value ? f.input(value) : '')} style={styles.value}>
          <Txt variant="strong" text={text} align="center" color={value ? undefined : c.muted} />
        </Pressable>
      ) : (
        <TextInput
          autoFocus
          selectTextOnFocus
          accessibilityLabel={name}
          keyboardType="decimal-pad"
          inputMode="decimal"
          value={draft}
          onChangeText={(next) => {
            setDraft(next);
            onChange(Math.max(0, parseNumber(next)));
          }}
          onBlur={() => setDraft(null)}
          style={[typography.strong, styles.value, styles.input, { color: c.text, borderColor: c.accentInk }]}
        />
      )}
      {button(1)}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  button: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  value: { minWidth: 62, minHeight: 44, justifyContent: 'center' },
  input: { width: 74, textAlign: 'center', borderBottomWidth: 2, padding: 0 },
});
