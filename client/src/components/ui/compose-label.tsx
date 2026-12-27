import { Column, Text } from '@expo/ui/jetpack-compose';
import type { Label } from '@/i18n/translate';

/** Etiketë dy rreshtash për komponentët Compose: gjuha e përdoruesit, poshtë gjermanishtja. */
export function ComposeLabel({ label, size = 16, color }: { label: Label; size?: number; color?: string }) {
  const l = typeof label === 'string' ? { text: label } : label;
  return (
    <Column horizontalAlignment="center">
      <Text color={color} style={{ fontSize: size, fontWeight: '600', textAlign: 'center' }}>{`${l.text}${l.tail ?? ''}`}</Text>
      {l.de && <Text color={color} style={{ fontSize: size * 0.8, textAlign: 'center' }}>{`(${l.de})`}</Text>}
    </Column>
  );
}
