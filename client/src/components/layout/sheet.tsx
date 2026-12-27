import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { useI18n } from '@/hooks/use-i18n';
import { useInsets } from '@/hooks/use-insets';
import type { Label } from '@/i18n/translate';
import { isIos, useTheme } from '@/theme';
import { IconButton, Txt } from '@/components/ui';

interface Props {
  title: Label;
  lead?: string;
  children: ReactNode;
}

/**
 * Përmbajtja e një flete që ngjitet nga poshtë. Vetë fleta është rrugë e Expo Router-it
 * (presentation: 'formSheet'), prandaj në iOS 26 merr Liquid Glass nga sistemi.
 */
export function Sheet({ title, lead, children }: Props) {
  const router = useRouter();
  const { t } = useI18n();
  const { colors: c, mode } = useTheme();
  const insets = useInsets();
  const body = (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.head}>
        <View style={styles.title}>
          <Txt variant="h2" text={title} accessibilityRole="header" />
          {lead && <Txt variant="note" color={c.muted} text={lead} />}
        </View>
        <IconButton icon="close" label={t('btn.close')} size={40} onPress={() => router.back()} />
      </View>
      {children}
    </ScrollView>
  );
  if (Platform.OS !== 'web') return body;

  const panel = {
    backgroundColor: isIos ? (mode === 'dark' ? 'rgba(30,33,46,0.86)' : 'rgba(250,251,255,0.86)') : c.surface,
    backdropFilter: isIos ? 'blur(26px) saturate(1.8)' : undefined,
  } as ViewStyle;
  return (
    <View style={styles.overlay}>
      <Pressable aria-hidden tabIndex={-1} style={[StyleSheet.absoluteFill, { backgroundColor: c.scrim }]} onPress={() => router.back()} />
      <View role="dialog" aria-modal style={[styles.panel, isIos && styles.inset, panel]}>
        <View style={[styles.grabber, { backgroundColor: c.line }]} />
        {body}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 14 },
  head: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  title: { flex: 1, gap: 6 },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  panel: { maxHeight: '88%', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 10 },
  inset: { margin: 8, borderRadius: 36 },
  grabber: { width: 38, height: 5, borderRadius: 3, alignSelf: 'center' },
});
