import { Platform, type TextStyle } from 'react-native';
import { byKit } from './kit';

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;

export const radius = byKit({
  ios: { card: 28, hero: 28, row: 24, inner: 20, field: 18, control: 99, pill: 99 },
  android: { card: 28, hero: 36, row: 24, inner: 20, field: 14, control: 28, pill: 14 },
});

/** Në pajisje përdoren shkronjat e sistemit (SF Pro, Roboto); emrat vlejnë vetëm për parapamjen në web. */
const fontFamily = Platform.select({
  web: byKit({
    ios: '-apple-system, "SF Pro Text", Inter, system-ui, sans-serif',
    android: '"Google Sans Flex", Roboto, system-ui, sans-serif',
  }),
  default: undefined,
});

const heading = byKit<TextStyle>({ ios: { fontWeight: '700', letterSpacing: -0.6 }, android: { fontWeight: '600', letterSpacing: -0.3 } });

export const typography = {
  h1: { fontFamily, fontSize: 33, lineHeight: 38, ...heading },
  h2: { fontFamily, fontSize: 24, lineHeight: 29, ...heading },
  h3: { fontFamily, fontSize: 19, lineHeight: 25, ...heading, letterSpacing: -0.2 },
  lead: { fontFamily, fontSize: 17, lineHeight: 24 },
  body: { fontFamily, fontSize: 16, lineHeight: 22 },
  strong: { fontFamily, fontSize: 16, lineHeight: 21, fontWeight: '700' },
  label: { fontFamily, fontSize: 14.5, lineHeight: 19, fontWeight: '600' },
  note: { fontFamily, fontSize: 14, lineHeight: 20 },
  small: { fontFamily, fontSize: 12.5, lineHeight: 16 },
  tiny: { fontFamily, fontSize: 11, lineHeight: 14, fontWeight: '600' },
  price: { fontFamily, fontSize: 42, lineHeight: 48, fontWeight: '700', letterSpacing: -1.2 },
  figure: { fontFamily, fontSize: 26, lineHeight: 32, fontWeight: '700', letterSpacing: -0.6 },
  amount: { fontFamily, fontSize: 19, lineHeight: 24, fontWeight: '700', letterSpacing: -0.3 },
  input: { fontFamily, fontSize: 18, fontWeight: '500' },
} as const satisfies Record<string, TextStyle>;

export type TypeVariant = keyof typeof typography;
