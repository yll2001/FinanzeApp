import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, useReducedMotion, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useColors } from '@/theme';
import { clamp } from '@/utils/number';

const MIN = -0.2;
const MAX = 0.4;
const SIZE = { width: 172, height: 104 };
const CENTER = { x: 86, y: 88 };
const RADIUS = 70;

const angleOf = (margin: number) => -90 + clamp((margin - MIN) / (MAX - MIN), 0, 1) * 180;
function point(margin: number, r: number) {
  const a = (angleOf(margin) * Math.PI) / 180;
  return `${(CENTER.x + r * Math.sin(a)).toFixed(1)} ${(CENTER.y - r * Math.cos(a)).toFixed(1)}`;
}
const arc = (from: number, to: number) => `M${point(from, RADIUS)} A${RADIUS} ${RADIUS} 0 0 1 ${point(to, RADIUS)}`;

/** Matësi i marzhit: humbje, i ngushtë, i shëndetshëm. `target` është marzhi minimal i dëshiruar. */
export function MarginGauge({ margin, target, label }: { margin: number; target: number; label: string }) {
  const c = useColors();
  const still = useReducedMotion();
  const angle = angleOf(margin);
  const rotation = useDerivedValue(() => (still ? angle : withTiming(angle, { duration: 600 })), [angle, still]);
  const needle = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));
  return (
    <View role="img" accessibilityLabel={label} style={SIZE}>
      <Svg {...SIZE}>
        <Path d={arc(MIN, 0)} stroke={c.bad} strokeWidth={13} fill="none" />
        <Path d={arc(0, target)} stroke={c.low} strokeWidth={13} fill="none" />
        <Path d={arc(target, MAX)} stroke={c.ok} strokeWidth={13} fill="none" />
        <Path d={`M${point(0, RADIUS - 13)} L${point(0, RADIUS + 13)}`} stroke={c.text} strokeWidth={2.5} />
        <Path d={`M${point(target, RADIUS - 11)} L${point(target, RADIUS + 11)}`} stroke={c.text} strokeWidth={1.5} strokeDasharray="3 3" />
      </Svg>
      <Animated.View style={[styles.arm, needle]}>
        <View style={[styles.needle, { backgroundColor: c.text }]} />
      </Animated.View>
      <View style={[styles.hub, { backgroundColor: c.text }]} />
    </View>
  );
}

const ARM = 62;
const styles = StyleSheet.create({
  arm: { position: 'absolute', left: CENTER.x - 2, top: CENTER.y - ARM, width: 4, height: ARM * 2 },
  needle: { width: 4, height: ARM, borderRadius: 2 },
  hub: { position: 'absolute', left: CENTER.x - 8, top: CENTER.y - 8, width: 16, height: 16, borderRadius: 8 },
});
