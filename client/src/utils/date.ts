const pad = (n: number, len = 2) => String(n).padStart(len, '0');

export const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function parseIso(value: string): Date {
  const [y, m, d] = value.split('-').map(Number);
  return y ? new Date(y, (m || 1) - 1, d || 1) : new Date();
}

export const today = () => toIso(new Date());

export function addDays(value: string, days: number): string {
  const d = parseIso(value);
  d.setDate(d.getDate() + days);
  return toIso(d);
}

export const invoiceNumber = (n: number) => `RE-${new Date().getFullYear()}-${pad(n, 4)}`;
