import { useRouter } from 'expo-router';
import { Group, PageTitle, Row } from '@/components/blocks';
import { Screen } from '@/components/layout';
import { Info } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { costPerHour } from '@/utils/calc';
import { entryHours } from '@/utils/hours';
import { sum } from '@/utils/number';

export function TeamScreen() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const { employees, times, addEmployee } = useAppStore();
  const open = (id: string) => router.push({ pathname: '/employee/[id]', params: { id } });
  return (
    <Screen inTabs>
      <PageTitle title={t('v2.team')} lead={employees.length ? undefined : tr('team.empty')} />
      <Group>
        <Row icon="clock" title={t('v2.sheet')} note={tr('v2.sheetNote', { h: hours(sum(times, entryHours)) })} onPress={() => router.push('/hours')} />
      </Group>
      <Group title={t('v2.people')}>
        {employees.map((e) => (
          <Row key={e.id} person={e.name} title={e.name || tr('emp.new')} note={tr(`roleS.${e.role}`)} value={tr('v2.perHour', { x: f.eur(costPerHour(e)) })} onPress={() => open(e.id)} />
        ))}
        <Row add title={t('team.add')} onPress={() => open(addEmployee('geselle'))} />
      </Group>
      <Info term="cph" />
    </Screen>
  );
}
