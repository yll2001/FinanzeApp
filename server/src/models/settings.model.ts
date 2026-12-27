import type { Db } from '../config/prisma.js';
import type { Prisma } from '../../generated/prisma/client.js';

export const find = (db: Db, companyId: string) => db.settings.findUniqueOrThrow({ where: { companyId } });

export const update = (db: Db, companyId: string, data: Prisma.SettingsUpdateInput) =>
  db.settings.update({ where: { companyId }, data });

/** Counts up in one step, so two invoices at the same moment never get the same number. */
export const takeInvoiceNumber = async (db: Db, companyId: string) => {
  const settings = await db.settings.update({ where: { companyId }, data: { nextInv: { increment: 1 } } });
  return { settings, taken: settings.nextInv - 1 };
};
