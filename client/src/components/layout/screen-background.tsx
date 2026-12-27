import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';
import { useSvgId } from '@/hooks/use-svg-id';
import { isIos, useTheme } from '@/theme';

const BLOBS = [
  { cx: '96%', cy: '0%', rx: '80%', ry: '32%' },
  { cx: '-8%', cy: '40%', rx: '58%', ry: '26%' },
  { cx: '108%', cy: '66%', rx: '58%', ry: '26%' },
  { cx: '16%', cy: '104%', rx: '86%', ry: '28%' },
];

const splitAlpha = (rgba: string) => {
  const [r, g, b, a] = rgba.match(/[\d.]+/g) ?? ['0', '0', '0', '0'];
  return { color: `rgb(${r},${g},${b})`, opacity: Number(a) };
};

/** iOS: njolla të buta me ngjyra, që xhami të ketë çfarë të thyejë. Android: sfond i pastër. */
export function ScreenBackground() {
  const { colors: c } = useTheme();
  const id = useSvgId('glow');
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: c.bg, pointerEvents: 'none' }]}>
      {isIos && (
        <Svg width="100%" height="100%">
          <Defs>
            {c.glow.map((glow, i) => {
              const { color, opacity } = splitAlpha(glow);
              return (
                <RadialGradient key={i} id={`${id}${i}`} cx="50%" cy="50%" r="50%">
                  <Stop offset="0" stopColor={color} stopOpacity={opacity} />
                  <Stop offset="1" stopColor={color} stopOpacity={0} />
                </RadialGradient>
              );
            })}
          </Defs>
          {BLOBS.map((b, i) => (
            <Ellipse key={i} {...b} fill={`url(#${id}${i})`} />
          ))}
        </Svg>
      )}
    </View>
  );
}
