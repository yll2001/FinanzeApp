import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler, unknownRoute } from './middleware/error-handler.js';
import { apiRouter } from './routers/index.js';

export const app = express()
  .use(helmet())
  .use(cors({ origin: env.CORS_ORIGINS }))
  .get('/health', (_req, res) => {
    res.json({ ok: true });
  })
  .use(express.json({ limit: '1mb' }))
  .use('/api', apiRouter)
  .use(unknownRoute)
  .use(errorHandler);
