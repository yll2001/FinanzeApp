import { useRouter } from 'expo-router';
import { Amount, Group, Row } from '@/components/blocks';
import { PartPage } from '@/components/layout';
import { LoggedHoursHint } from '@/components/order/logged-hours-hint';
import { Info } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';
import type { TKey } from '@/i18n/languages';
import { useAppStore } from '@/store/app-store';
import type { Branch, TeamMember } from '@/types';
import { costPerHour } from '@/utils/calc';

const TRAVEL_LABEL: Record<Branch, TKey> = { hw: 'o.ht', free: 'o.ht', gastro: 'ga.ht', clean: 'cl.ht' };

/** Kush punon dhe sa orë. Kush ka 0 orë nuk është në ekip. */
export function OrderTeamScreen() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const { order, calc, set } = useOrder();
  const { employees, addEmployee } = useAppStore();

  const setHours = (emp: string, patch: Partial<Pick<TeamMember, 'hw' | 'ht'>>) => {
    const member = { ...(order.team.find((m) => m.emp === emp) ?? { emp, hw: 0, ht: 0, calc: order.dur }), ...patch };
    const known = order.team.some((m) => m.emp === emp);
    const team = known ? order.team.map((m) => (m.emp === emp ? member : m)) : [...order.team, member];
    set({ team: team.filter((m) => m.hw > 0 || m.ht > 0) });
  };

  return (
    <PartPage title={t('o.h1')} lead={tr('v2.teamLead')} from={useJobName()}>
      <LoggedHoursHint />
      <Group>
        {employees.map((e) => {
          const hw = order.team.find((m) => m.emp === e.id)?.hw ?? 0;
          const name = e.name || tr('emp.new');
          return (
            <Row
              key={e.id}
              title={name}
              note={`${tr(`roleS.${e.role}`)} · ${f.eur(costPerHour(e))}/${tr('unit.h')}`}
              onPress={() => router.push({ pathname: '/employee/[id]', params: { id: e.id } })}
              control={<Amount name={name} value={hw} text={hours(hw)} onChange={(v) => setHours(e.id, { hw: v })} />}
            />
          );
        })}
        <Row add title={t('team.add')} onPress={() => router.push({ pathname: '/employee/[id]', params: { id: addEmployee('geselle', order.id) } })} />
      </Group>
      {calc.team.length > 0 && (
        <Group title={t(TRAVEL_LABEL[order.branch])}>
          {calc.team.map(({ employee: e, member }) => {
            const name = e.name || tr('emp.new');
            return <Row key={e.id} title={name} control={<Amount name={`${name}, ${tr(TRAVEL_LABEL[order.branch])}`} step={0.5} value={member.ht} text={hours(member.ht)} onChange={(v) => setHours(e.id, { ht: v })} />} />;
          })}
        </Group>
      )}
      <Group>
        <Row title={t('v2.teamCost')} note={hours(calc.hours)} value={f.eur(calc.labor)} />
      </Group>
      <Info term="cph" />
      <Info term="travel" />
    </PartPage>
  );
}
