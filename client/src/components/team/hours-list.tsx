import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Button, Chips, EmptyState, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { TimeEntry } from '@/types';
import { today } from '@/utils/date';
import { entryHours } from '@/utils/hours';
import { sum } from '@/utils/number';
import { firstName } from '@/utils/text';

const ALL = 'all';

function HoursRow({ entry }: { entry: TimeEntry }) {
  const { tr, hours } = useI18n();
  const router = useRouter();
  const employee = useAppStore((s) => s.employees.find((e) => e.id === entry.emp));
  const order = useAppStore((s) => s.orders.find((o) => o.id === entry.order));
  const detail = [order ? order.title || tr('o.newTitle') : tr('hrs.noOrder'), entry.task, entry.type === 'travel' && tr('hrs.travelShort')];
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/hours/[id]', params: { id: entry.id } })}>
      <Surface kind="row" interactive style={styles.row}>
        <Avatar size={40} name={employee?.name ?? '?'} apprentice={employee?.role === 'azubi'} />
        <View style={styles.grow}>
          <Txt variant="strong" text={employee?.name ?? '?'} />
          <Txt variant="note" text={detail.filter(Boolean).join(' · ')} />
        </View>
        <Txt variant="amount" text={hours(entryHours(entry))} />
      </Surface>
    </Pressable>
  );
}

/** Fleta e orëve: shuma e muajit, filtri sipas personit dhe regjistrimet ditë për ditë. */
export function HoursList() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const { employees, times, addTime } = useAppStore();
  const [filter, setFilter] = useState(ALL);

  if (!employees.length) return <EmptyState text={tr('hrs.needEmp')} />;
  const entries = times.filter((x) => filter === ALL || x.emp === filter).sort((a, b) => b.date.localeCompare(a.date));
  const month = today().slice(0, 7);
  const perEmployee = employees
    .map((e) => ({ e, total: sum(times.filter((x) => x.emp === e.id && x.date.startsWith(month)), entryHours) }))
    .filter((x) => x.total > 0);
  const days = [...new Set(entries.map((x) => x.date))];
  const create = () => router.push({ pathname: '/hours/[id]', params: { id: addTime(filter === ALL ? employees[0].id : filter), fresh: '1' } });

  return (
    <>
      <Button variant="primary" icon="clock" label={t('hrs.add')} onPress={create} />
      {perEmployee.length > 0 && (
        <Surface style={styles.month}>
          <Txt variant="label" text={t('hrs.month')} />
          {perEmployee.map(({ e, total }) => (
            <View key={e.id} style={styles.line}>
              <Txt text={e.name} style={styles.grow} />
              <Txt variant="strong" text={hours(total)} />
            </View>
          ))}
        </Surface>
      )}
      <Chips value={filter} onChange={setFilter} options={[{ value: ALL, label: t('btn.all') }, ...employees.map((e) => ({ value: e.id, label: firstName(e.name) || '?' }))]} />
      {!entries.length && <EmptyState text={tr('hrs.empty')} />}
      {days.map((day) => {
        const items = entries.filter((x) => x.date === day);
        return (
          <View key={day} style={styles.day}>
            <View style={styles.line}>
              <Txt variant="label" text={f.date(day)} style={styles.grow} />
              <Txt variant="note" text={t('hrs.total')}>{`: ${hours(sum(items, entryHours))}`}</Txt>
            </View>
            {items.map((x) => <HoursRow key={x.id} entry={x} />)}
          </View>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grow: { flex: 1 },
  month: { gap: 8 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  day: { gap: 8 },
});
