import { Router } from 'express';
import * as invoice from '../controllers/invoice.controller.js';
import * as order from '../controllers/order.controller.js';
import { validateBody, validateId } from '../middleware/validate.js';
import { invoiceCreate, orderCreate, orderUpdate } from '../validators/order.validator.js';

export const orderRouter = Router()
  .get('/', order.list)
  .post('/', validateBody(orderCreate), order.create)
  .get('/:id', validateId, order.show)
  .patch('/:id', validateId, validateBody(orderUpdate), order.update)
  .delete('/:id', validateId, order.remove)
  .post('/:id/invoice', validateId, validateBody(invoiceCreate), invoice.issue);
