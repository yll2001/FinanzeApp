import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet } from 'react-native';
import { useI18n } from '@/hooks/use-i18n';
import { plain } from '@/i18n/translate';
import { useTheme } from '@/theme';
import { parseIso, toIso } from '@/utils/date';
import type { DateFieldProps } from './date-field.types';
import { FieldShell } from './field';
import { Txt } from './text';

const pad = (n: number) => String(n).padStart(2, '0');

function toDate(value: string, mode: 'date' | 'time'): Date {
  if (mode === 'date') return parseIso(value);
  const [h, m] = value.split(':').map(Number);
  const d = new Date();
  d.setHours(h || 0, m || 0, 0, 0);
  return d;
}

/** Zgjedhësi nativ nga Expo UI: SwiftUI në iOS, dialogu Material 3 në Android. */
export function DateField({ label, value, mode = 'date', onChange }: DateFieldProps) {
  const { f } = useI18n();
  const { colors: c, mode: themeVariant } = useTheme();
  const [open, setOpen] = useState(false);
  const commit = (d: Date) => onChange(mode === 'date' ? toIso(d) : `${pad(d.getHours())}:${pad(d.getMinutes())}`);
  const picker = { value: toDate(value, mode), mode, is24Hour: true, accentColor: c.accent, themeVariant } as const;

  if (Platform.OS === 'ios') {
    return (
      <FieldShell label={label}>
        <DateTimePicker {...picker} display="compact" onValueChange={(_, d) => commit(d)} style={styles.ios} />
      </FieldShell>
    );
  }
  return (
    <FieldShell label={label} focused={open}>
      <Pressable accessibilityRole="button" accessibilityLabel={plain(label)} onPress={() => setOpen(true)} style={styles.value}>
        <Txt text={mode === 'date' ? f.date(value) : value} />
      </Pressable>
      {open && (
        <DateTimePicker
          {...picker}
          presentation="dialog"
          onValueChange={(_, d) => {
            setOpen(false);
            commit(d);
          }}
          onDismiss={() => setOpen(false)}
        />
      )}
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  ios: { alignSelf: 'flex-start', marginStart: 8 },
  value: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 14 },
});
