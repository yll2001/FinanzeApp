import type { Label } from '@/i18n/translate';

export interface SegmentedProps<T extends string | number> {
  /** Titulli mbi kontroll. */
  label?: Label;
  value: T;
  options: { value: T; label: Label }[];
  onChange: (value: T) => void;
}
