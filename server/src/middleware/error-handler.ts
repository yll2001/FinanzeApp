import type { ErrorRequestHandler, RequestHandler } from 'express';
import { Prisma } from '../../generated/prisma/client.js';
import { AppError } from '../utils/app-error.js';

export const unknownRoute: RequestHandler = () => {
  throw new AppError(404, 'not_found', 'Not found');
};

function toAppError(error: unknown): AppError | null {
  if (error instanceof AppError) return error;
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') return new AppError(404, 'not_found', 'Not found');
    if (error.code === 'P2002') return new AppError(409, 'exists', 'This already exists');
  }
  // Errors from express.json: broken JSON or a body that is too large.
  const status = (error as { status?: unknown } | null)?.status;
  if (typeof status === 'number' && status >= 400 && status < 500) return new AppError(status, 'bad_request', 'Bad request');
  return null;
}

/** The only place that answers with an error. Unknown errors are logged and never shown. */
export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const known = toAppError(error);
  if (!known) console.error(error);
  res.status(known?.status ?? 500).json({
    error: known ? { code: known.code, message: known.message } : { code: 'server_error', message: 'Something went wrong' },
  });
};
