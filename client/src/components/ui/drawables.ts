import type { ImageSourcePropType } from 'react-native';
import type { IconName } from '@/constants/icons';

/** Ikonat për komponentët Compose. Krijohen me `npm run icons`; shto emrin edhe te scripts/build-drawables.mjs. */
export const DRAWABLES: Partial<Record<IconName, ImageSourcePropType>> = {
  plus: require('@/assets/drawables/plus.xml'),
  next: require('@/assets/drawables/next.xml'),
  chat: require('@/assets/drawables/chat.xml'),
  check: require('@/assets/drawables/check.xml'),
  clock: require('@/assets/drawables/clock.xml'),
  pdf: require('@/assets/drawables/pdf.xml'),
  share: require('@/assets/drawables/share.xml'),
  import: require('@/assets/drawables/import.xml'),
};
