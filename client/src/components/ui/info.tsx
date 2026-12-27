import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import type { GlossaryKey } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useColors } from '@/theme';
import type { TKey } from '@/i18n/languages';
import { Icon } from './icon';
import { TextButton } from './text-button';
import { Txt } from './text';

type Props = { tip: TKey; term?: never } | { term: GlossaryKey; tip?: never };

/** Shpjegimi i një fushe: gjithmonë i hapur, kurrë pas një pikëpyetjeje. */
export function Info({ tip, term }: Props) {
  const { tr } = useI18n();
  const c = useColors();
  const router = useRouter();
  return (
    <View style={styles.row} role="note">
      <View style={styles.icon}>
        <Icon name="info" size={18} color={c.accentInk} />
      </View>
      <View style={styles.body}>
        <Txt variant="note" color={c.muted} text={tr(term ? `g.${term}.d` : tip!)} />
        {term && (
          <TextButton label={`${tr('c.toGlossary')} →`} onPress={() => router.push({ pathname: '/glossary', params: { term } })} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 9, paddingHorizontal: 4 },
  icon: { marginTop: 1 },
  body: { flex: 1 },
});
