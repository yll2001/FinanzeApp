import { ExtendedFloatingActionButton, FloatingActionButton, Host, Icon, Text } from '@expo/ui/jetpack-compose';
import { useTheme } from '@/theme';
import { DRAWABLES } from './drawables';
import type { FabProps } from './fab.types';

export function Fab({ label, extended, onPress }: FabProps) {
  const { colors: c, mode } = useTheme();
  const icon = <Icon source={DRAWABLES.plus!} tint={c.onAccent} contentDescription={label} />;
  return (
    <Host matchContents colorScheme={mode}>
      {extended ? (
        <ExtendedFloatingActionButton containerColor={c.accent} onClick={onPress}>
          <ExtendedFloatingActionButton.Icon>{icon}</ExtendedFloatingActionButton.Icon>
          <ExtendedFloatingActionButton.Text>
            <Text color={c.onAccent}>{label}</Text>
          </ExtendedFloatingActionButton.Text>
        </ExtendedFloatingActionButton>
      ) : (
        <FloatingActionButton containerColor={c.accent} onClick={onPress}>
          <FloatingActionButton.Icon>{icon}</FloatingActionButton.Icon>
        </FloatingActionButton>
      )}
    </Host>
  );
}
