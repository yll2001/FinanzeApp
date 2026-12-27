import { Platform, StyleSheet, View } from 'react-native';
import { Fab } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useInsets } from '@/hooks/use-insets';
import { useNewOrder } from '@/hooks/use-new-order';
import { isIos } from '@/theme';

/** Vetëm Android: butoni notues „Punë e re“. Në iOS „+“ është te shiriti poshtë. */
export function FloatingNewOrder({ extended }: { extended?: boolean }) {
  const { tr } = useI18n();
  const insets = useInsets();
  const newOrder = useNewOrder();
  if (isIos) return null;
  const bottom = Platform.OS === 'android' ? 16 : 92 + insets.bottom;
  return (
    <View style={[styles.box, { bottom }]}>
      <Fab label={tr('nav.new')} extended={extended} onPress={() => newOrder()} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { position: 'absolute', end: 16 } });
