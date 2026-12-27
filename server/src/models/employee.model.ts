import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

type Data = Omit<Prisma.EmployeeUncheckedCreateInput, 'companyId' | 'teams' | 'times'>;

export const findMany = (db: Db, companyId: string) => db.employee.findMany({ where: { companyId }, orderBy: { createdAt: 'asc' } });

/** How many of these ids belong to the company. */
export const countOwned = (db: Db, companyId: string, ids: string[]) => db.employee.count({ where: { companyId, id: { in: ids } } });

export const create = (db: Db, companyId: string, data: Data) => db.employee.create({ data: { ...data, companyId } });

export const update = (db: Db, companyId: string, id: string, data: Partial<Data>) =>
  db.employee.update({ where: { id, companyId }, data });

export const remove = (db: Db, companyId: string, id: string) => db.employee.delete({ where: { id, companyId } });
