import type { Db } from '../config/prisma.js';

export const findById = (db: Db, id: string) => db.user.findUnique({ where: { id } });
