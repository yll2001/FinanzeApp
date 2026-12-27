import { Group, Row } from '@/components/blocks';
import { BranchFields } from '@/components/firm/branch-fields';
import { PartPage } from '@/components/layout';
import { Button, Columns, NumberField, Stepper, Toggle, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';
import { useToastStore } from '@/store/toast-store';
import { cleaningHours } from '@/utils/calc';
import { round2 } from '@/utils/number';

/** Gastronomia: mysafirët dhe pijet. */
function CateringFields() {
  const { t, tr, f } = useI18n();
  const { order, calc, setCatering } = useOrder();
  const { gx } = order;
  return (
    <>
      <Stepper label={t('ga.guests')} step={5} value={gx.guests} onChange={(guests) => setCatering({ guests })} />
      <Toggle label={t('ga.perGuest')} value={gx.perGuest} onChange={(perGuest) => setCatering({ perGuest })} />
      {gx.perGuest && <Txt variant="note" text={tr('ga.perGuestHint')} />}
      <Txt variant="h3" text={t('ga.drinks')} accessibilityRole="header" />
      <Columns>
        <NumberField label={t('ga.drinkCost')} value={gx.drink} onChange={(drink) => setCatering({ drink })} />
        <NumberField label={t('ga.drinkMarkup')} value={gx.dm} onChange={(dm) => setCatering({ dm })} />
      </Columns>
      <Group>
        <Row title={t('ga.drinkRev')} value={f.eur(calc.drinkRevenue)} />
      </Group>
    </>
  );
}

/** Pastrimi: orët dalin nga sipërfaqja dhe ndahen në ekip. */
function CleaningFields() {
  const { t, tr, hours } = useI18n();
  const { order, set, setCleaning } = useOrder();
  const toast = useToastStore((s) => s.show);
  const { cx } = order;
  const cleaning = cleaningHours(order);
  const split = () => {
    const n = order.team.length;
    if (!n) return toast(tr('hrs.needEmp'));
    const travel = round2((cx.sw / 60) * Math.max(1, cx.visits));
    set({ team: order.team.map((m) => ({ ...m, hw: round2(cleaning.total / n), ht: travel })) });
    toast(tr('cl.applied', { h: hours(cleaning.total), n }));
  };
  return (
    <>
      <Columns>
        <NumberField label={t('cl.area')} value={cx.area} onChange={(area) => setCleaning({ area })} />
        <NumberField label={t('cl.perf')} value={cx.perf} onChange={(perf) => setCleaning({ perf })} />
      </Columns>
      <Stepper label={t('cl.visits')} value={cx.visits} onChange={(visits) => setCleaning({ visits })} />
      <Stepper label={t('cl.switch')} step={5} value={cx.sw} onChange={(sw) => setCleaning({ sw })} />
      <Txt variant="note" text={tr('cl.hoursCalc', { h: hours(cleaning.perVisit), t: hours(cleaning.total) })} />
      <Button size="sm" label={t('cl.apply')} onPress={split} />
      <Txt variant="h3" text={t('cl.sur')} accessibilityRole="header" />
      <Columns>
        <NumberField label={t('cl.we')} value={cx.we} onChange={(we) => setCleaning({ we })} />
        <NumberField label={t('cl.night')} value={cx.night} onChange={(night) => setCleaning({ night })} />
        <NumberField label={t('cl.special')} value={cx.sp} onChange={(sp) => setCleaning({ sp })} />
      </Columns>
    </>
  );
}

/** Dega e punës dhe fushat që i duhen vetëm asaj. */
export function BranchScreen() {
  const { t } = useI18n();
  const { order, set } = useOrder();
  return (
    <PartPage title={t('br.title')} from={useJobName()}>
      {order.branch === 'gastro' && <CateringFields />}
      {order.branch === 'clean' && <CleaningFields />}
      <BranchFields branch={order.branch} trade={order.trade} onChange={set} />
    </PartPage>
  );
}
