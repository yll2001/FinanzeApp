import { Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/theme';
import type { FabProps } from './fab.types';
import { Icon } from './icon';
import { Txt } from './text';

/** Butoni notues i Android-it, në parapamjen web. Në pajisje: fab.android.tsx. */
export function Fab({ label, extended, onPress }: FabProps) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.fab, extended && styles.extended, { backgroundColor: c.accent }, pressed && { opacity: 0.85 }]}>
      <Icon name="plus" size={26} color={c.onAccent} strokeWidth={2.6} />
      {extended && <Txt variant="strong" text={label} color={c.onAccent} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: { width: 60, height: 60, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, boxShadow: '0 3px 8px rgba(0,0,0,0.24)' },
  extended: { width: 'auto', paddingHorizontal: 20 },
});
