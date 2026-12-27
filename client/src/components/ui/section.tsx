import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { Txt } from './text';

interface Props {
  title: Label;
  action?: ReactNode;
  children: ReactNode;
}

/** Seksion me titull; veprimi opsional del djathtas titullit. */
export function Section({ title, action, children }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.head}>
        <Txt variant="h3" text={title} style={styles.title} accessibilityRole="header" />
        {action}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10, marginTop: 12 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1 },
});
