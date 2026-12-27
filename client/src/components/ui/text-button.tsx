import { Pressable, StyleSheet } from 'react-native';
import type { IconName } from '@/constants/icons';
import type { Label } from '@/i18n/translate';
import { useColors } from '@/theme';
import { Icon } from './icon';
import { Txt } from './text';

interface Props {
  label: Label;
  onPress: () => void;
  icon?: IconName;
  danger?: boolean;
  center?: boolean;
}

/** Veprim i lehtë, vetëm tekst. */
export function TextButton({ label, onPress, icon, danger, center }: Props) {
  const c = useColors();
  const ink = danger ? c.bad : c.accentInk;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.box, center && styles.center, pressed && styles.pressed]}>
      {icon && <Icon name={icon} size={18} color={ink} />}
      <Txt variant="label" text={label} color={ink} align={center ? 'center' : undefined} style={styles.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', paddingHorizontal: 4 },
  center: { alignSelf: 'center' },
  pressed: { opacity: 0.6 },
  text: { flexShrink: 1 },
});
