import { StyleSheet, View } from 'react-native';
import { Button, Icon, Txt, useTone } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useToastStore } from '@/store/toast-store';
import { checkCosts, type CheckId, type CostCheck } from '@/utils/calc';

function CheckCard({ check, onApply }: { check: CostCheck; onApply: (margin: number) => void }) {
  const { tr, f, message } = useI18n();
  const { ink, background } = useTone(check.level === 'loss' ? 'bad' : 'low');
  return (
    <View role="note" style={[styles.card, { backgroundColor: background }]}>
      <Icon name="warning" size={22} color={ink} />
      <View style={styles.body}>
        <Txt variant="strong" color={ink} text={`${tr('w.hint')}: ${message(check.title)}`} />
        {check.lines.map((line, i) => (
          <Txt key={i} variant="note" text={message(line)} />
        ))}
        <Txt variant="small" text={message(check.reference)} style={styles.reference} />
        {check.applyMargin !== undefined && (
          <Button size="sm" variant="outline" label={tr('w.apply', { r: f.pct(check.applyMargin / 100) })} onPress={() => onApply(check.applyMargin!)} />
        )}
      </View>
    </View>
  );
}

/** Shënimet e vlerave orientuese. Me `only` shfaqen vetëm ato që i përkasin një hapi. */
export function CostChecks({ only }: { only?: CheckId[] }) {
  const { tr } = useI18n();
  const { order, calc, ctx, set } = useOrder();
  const toast = useToastStore((s) => s.show);
  const ok = useTone('ok');
  if (!ctx.settings.guides.on) return null;
  const checks = checkCosts(order, calc, ctx).filter((x) => !only || only.includes(x.id));
  const apply = (margin: number) => {
    set({ priceMode: 'margin', margin });
    toast(tr('w.applied'));
  };
  if (!checks.length) {
    if (only) return null;
    return (
      <View style={styles.fine}>
        <Icon name="check" size={18} color={ok.ink} strokeWidth={3} />
        <Txt variant="label" color={ok.ink} text={tr('w.ok')} style={styles.body} />
      </View>
    );
  }
  return checks.map((check) => <CheckCard key={check.id} check={check} onApply={apply} />);
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 11, borderRadius: 22, padding: 15 },
  body: { flex: 1, gap: 5 },
  reference: { fontWeight: '600' },
  fine: { flexDirection: 'row', gap: 9, paddingHorizontal: 4 },
});
