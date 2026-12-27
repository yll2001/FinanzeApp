import { Platform } from 'react-native';

/** Dy pamjet e aplikacionit: Liquid Glass në iOS, Material 3 Expressive në Android. */
export type Kit = 'ios' | 'android';

/** Në web shërben vetëm si parapamje; EXPO_PUBLIC_PREVIEW_KIT zgjedh cilën pamje të tregojë. */
export const KIT: Kit =
  Platform.OS === 'ios' || Platform.OS === 'android'
    ? Platform.OS
    : process.env.EXPO_PUBLIC_PREVIEW_KIT === 'android'
      ? 'android'
      : 'ios';

export const isIos = KIT === 'ios';
export const byKit = <T,>(options: { ios: T; android: T }): T => options[KIT];
