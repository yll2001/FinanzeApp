import { Switch } from 'react-native';
import type { ToggleControlProps } from './toggle.types';

/** UISwitch: në iOS 26 merr vetë pamjen Liquid Glass. */
export function ToggleControl({ value, onChange, accessibilityLabel }: ToggleControlProps) {
  return <Switch value={value} onValueChange={onChange} accessibilityLabel={accessibilityLabel} />;
}
