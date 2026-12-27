import { StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import type { OrderStatus } from '@/types';
import { useColors } from '@/theme';
import { Txt } from './text';

export type Tone = 'neutral' | 'info' | 'ok' | 'low' | 'bad' | 'hidden';

export const STATUS_TONE: Record<OrderStatus, Tone> = { draft: 'neutral', offer: 'info', work: 'info', billed: 'ok', done: 'ok' };

export function useTone(tone: Tone): { ink: string; background: string } {
  const c = useColors();
  return {
    neutral: { ink: c.text, background: c.surface3 },
    info: { ink: c.info, background: c.infoSoft },
    ok: { ink: c.ok, background: c.okSoft },
    low: { ink: c.low, background: c.lowSoft },
    bad: { ink: c.bad, background: c.badSoft },
    hidden: { ink: c.costHidden, background: c.lowSoft },
  }[tone];
}

/** Etiketë e vogël me ngjyrë: statusi, „shpesh harrohet“. */
export function Pill({ label, tone = 'neutral', stacked }: { label: Label; tone?: Tone; stacked?: boolean }) {
  const { ink, background } = useTone(tone);
  return (
    <View style={[styles.pill, { backgroundColor: background }]}>
      <Txt variant="small" text={label} color={ink} stacked={stacked} align="center" style={styles.text} />
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', flexShrink: 1 },
  text: { fontWeight: '700' },
});
