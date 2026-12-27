import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { TaxFields } from '@/components/firm/tax-fields';
import { FooterActions, Screen } from '@/components/layout';
import { Icon, TextButton, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useColors } from '@/theme';

export function TaxStepScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const c = useColors();
  const next = () => router.push('/intro');
  return (
    <Screen
      belowLayoutHeader
      footer={
        <>
          <FooterActions primary={{ label: t('btn.toIntro'), iconEnd: 'next', onPress: next }} />
          <TextButton center label={t('btn.later')} onPress={next} />
        </>
      }>
      <Txt variant="h1" text={t('ob.s3')} accessibilityRole="header" />
      <Txt variant="lead" text={tr('ob.l3')} />
      <TaxFields />
      <View style={styles.privacy}>
        <Icon name="lock" size={20} color={c.accentInk} />
        <Txt variant="note" text={tr('c.privacy')} style={styles.text} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  privacy: { flexDirection: 'row', gap: 10, marginBottom: 40 },
  text: { flex: 1 },
});
