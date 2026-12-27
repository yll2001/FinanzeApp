import { Pressable } from 'react-native';
import type { IconName } from '@/constants/icons';
import type { Label } from '@/i18n/translate';
import { plain } from '@/i18n/translate';
import { byKit, useColors } from '@/theme';
import { Icon } from './icon';
import { Surface } from './surface';

interface Props {
  icon: IconName;
  label: Label;
  onPress: () => void;
  size?: number;
  /** Pa sfond, p.sh. „hiq“ te një rresht. */
  quiet?: boolean;
  tint?: string;
  color?: string;
}

export function IconButton({ icon, label, onPress, size = byKit({ ios: 46, android: 48 }), quiet, tint, color }: Props) {
  const c = useColors();
  const box = { width: size, height: size, alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={plain(label)} hitSlop={6} style={({ pressed }) => (quiet ? [box, pressed && { opacity: 0.6 }] : pressed && { opacity: 0.8 })}>
      {quiet ? (
        <Icon name={icon} size={20} color={color ?? c.muted} />
      ) : (
        <Surface kind="control" interactive tint={tint} style={[box, { borderRadius: size / 2 }]}>
          <Icon name={icon} color={color} />
        </Surface>
      )}
    </Pressable>
  );
}
