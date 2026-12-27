import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

/**
 * card: seksion · hero: karta kryesore e ekranit · row: rresht liste · inner: kuti brenda kartës
 * control: buton ose shirit që noton
 */
export type SurfaceKind = 'card' | 'hero' | 'row' | 'inner' | 'control';

export interface SurfaceProps {
  kind?: SurfaceKind;
  /** Ngjyra e xhamit ose e sfondit, p.sh. butoni kryesor. */
  tint?: string;
  interactive?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}
