import { StyleSheet, View } from 'react-native';
import { useInsets } from '@/hooks/use-insets';
import { useToastStore } from '@/store/toast-store';
import { useColors } from '@/theme';
import { Txt } from '@/components/ui';

/** Mesazh i shkurtër lart, mbi çdo ekran. */
export function Toast() {
  const message = useToastStore((s) => s.message);
  const insets = useInsets();
  const c = useColors();
  if (!message) return null;
  return (
    <View role="status" aria-live="polite" style={[styles.box, { top: insets.top + 10, backgroundColor: c.text }]}>
      <Txt variant="label" color={c.bg} text={message} align="center" />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { position: 'absolute', start: 20, end: 20, borderRadius: 22, paddingHorizontal: 18, paddingVertical: 13, pointerEvents: 'none', zIndex: 10 },
});
