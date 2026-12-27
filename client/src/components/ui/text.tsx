import type { ReactNode } from 'react';
import { Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';
import { inBrackets, type Bilingual, type Label } from '@/i18n/translate';
import { typography, useColors, type TypeVariant } from '@/theme';

const GERMAN_SCALE: Partial<Record<TypeVariant, number>> = { h1: 0.6, h2: 0.66, h3: 0.84 };
const GERMAN_ON_OWN_LINE: TypeVariant[] = ['h1', 'h2'];

interface Props extends Omit<TextProps, 'style'> {
  variant?: TypeVariant;
  /** Teksti; kur vjen nga `t()`, gjermanishtja del vetë në kllapa. */
  text?: Label;
  children?: ReactNode;
  color?: string;
  align?: TextStyle['textAlign'];
  /** Gjermanishtja në rresht të vetin (butona, pllaka, segmente). */
  stacked?: boolean;
  style?: StyleProp<TextStyle>;
}

/** I vetmi komponent për tekst në aplikacion. */
export function Txt({ variant = 'body', text, children, color, align, stacked, style, ...rest }: Props) {
  const c = useColors();
  const base = typography[variant];
  const label: Partial<Bilingual> = typeof text === 'object' ? text : { text };
  const ownLine = stacked ?? GERMAN_ON_OWN_LINE.includes(variant);
  const scale = GERMAN_SCALE[variant];
  const germanStyle: TextStyle = {
    fontSize: base.fontSize * (scale ?? 0.88),
    ...(scale && 'lineHeight' in base && { lineHeight: base.lineHeight * (scale + 0.12) }),
    fontWeight: '500',
    letterSpacing: 0,
    color: color ?? c.muted,
  };

  return (
    <Text {...rest} style={[base, { color: color ?? c.text, textAlign: align }, style]}>
      {label.text}
      {label.tail && ownLine && label.tail}
      {label.de && (
        <Text style={germanStyle}>
          {ownLine ? '\n' : ' '}
          {inBrackets(label.de)}
        </Text>
      )}
      {label.tail && !ownLine && label.tail}
      {children}
    </Text>
  );
}
