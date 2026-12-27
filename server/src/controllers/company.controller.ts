import type { Request, Response } from 'express';
import { getAppData } from '../services/app-data.service.js';
import * as companyService from '../services/company.service.js';

export async function appData(req: Request, res: Response) {
  res.json(await getAppData(req.companyId));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await companyService.createCompany(req.user, req.body));
}

export async function show(req: Request, res: Response) {
  res.json(await companyService.getCompany(req.companyId));
}

export async function update(req: Request, res: Response) {
  res.json(await companyService.updateCompany(req.companyId, req.body));
}

export async function showSettings(req: Request, res: Response) {
  res.json(await companyService.getSettings(req.companyId));
}

export async function updateSettings(req: Request, res: Response) {
  res.json(await companyService.updateSettings(req.companyId, req.body));
}
