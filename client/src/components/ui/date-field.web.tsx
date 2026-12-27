import { createElement } from 'react';
import { plain } from '@/i18n/translate';
import { typography, useTheme } from '@/theme';
import type { DateFieldProps } from './date-field.types';
import { FieldShell } from './field';

export function DateField({ label, value, mode = 'date', onChange }: DateFieldProps) {
  const { colors: c, mode: theme } = useTheme();
  return (
    <FieldShell label={label}>
      {createElement('input', {
        type: mode, value,
        'aria-label': plain(label),
        onChange: (e: { target: { value: string } }) => e.target.value && onChange(e.target.value),
        style: { ...typography.input, color: c.text, colorScheme: theme, background: 'none', border: 0, padding: '9px 14px', width: '100%', boxSizing: 'border-box', minWidth: 0 },
      })}
    </FieldShell>
  );
}
