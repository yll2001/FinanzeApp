import { FilterChip, Host } from '@expo/ui/jetpack-compose';
import { plain } from '@/i18n/translate';
import { Text } from '@expo/ui/jetpack-compose';
import { useTheme } from '@/theme';
import type { ChipProps } from './chip';

export function Chip({ label, selected, onPress }: ChipProps) {
  const { colors: c, mode } = useTheme();
  return (
    <Host matchContents colorScheme={mode}>
      <FilterChip selected={selected} onClick={onPress} colors={{ selectedContainerColor: c.accentSoft, selectedLabelColor: c.onAccentSoft, labelColor: c.text }}>
        <FilterChip.Label>
          <Text>{plain(label)}</Text>
        </FilterChip.Label>
      </FilterChip>
    </Host>
  );
}
