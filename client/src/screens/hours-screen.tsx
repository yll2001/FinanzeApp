import { useRouter } from 'expo-router';
import { Group, PageTitle, Row } from '@/components/blocks';
import { FooterActions, Screen, TopBar } from '@/components/layout';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';
import { parseIso } from '@/utils/date';
import { entryHours } from '@/utils/hours';

/** Fleta e orëve, një grup për çdo ditë. */
export function HoursScreen() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const { times, employees, orders, addTime } = useAppStore();
  const toast = useToastStore((s) => s.show);
  const days = [...new Set(times.map((x) => x.date))].sort().reverse();
  const add = () => {
    if (!employees.length) return toast(tr('hrs.needEmp'));
    router.push({ pathname: '/hours/[id]', params: { id: addTime(employees[0].id, orders[0]?.id), fresh: '1' } });
  };
  return (
    <Screen
      header={<TopBar onBack={() => router.back()} title={t('v2.team')} />}
      footer={<FooterActions primary={{ label: t('v2.log'), icon: 'plus', onPress: add }} />}>
      <PageTitle title={t('v2.sheet')} />
      {days.map((day) => (
        <Group key={day} title={f.longDate(parseIso(day))}>
          {times.filter((x) => x.date === day).map((x) => {
            const name = employees.find((e) => e.id === x.emp)?.name ?? '?';
            const order = orders.find((o) => o.id === x.order);
            return (
              <Row key={x.id} person={name} title={name} note={[order?.title, x.task].filter(Boolean).join(' · ') || tr('hrs.noOrder')} value={hours(entryHours(x))} onPress={() => router.push({ pathname: '/hours/[id]', params: { id: x.id } })} />
            );
          })}
        </Group>
      ))}
    </Screen>
  );
}
