import { z } from 'zod';

export const text = z.string().trim().max(300);
export const day = z.iso.date();
export const money = z.number().min(0).max(9_999_999_999);
export const hours = z.number().min(0).max(100_000);
export const percent = z.number().min(0).max(1000);
/** Consumption, price per litre or per kilometre. */
export const rate = z.number().min(0).max(1000);

export const branch = z.enum(['hw', 'gastro', 'clean', 'free']);
/** The app sends '' for "no trade"; the database keeps null. */
export const trade = z.enum(['shk', 'maler', 'tischler', 'gala', 'dach', 'fliesen', '']).transform((value) => value || null);
export const fuel = z.enum(['diesel', 'benzin']);
export const unit = z.enum(['h', 'Stk', 'm', 'm²', 'm³', 'kg', 't', 'l', 'km', 'Tag', 'pausch']);

/** The app may choose the id itself, so it can show a new row before the server answers. */
export const newId = { id: z.uuid().optional() };
