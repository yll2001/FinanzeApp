import type { Request, Response } from 'express';
import * as invoiceService from '../services/invoice.service.js';

export async function list(req: Request, res: Response) {
  res.json(await invoiceService.listInvoices(req.companyId));
}

export async function show(req: Request<{ id: string }>, res: Response) {
  res.json(await invoiceService.getInvoice(req.companyId, req.params.id));
}

/** POST /orders/:id/invoice */
export async function issue(req: Request<{ id: string }>, res: Response) {
  res.status(201).json(await invoiceService.issueInvoice(req.companyId, req.params.id, req.body));
}
