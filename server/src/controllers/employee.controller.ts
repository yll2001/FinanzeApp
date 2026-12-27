import type { Request, Response } from 'express';
import * as teamService from '../services/team.service.js';

export async function list(req: Request, res: Response) {
  res.json(await teamService.listEmployees(req.companyId));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await teamService.createEmployee(req.companyId, req.body));
}

export async function update(req: Request<{ id: string }>, res: Response) {
  res.json(await teamService.updateEmployee(req.companyId, req.params.id, req.body));
}

export async function remove(req: Request<{ id: string }>, res: Response) {
  await teamService.removeEmployee(req.companyId, req.params.id);
  res.status(204).end();
}
