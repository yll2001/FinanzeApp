import { INVOICE_TEXTS } from '@/i18n/invoice-texts';
import type { Company, Order, Settings } from '@/types';
import type { InvoiceCalc, OfferGroup } from './calc';
import { addDays, today } from './date';
import { formatterForLocale } from './format';

export const OFFER_VALID_DAYS = 30;
export const offerNumber = (order: Order) => `AN-${order.date.slice(0, 4)}-${order.id.slice(0, 4).toUpperCase()}`;

/** Oferta si tekst i thjeshtë, për WhatsApp dhe për kopjim. */
export function offerText(order: Order, company: Company, settings: Settings, invoice: InvoiceCalc, groups: OfferGroup[]): string {
  const T = INVOICE_TEXTS[settings.invLang];
  const f = formatterForLocale(T.locale);
  const tax = invoice.small ? T.klein : `${T.vat} ${f.num(invoice.rate)} %: ${f.eur(invoice.tax)}`;
  return [
    `${T.offer} ${offerNumber(order)} – ${company.name}`,
    order.title,
    order.customer.name && `${T.offerFor} ${order.customer.name}`,
    '',
    ...groups.map((g) => `• ${g.label}: ${f.eur(g.amount)}`),
    '',
    `${T.net}: ${f.eur(invoice.net)}`,
    tax,
    `${T.gross}: ${f.eur(invoice.gross)}`,
    T.valid.replace('{d}', f.date(addDays(today(), OFFER_VALID_DAYS))),
    T.thanks,
  ]
    .filter((line, i, all) => line !== '' || all[i - 1] !== '')
    .join('\n');
}
