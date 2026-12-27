import type { Prisma } from '../../generated/prisma/client.js';
import { prisma } from '../config/prisma.js';
import * as companyModel from '../models/company.model.js';
import * as settingsModel from '../models/settings.model.js';
import * as userModel from '../models/user.model.js';
import { AppError } from '../utils/app-error.js';
import { plain } from '../utils/plain.js';
import type { CompanyBody, SettingsBody } from '../validators/company.validator.js';

type CompanyRow = Awaited<ReturnType<typeof companyModel.findById>>;
type SettingsRow = Awaited<ReturnType<typeof settingsModel.find>>;

/** The app writes "no trade" as ''. Plan and billing are separate: the user can't change them here. */
export function toCompany({ id: _id, plan: _plan, billing: _billing, createdAt: _c, updatedAt: _u, trade, ...rest }: CompanyRow) {
  return { ...rest, trade: trade ?? '' };
}

export function toSettings({ companyId: _companyId, ...rest }: SettingsRow) {
  return plain(rest);
}

export async function createCompany(user: { id: string; email: string | null }, body: CompanyBody) {
  if (await userModel.findById(prisma, user.id)) throw new AppError(409, 'has_company', 'You already have a company');
  return toCompany(await companyModel.createWithUser(prisma, body, user));
}

export const getCompany = async (companyId: string) => toCompany(await companyModel.findById(prisma, companyId));

export const updateCompany = async (companyId: string, body: CompanyBody) =>
  toCompany(await companyModel.update(prisma, companyId, body));

export const getSettings = async (companyId: string) => toSettings(await settingsModel.find(prisma, companyId));

export async function updateSettings(companyId: string, { guides, ...body }: SettingsBody) {
  const data: Prisma.SettingsUpdateInput = body;
  if (guides) {
    // The app sends only the changed guide values.
    const saved = await settingsModel.find(prisma, companyId);
    data.guides = { ...(saved.guides as Prisma.JsonObject), ...guides };
  }
  return toSettings(await settingsModel.update(prisma, companyId, data));
}
