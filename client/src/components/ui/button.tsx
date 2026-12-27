import { Pressable, StyleSheet, View } from 'react-native';
import { plain } from '@/i18n/translate';
import { isIos, useColors } from '@/theme';
import type { ButtonProps } from './button.types';
import { Icon } from './icon';
import { Surface } from './surface';
import { Txt } from './text';

/** iOS dhe parapamja në web. Në Android: button.android.tsx me Jetpack Compose. */
export function Button({ label, onPress, variant = 'tonal', size = 'md', icon, iconEnd, disabled, style }: ButtonProps) {
  const c = useColors();
  const filled = variant === 'primary' || variant === 'danger';
  const tint = variant === 'primary' ? c.accent : variant === 'danger' ? c.bad : isIos ? undefined : variant === 'outline' ? 'transparent' : c.secondary;
  const ink = variant === 'primary' ? c.onAccent : variant === 'danger' ? (isIos ? '#ffffff' : c.bg) : c.text;
  const outlined = variant === 'outline' && !isIos;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={plain(label)}
      style={({ pressed }) => [style, pressed && styles.pressed, disabled && styles.disabled]}>
      <Surface kind="control" tint={tint} interactive style={[styles.box, size === 'sm' && styles.small, outlined && { borderWidth: 1, borderColor: c.line }]}>
        {icon && <Icon name={icon} size={20} color={ink} />}
        <View style={styles.label}>
          <Txt variant={size === 'sm' ? 'label' : 'strong'} text={label} color={filled ? ink : undefined} align="center" stacked />
        </View>
        {iconEnd && <Icon name={iconEnd} size={20} color={ink} />}
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 18, paddingVertical: 8, flexGrow: 1 },
  small: { minHeight: 46, paddingHorizontal: 14, gap: 8 },
  label: { flexShrink: 1 },
  pressed: { transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.45 },
});
