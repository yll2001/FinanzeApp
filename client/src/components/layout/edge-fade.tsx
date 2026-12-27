import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSvgId } from '@/hooks/use-svg-id';
import { useColors } from '@/theme';

/** Përmbajtja zbehet pas butonave prej xhami, që teksti i tyre të lexohet. */
export function EdgeFade() {
  const c = useColors();
  const id = useSvgId('fade');
  return (
    <View style={styles.fade}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c.bg} stopOpacity={0} />
            <Stop offset="0.4" stopColor={c.bg} stopOpacity={0.94} />
            <Stop offset="1" stopColor={c.bg} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({ fade: { ...StyleSheet.absoluteFill, top: -28, pointerEvents: 'none' } });
