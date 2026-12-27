import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { QuickCalculator } from '@/components/home/quick-calculator';
import { SamplePicker } from '@/components/home/sample-picker';
import { FloatingNewOrder, LanguageButton, Screen } from '@/components/layout';
import { OrderCard } from '@/components/order/order-card';
import { Avatar, Button, Columns, EmptyState, Icon, Section, Surface, TextButton, Txt, useTone } from '@/components/ui';
import { PLANS } from '@/constants/catalog';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useNewOrder } from '@/hooks/use-new-order';
import { useAppStore } from '@/store/app-store';
import type { Order, OrderStatus } from '@/types';
import { calcOrder, type OrderCalc } from '@/utils/calc';
import { sum } from '@/utils/number';
import { firstName } from '@/utils/text';

type Row = { order: Order; calc: OrderCalc };

function Greeting() {
  const { tr, f } = useI18n();
  const router = useRouter();
  const company = useAppStore((s) => s.company);
  const name = firstName(company.owner);
  return (
    <View style={styles.greeting}>
      <View style={styles.grow}>
        <Txt variant="note" text={f.longDate(new Date())} />
        <Txt variant="h1" text={`${tr('home.hello')}${name ? `, ${name}` : ''}`} accessibilityRole="header" style={styles.hello} />
      </View>
      <LanguageButton />
      <Pressable accessibilityRole="button" accessibilityLabel={tr('nav.firm')} onPress={() => router.navigate('/(tabs)/business')}>
        <Avatar apprentice size={46} name={company.owner || company.name} />
      </Pressable>
    </View>
  );
}

function StatusTotal({ rows, status }: { rows: Row[]; status: Extract<OrderStatus, 'offer' | 'work'> }) {
  const { t, tr, f } = useI18n();
  const list = rows.filter((x) => x.order.status === status);
  return (
    <Surface>
      <Txt variant="small" text={t(status === 'offer' ? 'home.offers' : 'home.inwork')} />
      <Txt variant="figure" text={f.eur0(sum(list, (x) => x.calc.net))} />
      <Txt variant="note" text={tr('home.count', { n: list.length })} />
    </Surface>
  );
}

function MarginWarning({ order, calc }: Row) {
  const { tr, f } = useI18n();
  const router = useRouter();
  const tone = useTone(calc.health === 'loss' ? 'bad' : 'low');
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id, step: '4' } })}
      style={[styles.warning, { backgroundColor: tone.background }]}>
      <Icon name="warning" size={26} color={tone.ink} />
      <View style={styles.grow}>
        <Txt variant="strong" color={tone.ink} text={tr(calc.health === 'loss' ? 'home.warnLoss' : 'home.warnLow', { m: f.pct(calc.margin) })} />
        <Txt variant="note" text={tr('home.check', { x: order.title || tr('o.newTitle') })} />
      </View>
      <Icon name="chevron" size={18} color={tone.ink} />
    </Pressable>
  );
}

export function HomeScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const newOrder = useNewOrder();
  const ctx = useCalcContext();
  const orders = useAppStore((s) => s.orders);
  const plan = useAppStore((s) => s.plan);

  const rows = orders.map((order) => ({ order, calc: calcOrder(order, ctx) }));
  const open = rows.filter((x) => x.order.status !== 'done');
  const recent = (open.length ? open : rows).slice(0, 4);
  const warnings = rows.filter((x) => !['billed', 'done'].includes(x.order.status) && x.calc.health !== 'ok' && x.calc.direct > 0);
  const showTotals = rows.some((x) => x.order.status === 'offer' || x.order.status === 'work');

  return (
    <View style={styles.grow}>
      <Screen inTabs>
        <Greeting />
        <QuickCalculator />
        {!orders.length && (
          <Section title={t('demo.title')}>
            <Txt variant="note" text={tr('demo.lead')} />
            <SamplePicker />
          </Section>
        )}
        <Button variant={orders.length ? 'primary' : 'tonal'} icon="plus" label={t('btn.newOrder')} onPress={() => newOrder()} />
        {showTotals && (
          <Columns>
            <StatusTotal rows={rows} status="offer" />
            <StatusTotal rows={rows} status="work" />
          </Columns>
        )}
        {warnings.map((x) => <MarginWarning key={x.order.id} {...x} />)}
        <Section title={t('home.recent')} action={orders.length > 0 && <TextButton label={t('btn.all')} onPress={() => router.navigate('/(tabs)/orders')} />}>
          {recent.map((x) => <OrderCard key={x.order.id} {...x} />)}
          {!orders.length && <EmptyState text={tr('home.empty')} />}
        </Section>
        <View style={styles.plan}>
          <Txt variant="note" text={t('home.plan')}>{`: ${PLANS.find((p) => p.id === plan)?.name ?? PLANS[0].name}`}</Txt>
          <TextButton label={t('home.changePlan')} onPress={() => router.push('/plans')} />
        </View>
      </Screen>
      <FloatingNewOrder />
    </View>
  );
}

const styles = StyleSheet.create({
  greeting: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  grow: { flex: 1 },
  hello: { fontSize: 26, lineHeight: 31 },
  warning: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 22, padding: 15 },
  plan: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 8 },
});
