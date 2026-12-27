import { Pressable, StyleSheet, View } from 'react-native';
import type { IconName } from '@/constants/icons';
import type { Label } from '@/i18n/translate';
import { isIos, useColors } from '@/theme';
import { Icon } from './icon';
import { Surface } from './surface';
import { Txt } from './text';

interface Props<T extends string> {
  label?: Label;
  value: T | '';
  options: { value: T; label: Label; icon: IconName }[];
  onChange: (value: T) => void;
}

/** Pllaka me ikonë në dy kolona: dega, zanati. */
export function Tiles<T extends string>({ label, value, options, onChange }: Props<T>) {
  const c = useColors();
  return (
    <View style={styles.wrap}>
      {label && <Txt variant="label" text={label} />}
      <View role="radiogroup" style={styles.grid}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <Pressable key={o.value} role="radio" aria-checked={on} onPress={() => onChange(o.value)} style={styles.cell}>
              <Surface kind="row" interactive tint={on ? c.accentSoft : isIos ? undefined : c.surface2} style={[styles.tile, isIos && { borderWidth: 2, borderColor: on ? c.accent : 'transparent' }]}>
                <Icon name={o.icon} size={26} color={on ? c.accentInk : undefined} />
                <View style={styles.text}>
                  <Txt variant="label" text={o.label} stacked />
                </View>
                {on && (
                  <View style={[styles.check, { backgroundColor: c.accent }]}>
                    <Icon name="check" size={12} color={c.onAccent} strokeWidth={3.4} />
                  </View>
                )}
              </Surface>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { flexBasis: '47%', flexGrow: 1 },
  tile: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 11, flexGrow: 1 },
  text: { flex: 1 },
  check: { position: 'absolute', top: 6, end: 6, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
