import { Children, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

/** Fusha krah për krah. `weights` cakton gjerësinë, p.sh. [1, 2] për kodin postar dhe qytetin. */
export function Columns({ children, weights }: { children: ReactNode; weights?: number[] }) {
  return (
    <View style={styles.row}>
      {Children.toArray(children).map((child, i) => (
        <View key={i} style={{ flexGrow: weights?.[i] ?? 1, flexBasis: 0, minWidth: 0 }}>
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 10 } });
