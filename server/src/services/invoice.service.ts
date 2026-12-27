import { Prisma } from '../../generated/prisma/client.js';
import { prisma } from '../config/prisma.js';
import * as companyModel from '../models/company.model.js';
import * as invoiceModel from '../models/invoice.model.js';
import * as orderModel from '../models/order.model.js';
import * as settingsModel from '../models/settings.model.js';
import { AppError, notFound } from '../utils/app-error.js';
import { addDays, toDate, toDay, today } from '../utils/date.js';
import { plain } from '../utils/plain.js';
import type { InvoiceCreate } from '../validators/order.validator.js';

type InvoiceRow = Awaited<ReturnType<typeof invoiceModel.create>>;

const MAX_TOTAL = 9_999_999_999;

const toInvoice = ({ companyId: _companyId, createdAt: _createdAt, date, serviceDate, dueDate, ...rest }: InvoiceRow) => ({
  ...plain(rest), date: toDay(date), serviceDate: toDay(serviceDate), dueDate: toDay(dueDate),
});

/** Adds up the lines with exact decimals. The unit price is rounded, so a line may differ by half a cent per unit. */
export function invoiceTotals(lines: InvoiceCreate['lines'], vatRate: Prisma.Decimal | number) {
  let net = new Prisma.Decimal(0);
  for (const line of lines) {
    const amount = new Prisma.Decimal(line.amount);
    const difference = amount.minus(new Prisma.Decimal(line.unitPrice).times(line.qty)).abs();
    if (amount.decimalPlaces() > 2 || difference.gt(new Prisma.Decimal(line.qty).times(0.005).plus(0.01))) {
      throw new AppError(400, 'wrong_amount', `The amount of "${line.name}" is not quantity × price`);
    }
    net = net.plus(amount);
  }
  const vat = net.times(vatRate).div(100).toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);
  const gross = net.plus(vat);
  if (gross.gt(MAX_TOTAL)) throw new AppError(400, 'too_large', 'The total is too large');
  return { net, vat, gross };
}

export const listInvoices = async (companyId: string) => (await invoiceModel.findMany(prisma, companyId)).map(toInvoice);

export async function getInvoice(companyId: string, id: string) {
  const row = await invoiceModel.findOne(prisma, companyId, id);
  if (!row) throw notFound('Invoice');
  return toInvoice(row);
}

/**
 * Issues the invoice of an order. Calling it again returns the same invoice.
 * If anything fails, the whole transaction is undone and no number is lost.
 */
export async function issueInvoice(companyId: string, orderId: string, body: InvoiceCreate) {
  const invoice = await prisma.$transaction(async (tx) => {
    const locked = await orderModel.lock(tx, companyId, orderId);
    if (!locked.length) throw notFound('Order');
    const existing = await invoiceModel.findByOrder(tx, companyId, orderId);
    if (existing) return existing;

    const order = await orderModel.findOne(tx, companyId, orderId);
    if (!order) throw notFound('Order');
    const { settings, taken } = await settingsModel.takeInvoiceNumber(tx, companyId);
    const { owner, name, street, zip, city, phone, email, taxMode, taxNo, vatId, iban, bic, bank } =
      await companyModel.findById(tx, companyId);

    const date = body.date ?? today();
    // Small businesses (§ 19 UStG) show no VAT.
    const vatRate = taxMode === 'klein' ? 0 : settings.vat;
    const row = await invoiceModel.create(tx, {
      companyId,
      orderId,
      number: `RE-${date.slice(0, 4)}-${String(taken).padStart(4, '0')}`,
      date: toDate(date),
      serviceDate: body.sdate ? toDate(body.sdate) : order.date,
      dueDate: toDate(addDays(date, settings.due)),
      lang: settings.invLang,
      title: order.title,
      seller: { owner, name, street, zip, city, phone, email, taxMode, taxNo, vatId, iban, bic, bank },
      customer: {
        name: order.customerName, street: order.customerStreet, zip: order.customerZip,
        city: order.customerCity, email: order.customerEmail, ref: order.customerRef,
      },
      lines: body.lines,
      vatRate,
      ...invoiceTotals(body.lines, vatRate),
    });
    if (order.status !== 'done') await orderModel.update(tx, companyId, orderId, { status: 'billed' });
    return row;
  });
  return toInvoice(invoice);
}
