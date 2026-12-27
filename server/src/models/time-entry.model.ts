import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

type Data = Omit<Prisma.TimeEntryUncheckedCreateInput, 'companyId'>;

export const findMany = (db: Db, companyId: string) => db.timeEntry.findMany({ where: { companyId }, orderBy: { createdAt: 'asc' } });

export const create = (db: Db, companyId: string, data: Data) => db.timeEntry.create({ data: { ...data, companyId } });

export const update = (db: Db, companyId: string, id: string, data: Partial<Data>) =>
  db.timeEntry.update({ where: { id, companyId }, data });

export const remove = (db: Db, companyId: string, id: string) => db.timeEntry.delete({ where: { id, companyId } });
