import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui';
import type { ButtonProps } from '@/components/ui/button.types';

/** Veprimi kryesor poshtë, me një veprim dytësor majtas kur duhet. */
export function FooterActions({ primary, secondary }: { primary: Omit<ButtonProps, 'variant'>; secondary?: Omit<ButtonProps, 'variant'> }) {
  return (
    <View style={styles.row}>
      {secondary && <Button {...secondary} variant="outline" style={styles.secondary} />}
      <Button {...primary} variant="primary" style={styles.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  secondary: { flex: 1 },
  primary: { flex: 1.75 },
});
