import { Router } from 'express';
import * as timeEntry from '../controllers/time-entry.controller.js';
import { validateBody, validateId } from '../middleware/validate.js';
import { timeCreate, timeUpdate } from '../validators/team.validator.js';

export const timeRouter = Router()
  .get('/', timeEntry.list)
  .post('/', validateBody(timeCreate), timeEntry.create)
  .patch('/:id', validateId, validateBody(timeUpdate), timeEntry.update)
  .delete('/:id', validateId, timeEntry.remove);
