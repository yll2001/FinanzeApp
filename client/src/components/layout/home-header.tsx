import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { firstName } from '@/utils/text';
import { LanguageButton } from './language-button';

/** Koka e Kreut: data e sotme dhe përshëndetja, djathtas gjuha dhe rrethi i profilit. */
export function HomeHeader() {
  const { tr, f } = useI18n();
  const router = useRouter();
  const company = useAppStore((s) => s.company);
  const name = firstName(company.owner);
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Txt variant="note" text={f.longDate(new Date())} />
        <Txt variant="h1" text={`${tr('home.hello')}${name ? `, ${name}` : ''}`} accessibilityRole="header" style={styles.hello} />
      </View>
      <LanguageButton />
      <Pressable accessibilityRole="button" accessibilityLabel={tr('nav.firm')} onPress={() => router.navigate('/(tabs)/business')}>
        <Avatar apprentice size={46} name={company.owner || company.name} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  text: { flex: 1 },
  hello: { fontSize: 26, lineHeight: 31 },
});
