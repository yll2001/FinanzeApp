import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { plain } from '@/i18n/translate';
import { useColors } from '@/theme';
import { FieldShell } from './field';
import { Icon } from './icon';
import { Surface } from './surface';
import { Txt } from './text';

interface Props<T extends string> {
  label: Label;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** Listë zgjedhjeje që hapet poshtë fushës. */
export function Select<T extends string>({ label, value, options, onChange }: Props<T>) {
  const c = useColors();
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);
  return (
    <View style={styles.wrap}>
      <FieldShell label={label} focused={open}>
        <Pressable accessibilityRole="button" accessibilityLabel={plain(label)} aria-expanded={open} onPress={() => setOpen(!open)} style={styles.value}>
          <Txt text={current?.label ?? '–'} numberOfLines={1} style={styles.text} />
          <Icon name="down" size={16} color={c.muted} />
        </Pressable>
      </FieldShell>
      {open && (
        <Surface kind="inner" style={styles.list}>
          {options.map((o) => (
            <Pressable
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              onPress={() => {
                onChange(o.value);
                setOpen(false);
              }}
              style={[styles.option, o.value === value && { backgroundColor: c.accentSoft }]}>
              <Txt text={o.label} style={styles.text} />
              {o.value === value && <Icon name="check" size={16} color={c.accentInk} />}
            </Pressable>
          ))}
        </Surface>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6, flexGrow: 1, justifyContent: 'flex-end' },
  value: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14 },
  text: { flex: 1 },
  list: { padding: 6, gap: 2 },
  option: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, borderRadius: 14 },
});
