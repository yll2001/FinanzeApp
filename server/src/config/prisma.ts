import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, type Prisma } from '../../generated/prisma/client.js';
import { env } from './env.js';

export const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });

/** The normal client or an open transaction, so every model function works in both. */
export type Db = PrismaClient | Prisma.TransactionClient;
