import { StyleSheet, View } from 'react-native';

/** Shirit me pjesë proporcionale: të dukshme, të fshehura, fitimi. */
export function StackedBar({ parts, label }: { parts: { value: number; color: string }[]; label: string }) {
  return (
    <View role="img" accessibilityLabel={label} style={styles.bar}>
      {parts.filter((p) => p.value > 0).map((p) => (
        <View key={p.color} style={{ flexGrow: p.value, flexBasis: 0, backgroundColor: p.color }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ bar: { flexDirection: 'row', height: 14, borderRadius: 7, overflow: 'hidden' } });
