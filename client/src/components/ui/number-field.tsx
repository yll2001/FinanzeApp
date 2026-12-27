import { useState, type ReactNode } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import type { Label } from '@/i18n/translate';
import { parseNumber } from '@/utils/number';
import { Field } from './field';

interface Props {
  label?: Label;
  labelColor?: string;
  value: number;
  onChange: (value: number) => void;
  info?: ReactNode;
  placeholder?: string;
  big?: boolean;
  align?: 'center' | 'right';
  accessibilityLabel?: string;
  /** Zeroja shfaqet si fushë bosh. */
  emptyZero?: boolean;
}

/** Fushë numrash: gjatë shkrimit ruan tekstin („1,“), jashtë saj shfaq numrin e formatuar. */
export function NumberField({ value, onChange, emptyZero, placeholder = '0', ...rest }: Props) {
  const { f } = useI18n();
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <Field
      {...rest}
      placeholder={placeholder}
      keyboardType="decimal-pad"
      inputMode="decimal"
      value={draft ?? (emptyZero && !value ? '' : f.input(value))}
      onChange={(text) => {
        setDraft(text);
        onChange(Math.max(0, parseNumber(text)));
      }}
      onBlur={() => setDraft(null)}
    />
  );
}
