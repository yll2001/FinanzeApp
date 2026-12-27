import { StyleSheet, View } from 'react-native';
import { Button, Field, IconButton, Info, NumberField, Section, Stepper, Surface, TotalRow, Txt } from '@/components/ui';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { fixedTotal, overheadPerHour } from '@/utils/calc';

/** Kostot fikse të muajit ÷ orët produktive = kostot e përgjithshme për orë. */
export function OverheadSection() {
  const { t, tr, f } = useI18n();
  const { fixed, settings, addFixed, updateFixed, removeFixed, updateSettings } = useAppStore();
  const ctx = useCalcContext();
  return (
    <Section title={t('firm.ovh')}>
      <Surface style={styles.card}>
        <Txt variant="label" text={t('firm.fixed')} />
        <Info term="ovh" />
        {!fixed.length && <Txt variant="note" text={tr('firm.fixedEmpty')} />}
        {fixed.map((row) => (
          <View key={row.id} style={styles.row}>
            <View style={styles.name}>
              <Field value={row.name} onChange={(name) => updateFixed(row.id, { name })} placeholder={tr('firm.fixedNamePh')} accessibilityLabel={tr('firm.fixedName')} />
            </View>
            <View style={styles.amount}>
              <NumberField emptyZero align="right" value={row.amt} onChange={(amt) => updateFixed(row.id, { amt })} accessibilityLabel={tr('firm.fixedAmt')} />
            </View>
            <IconButton quiet icon="close" size={34} label={t('btn.remove')} onPress={() => removeFixed(row.id)} />
          </View>
        ))}
        <Button size="sm" variant="outline" icon="plus" label={t('firm.addFixed')} onPress={addFixed} />
        <Stepper label={t('firm.prodH')} step={10} value={settings.prodHours} onChange={(prodHours) => updateSettings({ prodHours })} info={<Info tip="firm.prodHTip" />} />
        <TotalRow label={tr('firm.ovhRes', { a: f.eur(fixedTotal(ctx)) })} value={`${f.eur(overheadPerHour(ctx))}/${tr('unit.h')}`} />
      </Surface>
    </Section>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { flex: 2 },
  amount: { flex: 1 },
});
