import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Button, Collapsible, IconButton, Info, Stepper, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { TKey } from '@/i18n/languages';
import type { Branch, Employee, TeamMember } from '@/types';
import { costPerHour } from '@/utils/calc';
import { DurationFields, durationHours } from './duration-fields';

const TRAVEL_LABEL: Record<Branch, TKey> = { hw: 'o.ht', free: 'o.ht', gastro: 'ga.ht', clean: 'cl.ht' };

/** Një punonjës te hapi „Ekipi“: i planifikuar me orë, ose gati për t'u shtuar. */
export function PersonRow({ employee: e }: { employee: Employee }) {
  const { t, tr, f, hours } = useI18n();
  const { order, calc, set } = useOrder();
  const router = useRouter();
  const member = order.team.find((m) => m.emp === e.id);
  const update = (patch: Partial<TeamMember>) => set({ team: order.team.map((m) => (m.emp === e.id ? { ...m, ...patch } : m)) });

  const head = (
    <View style={styles.head}>
      <Pressable accessibilityRole="button" accessibilityLabel={e.name || tr('emp.new')} onPress={() => router.push({ pathname: '/employee/[id]', params: { id: e.id } })}>
        <Avatar name={e.name} apprentice={e.role === 'azubi'} />
      </Pressable>
      <View style={styles.grow}>
        <Txt variant="strong" text={e.name || tr('emp.new')} />
        <Txt variant="note" text={t(`role.${e.role}`)}>
          {e.role === 'azubi' && ` · ${tr('team.yearShort', { n: e.year })}`} · {f.eur(costPerHour(e))}/{tr('unit.h')}
        </Txt>
      </View>
      {member ? (
        <>
          <Txt variant="strong" text={f.eur(calc.team.find((x) => x.employee.id === e.id)?.total ?? 0)} />
          <IconButton quiet icon="close" size={36} label={t('o.out')} onPress={() => set({ team: order.team.filter((m) => m.emp !== e.id) })} />
        </>
      ) : (
        <Button
          size="sm"
          label={t('o.plan')}
          style={styles.plan}
          onPress={() => set({ team: [...order.team, { emp: e.id, hw: durationHours(order.dur), ht: 0, calc: order.dur }] })}
        />
      )}
    </View>
  );

  return (
    <Surface kind="row" style={styles.row}>
      {head}
      {member && (
        <>
          <Stepper label={t('t2.total')} value={member.hw} onChange={(hw) => update({ hw })} />
          <Collapsible title={t('t2.more')}>
            <DurationFields value={member.calc} onChange={(d) => update({ calc: d })} />
            <View style={styles.head}>
              <Txt variant="strong" text={`= ${hours(durationHours(member.calc))}`} style={styles.grow} />
              <Button size="sm" label={t('t2.apply')} onPress={() => update({ hw: durationHours(member.calc) })} style={styles.apply} />
            </View>
            <Stepper label={t(TRAVEL_LABEL[order.branch])} step={0.5} value={member.ht} onChange={(ht) => update({ ht })} info={<Info term="travel" />} />
          </Collapsible>
        </>
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  row: { gap: 12 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  grow: { flex: 1 },
  plan: { width: 124 },
  apply: { width: 150 },
});
