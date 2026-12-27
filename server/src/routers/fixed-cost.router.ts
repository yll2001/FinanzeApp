import { Router } from 'express';
import * as fixedCost from '../controllers/fixed-cost.controller.js';
import { validateBody, validateId } from '../middleware/validate.js';
import { fixedCostCreate, fixedCostUpdate } from '../validators/team.validator.js';

export const fixedCostRouter = Router()
  .get('/', fixedCost.list)
  .post('/', validateBody(fixedCostCreate), fixedCost.create)
  .patch('/:id', validateId, validateBody(fixedCostUpdate), fixedCost.update)
  .delete('/:id', validateId, fixedCost.remove);
