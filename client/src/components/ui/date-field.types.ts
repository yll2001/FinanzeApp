import type { Label } from '@/i18n/translate';

export interface DateFieldProps {
  label: Label;
  /** Data „2026-12-25“ ose ora „07:30“. */
  value: string;
  mode?: 'date' | 'time';
  onChange: (value: string) => void;
}
