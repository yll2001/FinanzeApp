import { prisma } from '../config/prisma.js';
import * as companyModel from '../models/company.model.js';
import { getSettings, toCompany } from './company.service.js';
import { listOrders } from './order.service.js';
import { listEmployees, listFixedCosts, listTimes } from './team.service.js';

/** Everything the app needs at the start, in the shape of its AppData type (without `quick`, which stays on the phone). */
export async function getAppData(companyId: string) {
  const [company, settings, fixed, employees, orders, times] = await Promise.all([
    companyModel.findById(prisma, companyId),
    getSettings(companyId),
    listFixedCosts(companyId),
    listEmployees(companyId),
    listOrders(companyId),
    listTimes(companyId),
  ]);
  return { onboarded: true, plan: company.plan, billing: company.billing, company: toCompany(company), settings, fixed, employees, orders, times };
}
