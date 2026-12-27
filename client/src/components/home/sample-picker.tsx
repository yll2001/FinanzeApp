import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, Columns, Icon, Surface, Txt } from '@/components/ui';
import type { SampleBranch } from '@/data/sample';
import { useI18n } from '@/hooks/use-i18n';
import { useLoadSample } from '@/hooks/use-load-sample';
import { useAppStore } from '@/store/app-store';
import { useColors } from '@/theme';

const SAMPLES: SampleBranch[] = ['hw', 'gastro', 'clean'];

/** Tre biznese model me të dhëna shembull; pyet vetëm nëse do të zëvendësohen të dhëna ekzistuese. */
export function SamplePicker() {
  const { t, tr } = useI18n();
  const c = useColors();
  const load = useLoadSample();
  const hasData = useAppStore((s) => s.orders.length > 0 || s.employees.length > 0);
  const [asking, setAsking] = useState<SampleBranch | null>(null);
  const choose = (branch: SampleBranch) => (hasData ? setAsking(branch) : load(branch));
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {SAMPLES.map((branch) => (
          <Pressable key={branch} accessibilityRole="button" onPress={() => choose(branch)} style={styles.cell}>
            <Surface kind="row" interactive style={styles.tile}>
              <Icon name={`branch-${branch}`} size={26} color={c.accentInk} />
              <Txt variant="small" text={t(`br.${branch}`)} stacked align="center" style={styles.name} />
            </Surface>
          </Pressable>
        ))}
      </View>
      {asking && (
        <Surface style={styles.ask}>
          <Txt variant="strong" text={tr('c.sampleWarn')} />
          <Columns>
            <Button size="sm" label={t('btn.cancel')} variant="outline" onPress={() => setAsking(null)} />
            <Button size="sm" label={tr('btn.sampleConfirm')} variant="primary" onPress={() => load(asking)} />
          </Columns>
        </Surface>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  row: { flexDirection: 'row', gap: 8 },
  cell: { flex: 1 },
  tile: { flexGrow: 1, alignItems: 'center', gap: 8, paddingHorizontal: 6 },
  name: { fontWeight: '700' },
  ask: { gap: 12 },
});
