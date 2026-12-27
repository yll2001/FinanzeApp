import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { useI18n } from '@/hooks/use-i18n';
import { languageInfo } from '@/i18n/languages';
import { byKit } from '@/theme';
import { Icon, Surface, Txt } from '@/components/ui';

export function LanguageButton() {
  const router = useRouter();
  const { lang, tr } = useI18n();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${tr('lang.title')}: ${languageInfo(lang).native}`} onPress={() => router.push('/language')}>
      <Surface kind="control" interactive style={styles.box}>
        <Icon name="globe" size={20} strokeWidth={2} />
        <Txt variant="label" text={lang} />
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { height: byKit({ ios: 46, android: 48 }), borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 13 },
});
