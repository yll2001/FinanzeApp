import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { Sheet } from '@/components/layout';
import { Button, Columns, Field, Info, NumberField, Segmented, Stepper, TextButton, TotalRow } from '@/components/ui';
import { ROLES } from '@/constants/catalog';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { Role } from '@/types';
import { billingRate, costPerHour } from '@/utils/calc';

export function EmployeeSheet() {
  const { t, tr, f } = useI18n();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const e = useAppStore((s) => s.employees.find((x) => x.id === id));
  const update = useAppStore((s) => s.updateEmployee);
  const remove = useAppStore((s) => s.removeEmployee);
  const ctx = useCalcContext();
  if (!e) return <Redirect href="/(tabs)/team" />;
  return (
    <Sheet title={e.name || t('emp.new')}>
      <Field label={t('emp.name')} placeholder={tr('emp.namePh')} value={e.name} onChange={(name) => update(e.id, { name })} />
      <Segmented<Role> label={t('emp.role')} value={e.role} options={ROLES.map((r) => ({ value: r, label: t(`roleS.${r}`) }))} onChange={(role) => update(e.id, { role })} />
      {e.role === 'azubi' ? (
        <>
          <Segmented<number> label={t('emp.year')} value={e.year} options={[1, 2, 3, 4].map((y) => ({ value: y, label: String(y) }))} onChange={(year) => update(e.id, { year })} />
          <Columns>
            <NumberField emptyZero label={t('emp.verg')} value={e.verg} onChange={(verg) => update(e.id, { verg })} />
            <NumberField label={t('emp.std')} value={e.std} onChange={(std) => update(e.id, { std })} />
          </Columns>
        </>
      ) : (
        <Stepper label={t('emp.wage')} step={0.5} value={e.wage} onChange={(wage) => update(e.id, { wage })} />
      )}
      <Stepper label={t('emp.lnk')} step={0.05} min={1} value={e.lnk} onChange={(lnk) => update(e.id, { lnk })} info={<Info term="lnk" />} />
      <TotalRow label={t('emp.cph')} value={f.eur(costPerHour(e))} />
      <Info term="cph" />
      <TotalRow label={t('emp.bill')} value={f.eur(billingRate(e, ctx))} />
      <Info term="bill" />
      <Button variant="primary" label={t('btn.done')} onPress={() => router.back()} />
      <TextButton
        danger
        center
        label={t('emp.remove')}
        onPress={() => {
          router.back();
          remove(e.id);
        }}
      />
    </Sheet>
  );
}
