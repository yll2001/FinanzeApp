import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Icon, Txt, useTone, type Tone } from '@/components/ui';
import type { IconName } from '@/constants/icons';
import type { Label } from '@/i18n/translate';
import { useColors } from '@/theme';

export interface RowProps {
  title: Label;
  note?: string;
  icon?: IconName;
  /** Emri i një personi në vend të ikonës. */
  person?: string;
  value?: string;
  /** Fjala nën vlerë, p.sh. „Fitim i mirë“. */
  status?: { text: string; tone: Tone };
  /** Kontroll djathtas në vend të vlerës: <Amount /> ose çelës. */
  control?: ReactNode;
  /** Rreshti shton diçka të re. */
  add?: boolean;
  onPress?: () => void;
}

/** Rreshti i vetëm i aplikacionit: majtas çfarë është, djathtas sa është. */
export function Row({ title, note, icon, person, value, status, control, add, onPress }: RowProps) {
  const c = useColors();
  const tone = useTone(status?.tone ?? 'neutral');
  const mark = add ? 'plus' : icon;
  const label = (
    <>
      {person !== undefined && <Avatar name={person} size={42} />}
      {mark && (
        <View style={[styles.icon, { backgroundColor: c.accentSoft }]}>
          <Icon name={mark} size={21} color={c.accentInk} />
        </View>
      )}
      <View style={styles.text}>
        <Txt variant="strong" text={title} color={add ? c.accentInk : undefined} />
        {note && <Txt variant="note" text={note} color={c.muted} />}
      </View>
    </>
  );
  const end = (value || status) && (
    <View style={styles.end}>
      {value && <Txt variant="strong" text={value} />}
      {status && <Txt variant="small" text={status.text} color={status.tone === 'neutral' ? c.muted : tone.ink} style={styles.status} />}
    </View>
  );
  if (!onPress) {
    return (
      <View style={styles.row}>
        {label}
        {end}
        {control}
      </View>
    );
  }
  return (
    <View style={control ? styles.row : undefined}>
      <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [control ? styles.press : styles.row, pressed && styles.pressed]}>
        {label}
        {end}
        {!add && !control && <Icon name="chevron" size={17} color={c.muted} />}
      </Pressable>
      {control}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 11 },
  press: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  pressed: { opacity: 0.6 },
  icon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 1 },
  end: { alignItems: 'flex-end', maxWidth: '46%' },
  status: { fontWeight: '600' },
});
