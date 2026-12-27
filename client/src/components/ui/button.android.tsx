import { Button as FilledButton, FilledTonalButton, Host, Icon as ComposeIcon, OutlinedButton, Row, Spacer } from '@expo/ui/jetpack-compose';
import { defaultMinSize, fillMaxWidth, width } from '@expo/ui/jetpack-compose/modifiers';
import { useTheme } from '@/theme';
import type { ButtonProps } from './button.types';
import { ComposeLabel } from './compose-label';
import { DRAWABLES } from './drawables';

const COMPONENT = { primary: FilledButton, danger: FilledButton, tonal: FilledTonalButton, outline: OutlinedButton };

/** Butoni Material 3 nga Expo UI (Jetpack Compose). */
export function Button({ label, onPress, variant = 'tonal', size = 'md', icon, iconEnd, disabled, style }: ButtonProps) {
  const { colors: c, mode } = useTheme();
  const Component = COMPONENT[variant];
  const colors = {
    primary: { containerColor: c.accent, contentColor: c.onAccent },
    danger: { containerColor: c.bad, contentColor: c.bg },
    tonal: { containerColor: c.secondary, contentColor: c.text },
    outline: { contentColor: c.text },
  }[variant];
  const start = icon && DRAWABLES[icon];
  const end = iconEnd && DRAWABLES[iconEnd];
  return (
    <Host matchContents={{ vertical: true }} colorScheme={mode} style={style}>
      <Component
        onClick={onPress}
        enabled={!disabled}
        colors={colors}
        modifiers={[fillMaxWidth(), defaultMinSize({ minHeight: size === 'sm' ? 48 : 56 })]}>
        <Row verticalAlignment="center">
          {start && <ComposeIcon source={start} size={20} />}
          {start && <Spacer modifiers={[width(10)]} />}
          <ComposeLabel label={label} size={size === 'sm' ? 14.5 : 16} color={colors.contentColor} />
          {end && <Spacer modifiers={[width(10)]} />}
          {end && <ComposeIcon source={end} size={20} />}
        </Row>
      </Component>
    </Host>
  );
}
