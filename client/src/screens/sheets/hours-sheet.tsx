import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { Sheet } from '@/components/layout';
import { Button, Columns, DateField, Field, Segmented, Select, Stepper, TextButton, TotalRow } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { TimeEntry } from '@/types';
import { entryHours } from '@/utils/hours';

export function HoursSheet() {
  const { t, tr, hours } = useI18n();
  const router = useRouter();
  const { id, fresh } = useLocalSearchParams<{ id: string; fresh?: string }>();
  const { times, employees, orders, updateTime, removeTime } = useAppStore();
  const x = times.find((e) => e.id === id);
  if (!x) return <Redirect href="/(tabs)/team" />;
  const set = (patch: Partial<TimeEntry>) => updateTime(x.id, patch);
  return (
    <Sheet title={t(fresh ? 'hrs.add' : 'hrs.edit')}>
      <DateField label={t('hrs.date')} value={x.date} onChange={(date) => set({ date })} />
      <Select label={t('hrs.emp')} value={x.emp} options={employees.map((e) => ({ value: e.id, label: `${e.name || tr('emp.new')} (${tr(`roleS.${e.role}`)})` }))} onChange={(emp) => set({ emp })} />
      <Select
        label={t('hrs.order')}
        value={x.order}
        options={[{ value: '', label: tr('hrs.noOrder') }, ...orders.map((o) => ({ value: o.id, label: [o.title || tr('o.newTitle'), o.customer.name].filter(Boolean).join(' – ') }))]}
        onChange={(order) => set({ order })}
      />
      <Segmented<TimeEntry['type']> label={t('hrs.type')} value={x.type} options={[{ value: 'work', label: t('hrs.work') }, { value: 'travel', label: t('hrs.travel') }]} onChange={(type) => set({ type })} />
      <Segmented<TimeEntry['mode']> label={t('hrs.mode')} value={x.mode} options={[{ value: 'h', label: t('hrs.modeH') }, { value: 'span', label: t('hrs.modeSpan') }]} onChange={(mode) => set({ mode })} />
      {x.mode === 'span' ? (
        <>
          <Columns>
            <DateField mode="time" label={t('hrs.from')} value={x.from} onChange={(from) => set({ from })} />
            <DateField mode="time" label={t('hrs.to')} value={x.to} onChange={(to) => set({ to })} />
          </Columns>
          <Stepper label={t('hrs.pause')} step={15} value={x.pause} onChange={(pause) => set({ pause })} />
          <TotalRow label={t('hrs.hours')} value={hours(entryHours(x))} />
        </>
      ) : (
        <Stepper label={t('hrs.hours')} step={0.5} value={x.hours} onChange={(value) => set({ hours: value })} />
      )}
      <Field label={t('hrs.task')} placeholder={tr('hrs.taskPh')} value={x.task} onChange={(task) => set({ task })} />
      <Button variant="primary" label={t('btn.save')} onPress={() => router.back()} />
      <TextButton
        danger
        center
        label={t(fresh ? 'btn.cancel' : 'btn.delete')}
        onPress={() => {
          router.back();
          removeTime(x.id);
        }}
      />
    </Sheet>
  );
}
