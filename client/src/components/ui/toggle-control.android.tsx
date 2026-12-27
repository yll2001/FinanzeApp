import { Host, Switch } from '@expo/ui/jetpack-compose';
import { semantics } from '@expo/ui/jetpack-compose/modifiers';
import { useTheme } from '@/theme';
import type { ToggleControlProps } from './toggle.types';

export function ToggleControl({ value, onChange, accessibilityLabel }: ToggleControlProps) {
  const { colors: c, mode } = useTheme();
  return (
    <Host matchContents colorScheme={mode}>
      <Switch
        value={value}
        onCheckedChange={onChange}
        modifiers={[semantics({ contentDescription: accessibilityLabel })]}
        colors={{ checkedTrackColor: c.accent, checkedThumbColor: c.onAccent }}
      />
    </Host>
  );
}
