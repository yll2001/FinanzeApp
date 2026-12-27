import { StyleSheet, View } from 'react-native';
import { Txt } from '@/components/ui';
import { useOrder } from '@/hooks/use-order';
import { INVOICE_TEXTS } from '@/i18n/invoice-texts';
import { useAppStore } from '@/store/app-store';
import { useColors } from '@/theme';
import type { InvoiceCalc } from '@/utils/calc';
import { formatterForLocale } from '@/utils/format';
import { LTR_PROPS, LTR_STYLE } from '@/utils/ltr';

const INK = '#1b1d24';
const MUTED = '#5b6070';
const LINE = '#d9dce5';

/** Fatura si letër: gjithmonë e bardhë dhe në gjuhën e faturës, edhe kur aplikacioni është i errët. */
export function InvoicePaper({ invoice }: { invoice: InvoiceCalc }) {
  const { order } = useOrder();
  const c = useColors();
  const company = useAppStore((s) => s.company);
  const settings = useAppStore((s) => s.settings);
  const T = INVOICE_TEXTS[settings.invLang];
  const f = formatterForLocale(T.locale);
  const { customer, invoice: meta } = order;
  if (!meta) return null;

  const text = (value: string, bold?: boolean) => <Txt variant="small" color={INK} text={value} style={bold && styles.bold} />;
  const facts: [string, string][] = [
    [T.no, meta.no], [T.date, f.date(meta.date)], [T.sdate, f.date(meta.sdate)], [T.due, f.date(invoice.due)],
    ...(customer.ref ? [[T.ref, customer.ref] as [string, string]] : []),
  ];
  const totals: [string, number][] = [[T.net, invoice.net], [`${T.vat} ${f.num(invoice.rate)} %`, invoice.tax]];
  const unitOf = (unit: string) => (T.units as Record<string, string>)[unit] ?? unit;

  return (
    <View {...LTR_PROPS} style={[styles.paper, LTR_STYLE, { borderTopColor: c.accent }]}>
      <View>
        {text(company.name, true)}
        {text(`${company.owner} · ${company.street} · ${company.zip} ${company.city}`)}
        {text(`${company.phone} · ${company.email}`)}
      </View>
      <View>
        {text(customer.name, true)}
        {text(customer.street)}
        {text(`${customer.zip} ${customer.city}`)}
      </View>
      <Txt variant="h2" color={INK} text={T.title} />
      {text(`${T.service}: ${order.title}`, true)}
      <View style={styles.facts}>
        {facts.map(([label, value]) => (
          <View key={label} style={styles.fact}>
            <Txt variant="tiny" color={MUTED} text={label} />
            {text(value)}
          </View>
        ))}
      </View>
      <View style={styles.table}>
        {invoice.lines.map((line, i) => (
          <View key={i} style={styles.line}>
            <Txt variant="small" color={MUTED} text={String(i + 1)} style={styles.position} />
            <View style={styles.grow}>
              {text(line.name)}
              <Txt variant="tiny" color={MUTED} text={`${f.num(line.qty)} ${unitOf(line.unit)} × ${f.eur(line.unitPrice)}`} />
            </View>
            {text(f.eur(line.amount))}
          </View>
        ))}
      </View>
      <View style={styles.totals}>
        {totals.map(([label, value]) => (
          <View key={label} style={styles.total}>
            {text(label)}
            {text(f.eur(value))}
          </View>
        ))}
        <View style={styles.total}>
          <Txt variant="strong" color={INK} text={T.gross} />
          <Txt variant="strong" color={INK} text={f.eur(invoice.gross)} />
        </View>
      </View>
      {text(T.terms.replace('{d}', String(settings.due)))}
      {invoice.small && text(T.klein)}
      <View style={styles.footer}>
        <Txt variant="tiny" color={MUTED} text={`${T.taxNo}: ${company.taxNo}${company.vatId && !invoice.small ? ` · ${T.vatId}: ${company.vatId}` : ''}`} />
        <Txt variant="tiny" color={MUTED} text={`${company.bank} · IBAN: ${company.iban}${company.bic ? ` · BIC: ${company.bic}` : ''}`} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  paper: { backgroundColor: '#ffffff', borderRadius: 14, borderTopWidth: 6, padding: 18, gap: 14, boxShadow: '0 6px 24px rgba(20,20,45,0.14)' },
  bold: { fontWeight: '700' },
  facts: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 8 },
  fact: { width: '50%' },
  table: { borderTopWidth: 1, borderColor: LINE },
  line: { flexDirection: 'row', gap: 8, paddingVertical: 8, borderBottomWidth: 1, borderColor: LINE },
  position: { width: 16 },
  grow: { flex: 1 },
  totals: { gap: 5 },
  total: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  footer: { borderTopWidth: 1, borderColor: LINE, paddingTop: 10, gap: 3 },
});
