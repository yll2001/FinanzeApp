import { Linking, Share, StyleSheet, View } from 'react-native';
import { Sheet } from '@/components/layout';
import { Button, Columns, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { INVOICE_TEXTS } from '@/i18n/invoice-texts';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';
import { calcInvoice, offerGroups } from '@/utils/calc';
import { addDays, today } from '@/utils/date';
import { formatterForLocale } from '@/utils/format';
import { OFFER_VALID_DAYS, offerNumber, offerText } from '@/utils/offer-text';
import { LTR_PROPS, LTR_STYLE } from '@/utils/ltr';

const INK = '#1b1d24';
const MUTED = '#5b6070';

/** Oferta ashtu siç e sheh klienti: pa kostot e brendshme. */
export function OfferSheet() {
  const { t, tr } = useI18n();
  const { order, calc, ctx, set } = useOrder();
  const company = useAppStore((s) => s.company);
  const toast = useToastStore((s) => s.show);
  const invoice = calcInvoice(order, calc, ctx);
  const groups = offerGroups(invoice, ctx);
  const T = INVOICE_TEXTS[ctx.settings.invLang];
  const f = formatterForLocale(T.locale);
  const message = offerText(order, company, ctx.settings, invoice, groups);
  const later = () => toast(tr('app.soon'));
  /** Pasi oferta niset, hapi tjetër i punës është fatura. */
  const sent = () => {
    if (order.status === 'draft') set({ status: 'offer' });
  };

  const rows: [string, number][] = [
    ...groups.map((g): [string, number] => [g.label, g.amount]),
    [T.net, invoice.net],
    ...(invoice.small ? [] : [[`${T.vat} ${f.num(invoice.rate)} %`, invoice.tax] as [string, number]]),
  ];
  return (
    <Sheet title={t('of.title')} lead={tr('of.lead')}>
      <View {...LTR_PROPS} style={[styles.paper, LTR_STYLE]}>
        <Txt variant="small" color={MUTED} text={company.name} />
        <Txt variant="strong" color={INK} text={`${T.offer} · ${order.title}`} />
        <Txt variant="small" color={MUTED} text={`${T.offerFor} ${order.customer.name || '–'} · ${offerNumber(order)}`} />
        {rows.map(([label, amount]) => (
          <View key={label} style={styles.line}>
            <Txt variant="note" color={INK} text={label} style={styles.grow} />
            <Txt variant="label" color={INK} text={f.eur(amount)} />
          </View>
        ))}
        <View style={styles.line}>
          <Txt variant="strong" color={INK} text={T.gross} style={styles.grow} />
          <Txt variant="amount" color={INK} text={f.eur(invoice.gross)} />
        </View>
        <Txt variant="small" color={MUTED} text={T.valid.replace('{d}', f.date(addDays(today(), OFFER_VALID_DAYS)))} />
        {invoice.small && <Txt variant="small" color={MUTED} text={T.klein} />}
      </View>
      <Button variant="primary" icon="chat" label={t('of.wa')} onPress={() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(message)}`).then(sent, later)} />
      <Columns>
        <Button size="sm" icon="share" label={t('inv.share')} onPress={() => Share.share({ message }).then((result) => result.action !== Share.dismissedAction && sent(), later)} />
        <Button size="sm" icon="pdf" label={t('of.pdf')} onPress={later} />
      </Columns>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  paper: { backgroundColor: '#ffffff', borderRadius: 18, padding: 18, gap: 6 },
  line: { flexDirection: 'row', gap: 12, paddingVertical: 7, borderBottomWidth: 1, borderColor: '#e3e5ec' },
  grow: { flex: 1 },
});
