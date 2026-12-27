import type { TimeEntry } from '@/types';
import { round2 } from './number';

function minutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** Orët e një regjistrimi: drejtpërdrejt ose nga–deri minus pushimi (edhe pas mesnate). */
export function entryHours(entry: TimeEntry): number {
  if (entry.mode === 'h') return entry.hours;
  let diff = minutes(entry.to) - minutes(entry.from);
  if (diff < 0) diff += 24 * 60;
  return Math.max(0, round2((diff - entry.pause) / 60));
}

export type LoggedHours = Record<string, { work: number; travel: number }>;

export function loggedForOrder(times: TimeEntry[], orderId: string): LoggedHours {
  const result: LoggedHours = {};
  for (const entry of times) {
    if (entry.order !== orderId) continue;
    const row = (result[entry.emp] ??= { work: 0, travel: 0 });
    row[entry.type] += entryHours(entry);
  }
  return result;
}
