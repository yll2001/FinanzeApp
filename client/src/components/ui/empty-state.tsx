import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { Surface } from './surface';
import { Txt } from './text';

export function EmptyState({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <Surface style={styles.box}>
      <Txt text={text} align="center" />
      {children}
    </Surface>
  );
}

const styles = StyleSheet.create({ box: { gap: 14, paddingVertical: 24 } });
