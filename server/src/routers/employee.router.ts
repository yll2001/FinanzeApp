import { Router } from 'express';
import * as employee from '../controllers/employee.controller.js';
import { validateBody, validateId } from '../middleware/validate.js';
import { employeeCreate, employeeUpdate } from '../validators/team.validator.js';

export const employeeRouter = Router()
  .get('/', employee.list)
  .post('/', validateBody(employeeCreate), employee.create)
  .patch('/:id', validateId, validateBody(employeeUpdate), employee.update)
  .delete('/:id', validateId, employee.remove);
