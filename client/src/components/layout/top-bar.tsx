import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useI18n } from '@/hooks/use-i18n';
import type { Label } from '@/i18n/translate';
import { IconButton, Txt } from '@/components/ui';

interface Props {
  /** „Hapi 2 nga 5“ */
  lead?: string;
  title?: Label;
  onBack?: () => void;
  /** P.sh. shiriti i hapave. */
  children?: ReactNode;
  action?: ReactNode;
}

export function TopBar({ lead, title, onBack, children, action }: Props) {
  const { t } = useI18n();
  return (
    <View style={styles.row}>
      {onBack && <IconButton icon="back" label={t('btn.back')} onPress={onBack} />}
      <View style={styles.middle}>
        <Txt variant="label" text={lead ?? title}>
          {lead && title && ' · '}
          {lead && title && <Txt variant="label" text={title} style={styles.title} />}
        </Txt>
        {children}
      </View>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  middle: { flex: 1, gap: 8 },
  title: { fontWeight: '500' },
});
