import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useInsets } from '@/hooks/use-insets';
import { byKit, isIos, space, useColors } from '@/theme';
import { EdgeFade } from './edge-fade';
import { ScreenBackground } from './screen-background';

const FOOTER_SPACE = 96;
const TAB_BAR_SPACE = byKit({ ios: 96, android: 150 });

interface Props {
  children: ReactNode;
  /** Mbetet lart gjatë rrëshqitjes. */
  header?: ReactNode;
  /** Butonat kryesorë poshtë. */
  footer?: ReactNode;
  /** Ekran brenda skedave: sistemi vendos vetë hapësirën e shiritit poshtë. */
  inTabs?: boolean;
  /** Kur ndryshon, faqja kthehet në fillim. */
  scrollKey?: string | number;
  /** Kokën dhe sfondin i mban tashmë layout-i (p.sh. regjistrimi). */
  belowLayoutHeader?: boolean;
}

/** Korniza e çdo ekrani: sfondi, hapësirat e sigurta, koka, përmbajtja që rrëshqet dhe fundi. */
export function Screen({ children, header, footer, inTabs, scrollKey, belowLayoutHeader }: Props) {
  const insets = useInsets();
  const c = useColors();
  const nativeIosTabs = inTabs && Platform.OS === 'ios';
  const nativeAndroidTabs = inTabs && Platform.OS === 'android';
  const top = header || nativeIosTabs || belowLayoutHeader ? 0 : insets.top;
  const bottom = nativeIosTabs ? 0 : footer ? FOOTER_SPACE + insets.bottom : inTabs ? (nativeAndroidTabs ? 88 : TAB_BAR_SPACE + insets.bottom) : insets.bottom;

  return (
    <View style={styles.fill}>
      {!belowLayoutHeader && <ScreenBackground />}
      {header && <View style={[styles.header, { paddingTop: insets.top + 8 }]}>{header}</View>}
      <ScrollView
        key={scrollKey}
        style={styles.fill}
        contentInsetAdjustmentBehavior={nativeIosTabs ? 'automatic' : 'never'}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingTop: top + (header ? 14 : 24), paddingBottom: bottom + 28 }]}>
        {children}
      </ScrollView>
      {footer && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }, !isIos && { backgroundColor: c.surface }]}>
          {isIos && <EdgeFade />}
          {footer}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { paddingHorizontal: space.xl, paddingBottom: 10, gap: 12, zIndex: 1 },
  content: { paddingHorizontal: space.xl, gap: 14 },
  footer: { position: 'absolute', start: 0, end: 0, bottom: 0, paddingHorizontal: 16, paddingTop: 12, gap: 4 },
});
