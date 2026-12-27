import { Prisma } from '../../generated/prisma/client.js';

type Plain<T> = { [K in keyof T]: T[K] extends Prisma.Decimal ? number : T[K] };

/** Decimal columns become normal numbers for the JSON answer. */
export function plain<T extends object>(row: T): Plain<T> {
  return Object.fromEntries(
    Object.entries(row).map(([key, value]) => [key, Prisma.Decimal.isDecimal(value) ? value.toNumber() : value]),
  ) as Plain<T>;
}
