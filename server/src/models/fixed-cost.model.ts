import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

type Data = Omit<Prisma.FixedCostUncheckedCreateInput, 'companyId'>;

export const findMany = (db: Db, companyId: string) => db.fixedCost.findMany({ where: { companyId }, orderBy: { createdAt: 'asc' } });

export const create = (db: Db, companyId: string, data: Data) => db.fixedCost.create({ data: { ...data, companyId } });

export const update = (db: Db, companyId: string, id: string, data: Partial<Data>) =>
  db.fixedCost.update({ where: { id, companyId }, data });

export const remove = (db: Db, companyId: string, id: string) => db.fixedCost.delete({ where: { id, companyId } });
