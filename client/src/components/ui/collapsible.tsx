import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { useColors } from '@/theme';
import { Icon } from './icon';
import { Txt } from './text';

interface Props {
  title: Label;
  value?: string;
  children: ReactNode;
}

/** Pjesë që mund të mbyllet; hapet gjithmonë e hapur, që asgjë të mos jetë e fshehur. */
export function Collapsible({ title, value, children }: Props) {
  const c = useColors();
  const [open, setOpen] = useState(true);
  return (
    <View>
      <Pressable accessibilityRole="button" aria-expanded={open} onPress={() => setOpen(!open)} style={styles.head}>
        <Txt variant="strong" text={title} style={styles.title} />
        {value && <Txt variant="strong" text={value} color={c.costHidden} />}
        <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
          <Icon name="down" size={18} color={c.muted} />
        </View>
      </Pressable>
      {open && <View style={styles.body}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 },
  title: { flex: 1 },
  body: { gap: 12, paddingTop: 4 },
});
