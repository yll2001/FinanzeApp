import type { RequestHandler } from 'express';
import { z } from 'zod';
import { AppError } from '../utils/app-error.js';

/** Checks the request body and replaces it with the clean version. */
export const validateBody =
  (schema: z.ZodType): RequestHandler =>
  (req, _res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
      const issue = result.error.issues[0];
      throw new AppError(400, 'invalid', `${issue?.path.join('.') || 'body'}: ${issue?.message}`);
    }
    req.body = result.data;
    next();
  };

const uuid = z.uuid();

/** An id that is no UUID can't exist, so it is the same as "not found". */
export const validateId: RequestHandler = (req, _res, next) => {
  if (!uuid.safeParse(req.params.id).success) throw new AppError(404, 'not_found', 'Not found');
  next();
};
