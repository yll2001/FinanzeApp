import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Sheet } from '@/components/layout';
import { Field, Icon, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { LANGUAGES } from '@/i18n/languages';
import { usePrefsStore } from '@/store/prefs-store';
import { useColors } from '@/theme';

export function LanguageSheet() {
  const { lang, tr } = useI18n();
  const c = useColors();
  const router = useRouter();
  const setLang = usePrefsStore((s) => s.setLang);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = LANGUAGES.filter((l) => `${l.code} ${l.german} ${l.native}`.toLowerCase().includes(q));
  return (
    <Sheet title={tr('lang.title')}>
      <Field value={query} onChange={setQuery} placeholder={tr('lang.search')} accessibilityLabel={tr('lang.search')} autoCorrect={false} />
      <View role="radiogroup" style={styles.list}>
        {list.map((l) => {
          const on = l.code === lang;
          return (
            <Pressable
              key={l.code}
              role="radio"
              aria-checked={on}
              onPress={() => {
                setLang(l.code);
                router.back();
              }}>
              <Surface kind="inner" tint={on ? c.accentSoft : undefined} style={styles.row}>
                <Txt variant="label" text={l.code} color={c.muted} style={styles.code} />
                <Txt variant="strong" text={{ text: l.native, de: l.code === 'de' ? undefined : l.german }} style={styles.grow} />
                {on && <Icon name="check" size={18} color={c.accentInk} strokeWidth={3} />}
              </Surface>
            </Pressable>
          );
        })}
      </View>
      {!list.length && <Txt variant="note" text={tr('lang.none')} />}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  list: { gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingHorizontal: 14 },
  code: { width: 24 },
  grow: { flex: 1 },
});
