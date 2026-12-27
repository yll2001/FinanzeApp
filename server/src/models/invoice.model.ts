import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

// There is no update and no remove on purpose: an issued invoice must stay as it is.
export const findMany = (db: Db, companyId: string) => db.invoice.findMany({ where: { companyId }, orderBy: { createdAt: 'desc' } });

export const findOne = (db: Db, companyId: string, id: string) => db.invoice.findUnique({ where: { id, companyId } });

export const findByOrder = (db: Db, companyId: string, orderId: string) => db.invoice.findUnique({ where: { orderId, companyId } });

export const create = (db: Db, data: Prisma.InvoiceUncheckedCreateInput) => db.invoice.create({ data });
