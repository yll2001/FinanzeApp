import { Pressable, StyleSheet, View } from 'react-native';
import { isIos, useColors } from '@/theme';
import type { SegmentedProps } from './segmented.types';
import { Txt } from './text';

/** Zgjedhje mes 2–5 mundësive. iOS dhe web; në Android: segmented.android.tsx me Compose. */
export function Segmented<T extends string | number>({ label, value, options, onChange }: SegmentedProps<T>) {
  const c = useColors();
  return (
    <View style={styles.wrap}>
      {label && <Txt variant="label" text={label} />}
      <View role="radiogroup" style={[styles.track, isIos ? { backgroundColor: c.surface3, padding: 4 } : styles.gap]}>
        {options.map((o, i) => {
          const on = o.value === value;
          return (
            <Pressable
              key={o.value}
              role="radio"
              aria-checked={on}
              onPress={() => onChange(o.value)}
              style={[
                styles.item,
                isIos
                  ? on && { backgroundColor: c.raised, boxShadow: '0 2px 8px rgba(20,20,45,0.16)' }
                  : [
                      styles.connected,
                      { backgroundColor: on ? c.accent : c.secondary },
                      (i === 0 || on) && styles.roundStart,
                      (i === options.length - 1 || on) && styles.roundEnd,
                    ],
              ]}>
              <Txt variant={options.length > 3 ? 'tiny' : 'small'} style={styles.text} text={o.label} align="center" stacked color={!isIos && on ? c.onAccent : undefined} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7 },
  track: { flexDirection: 'row', borderRadius: 28 },
  gap: { gap: 3 },
  item: { flex: 1, minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, paddingVertical: 6 },
  connected: { borderRadius: 8 },
  roundStart: { borderTopStartRadius: 24, borderBottomStartRadius: 24 },
  roundEnd: { borderTopEndRadius: 24, borderBottomEndRadius: 24 },
  text: { fontWeight: '700' },
});
