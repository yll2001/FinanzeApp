import type { RequestHandler } from 'express';
import { createRemoteJWKSet, errors, jwtVerify } from 'jose';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import * as userModel from '../models/user.model.js';
import { AppError } from '../utils/app-error.js';

declare global {
  namespace Express {
    interface Request {
      /** Set by requireUser. */
      user: { id: string; email: string | null };
      /** Set by requireCompany. Every query must be limited to it. */
      companyId: string;
    }
  }
}

const issuer = `${env.SUPABASE_URL}/auth/v1`;
const keys = createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`));

/** Checks the login token from Supabase Auth ("Authorization: Bearer ..."). */
export const requireUser: RequestHandler = async (req, _res, next) => {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
  if (!token) throw new AppError(401, 'no_token', 'Please log in');
  try {
    const { payload } = await jwtVerify(token, keys, { issuer, audience: 'authenticated', algorithms: ['ES256', 'RS256'] });
    if (!payload.sub || payload.is_anonymous === true) throw new AppError(401, 'bad_token', 'Please log in');
    req.user = { id: payload.sub, email: typeof payload.email === 'string' ? payload.email : null };
  } catch (error) {
    // A timeout or an unreachable Supabase is our problem, not a wrong login.
    if (error instanceof errors.JWKSTimeout || !(error instanceof errors.JOSEError || error instanceof AppError)) throw error;
    throw new AppError(401, 'bad_token', 'Please log in again');
  }
  next();
};

/** Finds the company of the logged-in user. */
export const requireCompany: RequestHandler = async (req, _res, next) => {
  const user = await userModel.findById(prisma, req.user.id);
  if (!user) throw new AppError(403, 'no_company', 'Create your company first');
  req.companyId = user.companyId;
  next();
};
