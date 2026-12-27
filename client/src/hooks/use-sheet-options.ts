import { Platform } from 'react-native';
import { isIos, useColors } from '@/theme';

/** Fletët që ngjiten nga poshtë. Në iOS 26 sfondi i tejdukshëm lejon Liquid Glass-in e sistemit. */
export function useSheetOptions() {
  const c = useColors();
  if (Platform.OS === 'web') return { presentation: 'transparentModal', contentStyle: { backgroundColor: 'transparent' } } as const;
  return {
    presentation: 'formSheet',
    sheetGrabberVisible: true,
    sheetAllowedDetents: [0.6, 0.95] as number[],
    contentStyle: { backgroundColor: isIos ? 'transparent' : c.surface },
  } as const;
}
