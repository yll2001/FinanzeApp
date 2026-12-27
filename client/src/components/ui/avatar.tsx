import { StyleSheet, View } from 'react-native';
import { isIos, useColors } from '@/theme';
import { initials } from '@/utils/text';
import { Txt } from './text';

export function Avatar({ name, apprentice, size = 44 }: { name: string; apprentice?: boolean; size?: number }) {
  const c = useColors();
  const background = apprentice ? (isIos ? c.accentSoft : c.tertiary) : c.surface3;
  return (
    <View style={[styles.box, { width: size, height: size, borderRadius: size / 2, backgroundColor: background }]}>
      <Txt variant="label" text={initials(name)} color={apprentice && !isIos ? c.onTertiary : undefined} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { alignItems: 'center', justifyContent: 'center' } });
