import type { Request, Response } from 'express';
import * as orderService from '../services/order.service.js';

export async function list(req: Request, res: Response) {
  res.json(await orderService.listOrders(req.companyId));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await orderService.createOrder(req.companyId, req.body));
}

export async function update(req: Request<{ id: string }>, res: Response) {
  res.json(await orderService.updateOrder(req.companyId, req.params.id, req.body));
}

export async function remove(req: Request<{ id: string }>, res: Response) {
  await orderService.removeOrder(req.companyId, req.params.id);
  res.status(204).end();
}

export async function show(req: Request<{ id: string }>, res: Response) {
  res.json(await orderService.getOrder(req.companyId, req.params.id));
}
