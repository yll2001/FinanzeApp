import { Host, SegmentedButton, SingleChoiceSegmentedButtonRow } from '@expo/ui/jetpack-compose';
import { defaultMinSize, fillMaxWidth } from '@expo/ui/jetpack-compose/modifiers';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { ComposeLabel } from './compose-label';
import type { SegmentedProps } from './segmented.types';
import { Txt } from './text';

export function Segmented<T extends string | number>({ label, value, options, onChange }: SegmentedProps<T>) {
  const { colors: c, mode } = useTheme();
  const colors = {
    activeContainerColor: c.accent, activeContentColor: c.onAccent, activeBorderColor: c.accent,
    inactiveContainerColor: c.secondary, inactiveContentColor: c.text, inactiveBorderColor: c.secondary,
  };
  return (
    <View style={styles.wrap}>
      {label && <Txt variant="label" text={label} />}
      <Host matchContents={{ vertical: true }} colorScheme={mode}>
        <SingleChoiceSegmentedButtonRow modifiers={[fillMaxWidth()]}>
          {options.map((o) => (
            <SegmentedButton key={o.value} selected={o.value === value} onClick={() => onChange(o.value)} colors={colors} modifiers={[defaultMinSize({ minHeight: 52 })]}>
              <SegmentedButton.Label>
                <ComposeLabel label={o.label} size={options.length > 3 ? 11.5 : 13} color={o.value === value ? c.onAccent : c.text} />
              </SegmentedButton.Label>
            </SegmentedButton>
          ))}
        </SingleChoiceSegmentedButtonRow>
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { gap: 7 } });
