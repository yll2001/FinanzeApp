import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Field, IconButton, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';

interface Props {
  name: string;
  onName: (name: string) => void;
  onRemove: () => void;
  leading?: ReactNode;
  footer?: ReactNode;
  amount: string;
  dimmed?: boolean;
  children: ReactNode;
}

/** Korniza e përbashkët për një zë: material, pajisje ose kosto. */
export function LineRow({ name, onName, onRemove, leading, footer, amount, dimmed, children }: Props) {
  const { t, tr } = useI18n();
  return (
    <Surface kind="row" style={[styles.row, dimmed && styles.dimmed]}>
      <View style={styles.head}>
        {leading}
        <View style={styles.grow}>
          <Field value={name} onChange={onName} placeholder={tr('o.itemName')} accessibilityLabel={tr('o.itemName')} />
        </View>
        <IconButton quiet icon="close" size={40} label={t('btn.remove')} onPress={onRemove} />
      </View>
      {children}
      <View style={styles.foot}>
        <View style={styles.grow}>{footer}</View>
        <Txt variant="amount" text={amount} />
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  row: { gap: 10 },
  dimmed: { opacity: 0.55 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  foot: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 28 },
  grow: { flex: 1 },
});
