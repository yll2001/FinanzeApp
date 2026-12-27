import { StyleSheet, View } from 'react-native';
import { Button, Txt, useTone } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';
import { loggedForOrder } from '@/utils/hours';
import { sum } from '@/utils/number';

/** Shfaqet kur fleta e orëve ka orë që puna ende s'i ka marrë. */
export function LoggedHoursHint() {
  const { t, tr, hours } = useI18n();
  const { order } = useOrder();
  const times = useAppStore((s) => s.times);
  const apply = useAppStore((s) => s.applyLoggedHours);
  const toast = useToastStore((s) => s.show);
  const tone = useTone('info');

  const logged = loggedForOrder(times, order.id);
  const total = sum(Object.values(logged), (x) => x.work + x.travel);
  const applied = Object.entries(logged).every(([emp, x]) => {
    const m = order.team.find((y) => y.emp === emp);
    return m && (!x.work || m.hw === x.work) && (!x.travel || m.ht === x.travel);
  });
  if (!total || applied) return null;
  return (
    <View style={[styles.box, { backgroundColor: tone.background }]}>
      <Txt variant="note" color={tone.ink} text={tr('hrs.applyHint', { h: hours(total) })} />
      <Button
        size="sm"
        label={t('hrs.apply')}
        onPress={() => {
          apply(order.id);
          toast(tr('hrs.applied'));
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ box: { borderRadius: 22, padding: 15, gap: 10 } });
