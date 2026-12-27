import { Router } from 'express';
import * as invoice from '../controllers/invoice.controller.js';
import { validateId } from '../middleware/validate.js';

export const invoiceRouter = Router().get('/', invoice.list).get('/:id', validateId, invoice.show);
