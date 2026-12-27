import { Pressable, StyleSheet } from 'react-native';
import type { Label } from '@/i18n/translate';
import { isIos, radius, useColors } from '@/theme';
import { Surface } from './surface';
import { Txt } from './text';

export interface ChipProps {
  label: Label;
  selected: boolean;
  onPress: () => void;
}

export function Chip({ label, selected, onPress }: ChipProps) {
  const c = useColors();
  const tint = selected ? (isIos ? c.accent : c.accentSoft) : isIos ? undefined : 'transparent';
  const ink = selected ? (isIos ? c.onAccent : c.onAccentSoft) : undefined;
  return (
    <Pressable role="radio" aria-checked={selected} onPress={onPress}>
      <Surface kind="control" tint={tint} interactive style={[styles.chip, !isIos && { borderWidth: 1, borderColor: selected ? c.accentSoft : c.line }]}>
        <Txt variant="label" text={label} color={ink} />
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { minHeight: 44, borderRadius: isIos ? 22 : radius.pill, paddingHorizontal: 16, justifyContent: 'center' },
});
