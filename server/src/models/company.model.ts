import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

export const findById = (db: Db, id: string) => db.company.findUniqueOrThrow({ where: { id } });

/** The company, its settings and its first user are created together or not at all. */
export const createWithUser = (db: Db, data: Prisma.CompanyCreateInput, user: { id: string; email: string | null }) =>
  db.company.create({ data: { ...data, settings: { create: {} }, users: { create: user } } });

export const update = (db: Db, id: string, data: Prisma.CompanyUpdateInput) => db.company.update({ where: { id }, data });
