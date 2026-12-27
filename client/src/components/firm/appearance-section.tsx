import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Section, Segmented, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { usePrefsStore } from '@/store/prefs-store';
import { ACCENTS, isIos, SWATCH, useColors, type AccentChoice, type ThemeMode } from '@/theme';

const QUARTERS = ['M12 12V0a12 12 0 0 1 12 12z', 'M12 12h12a12 12 0 0 1-12 12z', 'M12 12v12A12 12 0 0 1 0 12z', 'M12 12H0A12 12 0 0 1 12 0z'];

function Swatch({ choice }: { choice: AccentChoice }) {
  if (choice !== 'auto') return <View style={[styles.dot, { backgroundColor: SWATCH[choice] }]} />;
  return (
    <Svg width={30} height={30} viewBox="0 0 24 24">
      {QUARTERS.map((d, i) => <Path key={d} d={d} fill={SWATCH[ACCENTS[i]]} />)}
    </Svg>
  );
}

/** E çelët / e errët dhe ngjyra kryesore. */
export function AppearanceSection() {
  const { t } = useI18n();
  const c = useColors();
  const { mode, accent, setMode, setAccent } = usePrefsStore();
  return (
    <>
      <Section title={t('th.mode')}>
        <Segmented<ThemeMode> value={mode} options={[{ value: 'light', label: t('th.light') }, { value: 'dark', label: t('th.dark') }]} onChange={setMode} />
      </Section>
      <Section title={t('th.title')}>
        <View role="radiogroup" style={styles.row}>
          {(['auto', ...ACCENTS] as const).map((choice) => (
            <Pressable key={choice} role="radio" aria-checked={accent === choice} onPress={() => setAccent(choice)}>
              <Surface kind="control" interactive style={[styles.item, { borderWidth: 2, borderColor: accent === choice ? c.text : 'transparent', borderRadius: isIos ? 24 : 20 }]}>
                <Swatch choice={choice} />
                <Txt variant="label" text={t(`th.${choice}`)} />
              </Surface>
            </Pressable>
          ))}
        </View>
      </Section>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 46, paddingStart: 6, paddingEnd: 14 },
  dot: { width: 30, height: 30, borderRadius: 15 },
});
