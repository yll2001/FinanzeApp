import type { StyleProp, ViewStyle } from 'react-native';
import type { IconName } from '@/constants/icons';
import type { Label } from '@/i18n/translate';

export interface ButtonProps {
  label: Label;
  onPress: () => void;
  /** primary: veprimi kryesor i ekranit (vetëm një) · tonal · outline · danger */
  variant?: 'primary' | 'tonal' | 'outline' | 'danger';
  size?: 'md' | 'sm';
  icon?: IconName;
  iconEnd?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}
