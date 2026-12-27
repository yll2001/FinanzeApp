import { StyleSheet, View } from 'react-native';
import { Collapsible, Info, Pill, Stepper, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { Label } from '@/i18n/translate';
import { useColors } from '@/theme';
import { overheadPerHour } from '@/utils/calc';

interface CostLine {
  label: Label;
  detail?: string;
  value: number;
  /** undefined: pa etiketë; true: „shpesh harrohet“; false: „e dukshme“. */
  hidden?: boolean;
}

function Lines({ title, lines }: { title: Label; lines: CostLine[] }) {
  const { t, tr, f } = useI18n();
  const c = useColors();
  return (
    <View style={styles.group}>
      <Txt variant="label" text={title} color={c.accentInk} />
      {!lines.length && <Txt variant="note" text={tr('o.none')} />}
      {lines.map((line, i) => (
        <View key={i} style={[styles.line, { borderColor: c.line }]}>
          <View style={styles.grow}>
            <Txt variant="note" color={c.text} text={line.label} />
            {line.detail && <Txt variant="small" color={c.muted} text={line.detail} />}
            {line.hidden !== undefined && <Pill label={t(line.hidden ? 'o.forgotten' : 'o.visibleTag')} tone={line.hidden ? 'hidden' : 'neutral'} />}
          </View>
          <Txt variant="label" text={f.eur(line.value)} />
        </View>
      ))}
    </View>
  );
}

/** Çdo kosto një nga një, me shenjën nëse zakonisht harrohet. */
export function Breakdown() {
  const { t, tr, f, hours, itemName } = useI18n();
  const { order, calc, ctx, set } = useOrder();
  const c = useColors();
  const rate = f.eur(overheadPerHour(ctx));
  const some = (value: number, line: Omit<CostLine, 'value'>): CostLine[] => (value ? [{ ...line, value }] : []);

  return (
    <Surface>
      <Collapsible title={t('p2.breakdown')}>
        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: c.costVisible }]} />
          <Txt variant="note" text={t('o.visible')} style={styles.grow} />
          <Txt variant="label" text={f.eur(calc.visible)} />
        </View>
        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: c.costHidden }]} />
          <Txt variant="note" text={t('o.hidden')} style={styles.grow} />
          <Txt variant="label" text={f.eur(calc.hidden)} />
        </View>
        <Info term="hidden" />

        <Txt variant="label" text={t('p2.surcharges')} />
        <Info term="ovh" />
        <Txt variant="note" text={`${tr('o.ovhCalc', { h: hours(calc.hours), r: rate })} = ${f.eur(calc.overhead)}`} />
        <Stepper label={t('o.risk')} value={order.risk} onChange={(risk) => set({ risk })} info={<Info term="risk" />} />

        <Lines
          title={t('team.title')}
          lines={[
            ...calc.team.map((x) => ({
              label: `${x.employee.name || tr('emp.new')} (${tr(`roleS.${x.employee.role}`)})`,
              detail: tr('o.hoursX', { w: f.num(x.member.hw), t: f.num(x.member.ht), r: f.eur(x.costPerHour) }),
              value: x.total,
            })),
            ...some(calc.wagePart, { label: t('o.lnkPart'), hidden: true }),
            ...some(calc.travelWage, { label: t('o.travelPart'), hidden: true }),
            ...some(calc.staffSurcharge, { label: t('cl.surL') }),
          ]}
        />
        <Lines
          title={t('os2.mat')}
          lines={[
            { label: t('os.2'), value: calc.materialBase, hidden: false },
            ...some(calc.waste, { label: t('o.wasteL'), hidden: true }),
            ...some(calc.drinkCost, { label: t('ga.drinks'), hidden: false }),
            ...order.machines.map((m) => ({ label: itemName(m), detail: `${hours(m.h)} × ${f.eur(m.rate)}`, value: m.h * m.rate, hidden: true })),
          ]}
        />
        <Lines
          title={t('veh.title')}
          lines={[
            { label: tr('o.fuelL', { x: `${tr(`veh.${order.fuel}`)}, ${f.num(calc.fuelLiters)} l` }), value: calc.fuelCost, hidden: false },
            { label: tr('o.vehicle', { x: f.num(order.km) }), value: calc.wearCost, hidden: true },
            ...some(calc.transport, { label: t('o.transportL'), hidden: false }),
          ]}
        />
        {order.items.some((i) => i.on) && (
          <Lines title={t('os.4')} lines={order.items.filter((i) => i.on).map((i) => ({ label: itemName(i), value: i.q * i.p, hidden: i.hidden }))} />
        )}
        <Lines
          title={t('o.grpSur')}
          lines={[
            { label: tr('o.ovhL', { h: hours(calc.hours), r: rate }), value: calc.overhead, hidden: true },
            { label: tr('o.riskL', { x: f.num(order.risk) }), value: calc.risk, hidden: true },
          ]}
        />
        {([['p2.cost', calc.self], ['p2.profit', calc.profit], ['p2.offer', calc.net]] as const).map(([key, value]) => (
          <View key={key} style={styles.legend}>
            <Txt variant="strong" text={t(key)} style={styles.grow} />
            <Txt variant="strong" text={f.eur(value)} />
          </View>
        ))}
      </Collapsible>
    </Surface>
  );
}

const styles = StyleSheet.create({
  group: { gap: 2, marginTop: 6 },
  line: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 9, borderBottomWidth: StyleSheet.hairlineWidth },
  grow: { flex: 1, gap: 3 },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 14, height: 14, borderRadius: 5 },
});
