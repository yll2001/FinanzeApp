import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Surface, Txt } from '@/components/ui';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import type { Employee } from '@/types';
import { baseWage, billingRate, costPerHour } from '@/utils/calc';

export function EmployeeCard({ employee: e }: { employee: Employee }) {
  const { t, tr, f } = useI18n();
  const ctx = useCalcContext();
  const router = useRouter();
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/employee/[id]', params: { id: e.id } })}>
      <Surface kind="row" interactive style={styles.row}>
        <Avatar name={e.name} apprentice={e.role === 'azubi'} />
        <View style={styles.text}>
          <Txt variant="strong" text={e.name || tr('emp.new')} />
          <Txt variant="note" text={t(`role.${e.role}`)}>{e.role === 'azubi' && ` · ${tr('team.year', { n: e.year })}`}</Txt>
          <Txt variant="note" text={tr('team.base', { x: f.eur(baseWage(e)) })} />
          <View style={styles.rates}>
            <Txt variant="note" text={t('team.cost')}>
              {' '}
              <Txt variant="label" text={f.eur(costPerHour(e))} />
            </Txt>
            <Txt variant="note" text={t('team.bill')}>
              {' '}
              <Txt variant="label" text={f.eur(billingRate(e, ctx))} />
            </Txt>
          </View>
        </View>
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  text: { flex: 1, gap: 1 },
  rates: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, marginTop: 4 },
});
