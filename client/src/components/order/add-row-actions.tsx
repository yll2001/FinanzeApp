import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { TextButton } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { TKey } from '@/i18n/languages';

interface Props {
  label: TKey;
  onAdd: () => void;
  /** Lista ku shkojnë zërat nga shënimet. */
  importTo?: 'materials' | 'items';
}

/** „Shto …“ dhe „Fut nga shënimet“ poshtë një liste. */
export function AddRowActions({ label, onAdd, importTo }: Props) {
  const { t } = useI18n();
  const router = useRouter();
  const { order } = useOrder();
  return (
    <View style={styles.row}>
      <TextButton icon="plus" label={t(label)} onPress={onAdd} />
      {importTo && <TextButton icon="import" label={t('imp.btn')} onPress={() => router.push({ pathname: '/order/[id]/import', params: { id: order.id, list: importTo } })} />}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18 } });
