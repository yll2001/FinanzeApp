import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Surface, Txt } from '@/components/ui';
import type { Label } from '@/i18n/translate';
import { useColors } from '@/theme';

/** Rreshta që i përkasin njëri-tjetrit, me një titull. Çdo faqe është një varg grupesh. */
export function Group({ title, children }: { title?: Label; children: ReactNode }) {
  const c = useColors();
  return (
    <View style={styles.wrap}>
      {title && <Txt variant="h3" text={title} accessibilityRole="header" style={styles.title} />}
      <Surface style={styles.card}>
        {Children.toArray(children).map((child, i) => (
          <Fragment key={i}>
            {i > 0 && <View style={[styles.line, { backgroundColor: c.line }]} />}
            {child}
          </Fragment>
        ))}
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10, marginTop: 8 },
  title: { paddingHorizontal: 4 },
  card: { paddingVertical: 4, paddingHorizontal: 0 },
  line: { height: StyleSheet.hairlineWidth, marginStart: 16 },
});
