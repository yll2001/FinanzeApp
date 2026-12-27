import Svg, { Path } from 'react-native-svg';
import { ICONS, type IconName } from '@/constants/icons';
import { useI18n } from '@/hooks/use-i18n';
import { useColors } from '@/theme';

/** Shigjetat ndjekin drejtimin e leximit. */
const DIRECTIONAL: IconName[] = ['back', 'next', 'chevron'];

interface Props {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 22, color, strokeWidth = 2.2 }: Props) {
  const c = useColors();
  const { rtl } = useI18n();
  const mirrored = rtl && DIRECTIONAL.includes(name);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden style={mirrored && { transform: [{ scaleX: -1 }] }}>
      <Path d={ICONS[name]} stroke={color ?? c.text} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
