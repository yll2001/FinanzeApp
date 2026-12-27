import { Button, Txt, useTone, type Tone } from '@/components/ui';
import type { Label } from '@/i18n/translate';
import { StyleSheet, View } from 'react-native';

interface Props {
  title: Label;
  text: string;
  action: Label;
  onPress: () => void;
  tone?: Tone;
}

/** Një gjë që kërkon vëmendje tani, me butonin që e zgjidh. */
export function NextStep({ title, text, action, onPress, tone = 'info' }: Props) {
  const { ink, background } = useTone(tone);
  return (
    <View style={[styles.box, { backgroundColor: background }]}>
      <Txt variant="h3" text={title} color={ink} accessibilityRole="header" />
      <Txt text={text} />
      <Button size="sm" label={action} onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { borderRadius: 28, padding: 18, gap: 10 } });
