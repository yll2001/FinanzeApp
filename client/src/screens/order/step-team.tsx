import { useRouter } from 'expo-router';
import { CostChecks } from '@/components/order/cost-checks';
import { DurationFields, durationHours } from '@/components/order/duration-fields';
import { LoggedHoursHint } from '@/components/order/logged-hours-hint';
import { PersonRow } from '@/components/order/person-row';
import { Button, Section, Stepper, Surface, TextButton, TotalRow, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';
import type { Role } from '@/types';
import { cleaningHours } from '@/utils/calc';
import { round2 } from '@/utils/number';

/** Hapi 2: kush punon dhe sa orë. */
export function StepTeam() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const { order, calc, set, setCleaning } = useOrder();
  const employees = useAppStore((s) => s.employees);
  const addEmployee = useAppStore((s) => s.addEmployee);
  const toast = useToastStore((s) => s.show);
  const isClean = order.branch === 'clean';
  const cleaning = cleaningHours(order);

  const applyDuration = () => {
    const hw = durationHours(order.dur);
    set({ team: order.team.map((m) => ({ ...m, hw, calc: order.dur })) });
    toast(tr('t2.applied', { h: hours(hw) }));
  };
  const splitCleaning = () => {
    const n = order.team.length;
    if (!n) return toast(tr('hrs.needEmp'));
    const travel = round2((order.cx.sw / 60) * Math.max(1, order.cx.visits));
    set({ team: order.team.map((m) => ({ ...m, hw: round2(cleaning.total / n), ht: travel })) });
    toast(tr('cl.applied', { h: hours(cleaning.total), n }));
  };
  const create = (role: Role) => router.push({ pathname: '/employee/[id]', params: { id: addEmployee(role, order.id) } });

  return (
    <>
      <Txt variant="h2" text={t('o.h1')} accessibilityRole="header" />
      <LoggedHoursHint />
      {isClean ? (
        <Surface style={{ gap: 14 }}>
          <Txt variant="strong" text={t('cl.s0')} />
          <Txt variant="note" text={tr('cl.hoursCalc', { h: hours(cleaning.perVisit), t: hours(cleaning.total) })} />
          <Stepper label={t('cl.switch')} step={5} value={order.cx.sw} onChange={(sw) => setCleaning({ sw })} />
          <Button size="sm" label={t('cl.apply')} onPress={splitCleaning} />
        </Surface>
      ) : (
        <Surface style={{ gap: 12 }}>
          <Txt variant="strong" text={t('t2.duration')} />
          <Txt variant="note" text={tr('t2.durationHint')} />
          <DurationFields value={order.dur} onChange={(dur) => set({ dur })} />
          <Txt variant="strong" text={`= ${hours(durationHours(order.dur))} ${tr('t2.perPerson')}`} />
          <Button size="sm" label={t('t2.applyAll')} onPress={applyDuration} />
        </Surface>
      )}
      <Section title={t('team.tabEmp')}>
        {employees.filter((e) => e.role !== 'azubi').map((e) => <PersonRow key={e.id} employee={e} />)}
        <TextButton icon="plus" label={t('team.add')} onPress={() => create('geselle')} />
      </Section>
      <Section title={t('t2.azubis')}>
        {employees.filter((e) => e.role === 'azubi').map((e) => <PersonRow key={e.id} employee={e} />)}
        <TextButton icon="plus" label={t('t2.addAzubi')} onPress={() => create('azubi')} />
      </Section>
      <TotalRow label={t('o.teamTotal')} detail={hours(calc.hours)} value={f.eur(calc.labor)} />
      <CostChecks only={['cph', 'margin']} />
    </>
  );
}
