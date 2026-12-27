import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

const include = {
  team: { orderBy: { position: 'asc' } },
  invoice: { select: { number: true, date: true, serviceDate: true } },
} satisfies Prisma.OrderInclude;

export type OrderRow = Prisma.OrderGetPayload<{ include: typeof include }>;
type Data = Omit<Prisma.OrderUncheckedCreateInput, 'companyId' | 'invoice' | 'times'>;

export const findMany = (db: Db, companyId: string) =>
  db.order.findMany({ where: { companyId }, orderBy: { createdAt: 'desc' }, include });

export const findOne = (db: Db, companyId: string, id: string) => db.order.findUnique({ where: { id, companyId }, include });

export const count = (db: Db, companyId: string, id: string) => db.order.count({ where: { id, companyId } });

/** Holds the order until the transaction ends, so nobody else can issue its invoice meanwhile. */
export const lock = (db: Db, companyId: string, id: string) =>
  db.$queryRaw<{ id: string }[]>`SELECT "id" FROM "Order" WHERE "id" = ${id}::uuid AND "companyId" = ${companyId}::uuid FOR UPDATE`;

export const create = (db: Db, companyId: string, data: Data) => db.order.create({ data: { ...data, companyId }, include });

export const update = (db: Db, companyId: string, id: string, data: Prisma.OrderUpdateInput) =>
  db.order.update({ where: { id, companyId }, data, include });

export const remove = (db: Db, companyId: string, id: string) => db.order.delete({ where: { id, companyId } });
