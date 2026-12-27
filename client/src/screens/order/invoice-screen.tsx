import { useRouter } from 'expo-router';
import { InvoicePaper } from '@/components/order/invoice-paper';
import { FooterActions, Screen, TopBar } from '@/components/layout';
import { Button, Collapsible, Columns, DateField, Field, Hero, Info, Pill, Segmented, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';
import type { InvoiceLang, InvoiceMeta } from '@/types';
import { calcInvoice } from '@/utils/calc';

/** E-fatura gati për dërgim. PDF dhe XRechnung vijnë në hapin tjetër të projektit. */
export function InvoiceScreen() {
  const { t, tr, f } = useI18n();
  const router = useRouter();
  const { order, calc, ctx, set } = useOrder();
  const updateSettings = useAppStore((s) => s.updateSettings);
  const toast = useToastStore((s) => s.show);
  const invoice = calcInvoice(order, calc, ctx);
  const meta = order.invoice;
  if (!meta) return null;
  const update = (patch: Partial<InvoiceMeta>) => set({ invoice: { ...meta, ...patch } });
  const later = () => toast(tr('app.soon'));
  const finish = () => {
    set({ status: 'done' });
    toast(tr('inv.finished'));
    router.dismissTo('/(tabs)');
  };

  return (
    <Screen
      header={<TopBar lead={tr('inv.ui')} title={meta.no} onBack={() => router.back()} />}
      footer={<FooterActions primary={{ label: t('inv.finish'), icon: 'check', onPress: finish }} />}>
      <Hero style={{ gap: 12 }}>
        <Pill tone="ok" label={t('inv.ready')} />
        <Txt variant="price" text={f.eur(invoice.gross)} adjustsFontSizeToFit numberOfLines={1} />
        <Txt variant="note" text={t('inv.total')}>{` · ${meta.no}`}</Txt>
        <Columns>
          <Button size="sm" icon="pdf" label={t('inv.einvPdf')} onPress={later} />
          <Button size="sm" icon="share" label={t('inv.share')} onPress={later} />
        </Columns>
      </Hero>
      <InvoicePaper invoice={invoice} />
      <Surface>
        <Collapsible title={t('inv.edit')}>
          <Field label={t('inv.no')} value={meta.no} onChange={(no) => update({ no })} />
          <Columns>
            <DateField label={t('inv.date')} value={meta.date} onChange={(date) => update({ date })} />
            <DateField label={t('inv.sdate')} value={meta.sdate} onChange={(sdate) => update({ sdate })} />
          </Columns>
          <Segmented<InvoiceLang>
            label={t('inv.lang')}
            value={ctx.settings.invLang}
            options={[{ value: 'de', label: 'Deutsch' }, { value: 'en', label: 'English' }]}
            onChange={(invLang) => updateSettings({ invLang })}
          />
          <Txt variant="note" text={tr('inv.alloc')} />
          <Info term="gobd" />
          <Info term="einv" />
        </Collapsible>
      </Surface>
    </Screen>
  );
}
