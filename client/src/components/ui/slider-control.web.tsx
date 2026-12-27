import { createElement } from 'react';
import { useColors } from '@/theme';
import type { SliderControlProps } from './slider-control.types';

export function SliderControl({ value, min, max, onChange, accessibilityLabel }: SliderControlProps) {
  const c = useColors();
  return createElement('input', {
    type: 'range', min, max, step: 1, value,
    'aria-label': accessibilityLabel,
    onChange: (e: { target: { value: string } }) => onChange(Number(e.target.value)),
    style: { flex: 1, minWidth: 0, height: 44, accentColor: c.accent },
  });
}
