import { Router } from 'express';
import * as company from '../controllers/company.controller.js';
import { requireCompany, requireUser } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { companyBody, settingsBody } from '../validators/company.validator.js';
import { employeeRouter } from './employee.router.js';
import { fixedCostRouter } from './fixed-cost.router.js';
import { invoiceRouter } from './invoice.router.js';
import { orderRouter } from './order.router.js';
import { timeRouter } from './time-entry.router.js';

/** Everything under /api needs a login; everything after requireCompany also needs a company. */
export const apiRouter = Router()
  .use(requireUser)
  .post('/company', validateBody(companyBody), company.create)
  .use(requireCompany)
  .get('/app-data', company.appData)
  .get('/company', company.show)
  .patch('/company', validateBody(companyBody), company.update)
  .get('/settings', company.showSettings)
  .patch('/settings', validateBody(settingsBody), company.updateSettings)
  .use('/fixed-costs', fixedCostRouter)
  .use('/employees', employeeRouter)
  .use('/orders', orderRouter)
  .use('/times', timeRouter)
  .use('/invoices', invoiceRouter);
