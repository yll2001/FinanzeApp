import { prisma } from '../config/prisma.js';
import * as companyModel from '../models/company.model.js';
import * as orderModel from '../models/order.model.js';
import * as settingsModel from '../models/settings.model.js';
import { notFound } from '../utils/app-error.js';
import { toDate, toDay, today } from '../utils/date.js';
import { plain } from '../utils/plain.js';
import type { OrderCreate, OrderUpdate } from '../validators/order.validator.js';
import { assertEmployees } from './team.service.js';

/** From the database row to the Order type of the app. */
function toOrder(row: orderModel.OrderRow) {
  const {
    companyId: _companyId, createdAt: _createdAt, updatedAt: _updatedAt,
    customerName, customerStreet, customerZip, customerCity, customerEmail, customerRef,
    trade, date, team, invoice, ...rest
  } = row;
  return {
    ...plain(rest),
    trade: trade ?? '',
    date: toDay(date),
    customer: { name: customerName, street: customerStreet, zip: customerZip, city: customerCity, email: customerEmail, ref: customerRef },
    team: team.map((m) => ({ emp: m.employeeId, hw: m.hw.toNumber(), ht: m.ht.toNumber(), calc: m.calc })),
    invoice: invoice && { no: invoice.number, date: toDay(invoice.date), sdate: toDay(invoice.serviceDate) },
  };
}

/** From the app's fields to the columns; fields that were not sent stay undefined and are not touched. */
function toColumns({ customer, date, team: _team, ...rest }: OrderUpdate) {
  return {
    ...rest,
    ...(date && { date: toDate(date) }),
    customerName: customer?.name, customerStreet: customer?.street, customerZip: customer?.zip,
    customerCity: customer?.city, customerEmail: customer?.email, customerRef: customer?.ref,
  };
}

const toTeamRows = (team: NonNullable<OrderUpdate['team']>) =>
  team.map(({ emp, ...member }, position) => ({ ...member, employeeId: emp, position }));

export const listOrders = async (companyId: string) => (await orderModel.findMany(prisma, companyId)).map(toOrder);

export async function getOrder(companyId: string, id: string) {
  const row = await orderModel.findOne(prisma, companyId, id);
  if (!row) throw notFound('Order');
  return toOrder(row);
}

/** What the app doesn't send comes from the company and its settings. */
export async function createOrder(companyId: string, { id, team = [], ...body }: OrderCreate) {
  await assertEmployees(companyId, team.map((m) => m.emp));
  const [company, settings] = await Promise.all([companyModel.findById(prisma, companyId), settingsModel.find(prisma, companyId)]);
  const fuel = body.fuel ?? settings.fuel;
  const branch = body.branch ?? company.branch;
  return toOrder(
    await orderModel.create(prisma, companyId, {
      ...toColumns(body),
      id,
      branch,
      trade: body.trade !== undefined ? body.trade : branch === 'hw' ? company.trade : null,
      date: toDate(body.date ?? today()),
      fuel,
      cons: body.cons ?? settings.cons,
      fuelPrice: body.fuelPrice ?? settings[fuel],
      wear: body.wear ?? settings.wear,
      risk: body.risk ?? settings.risk,
      profit: body.profit ?? settings.profit,
      team: { create: toTeamRows(team) },
    }),
  );
}

export async function updateOrder(companyId: string, id: string, body: OrderUpdate) {
  if (body.team) await assertEmployees(companyId, body.team.map((m) => m.emp));
  // A new team replaces the old one; Prisma runs both steps in one transaction.
  const team = body.team && { deleteMany: {}, create: toTeamRows(body.team) };
  return toOrder(await orderModel.update(prisma, companyId, id, { ...toColumns(body), team }));
}

export const removeOrder = (companyId: string, id: string) => orderModel.remove(prisma, companyId, id);
