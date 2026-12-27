import { useRouter } from 'expo-router';
import { Group, PageTitle, Row, Verdict } from '@/components/blocks';
import { FooterActions, Screen, TopBar } from '@/components/layout';
import { TextButton } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useVerdict } from '@/hooks/use-verdict';
import { useAppStore } from '@/store/app-store';

type Part = 'client' | 'branch' | 'team' | 'material' | 'travel' | 'extras' | 'price' | 'money' | 'offer' | 'invoice';

/** Puna në një faqe: çmimi, pjesët e saj dhe vetëm një hap tjetër. */
export function OrderScreen() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const verdict = useVerdict();
  const { order, calc } = useOrder();
  const { prepareInvoice, removeOrder } = useAppStore();
  const go = (part: Part) => {
    if (part === 'invoice') prepareInvoice(order.id);
    router.push({ pathname: `/order/[id]/${part}`, params: { id: order.id } });
  };

  const empty = tr('v2.empty');
  const people = order.team.filter((m) => m.hw > 0).length;
  const items = order.materials.length + order.machines.length;
  const extras = order.items.filter((i) => i.on).length;
  const ready = calc.direct > 0;
  const invoiced = order.status === 'billed' || order.status === 'done';
  const next: [Part, Parameters<typeof t>[0]] = !order.customer.name
    ? ['client', 'v2.addClient']
    : !people
      ? ['team', 'v2.addTeam']
      : invoiced
        ? ['invoice', 'v2.openInvoice']
        : order.status === 'draft'
          ? ['offer', 'v2.sendOffer']
          : ['invoice', 'v2.makeInvoice'];

  return (
    <Screen
      header={<TopBar onBack={() => router.back()} title={t(`status.${order.status}`)} />}
      footer={<FooterActions primary={{ label: t(next[1]), iconEnd: 'next', onPress: () => go(next[0]) }} />}>
      <PageTitle title={order.title || t('v2.new')} />
      <Verdict
        label={t('v2.priceNet')}
        value={f.eur(calc.net)}
        sentence={ready ? verdict.sentence(calc) : tr('v2.start')}
        health={ready ? calc.health : undefined}
        bar={ready ? { cost: calc.self, profit: calc.profit, label: tr('v2.money') } : undefined}
      />
      <Group title={t('v2.parts')}>
        <Row icon="firm" title={t('v2.client')} note={order.customer.name || empty} onPress={() => go('client')} />
        <Row icon={`branch-${order.branch}`} title={t('br.title')} note={tr(`br.${order.branch}`)} onPress={() => go('branch')} />
        <Row icon="team" title={t('v2.team')} note={people ? tr(people === 1 ? 'v2.teamOne' : 'v2.teamNote', { n: people, h: hours(calc.hours) }) : empty} value={people ? f.eur0(calc.labor) : undefined} onPress={() => go('team')} />
        <Row icon="trade-tischler" title={t('v2.material')} note={items ? tr('v2.items', { n: items }) : empty} value={items ? f.eur0(calc.materialBase + calc.waste + calc.machines) : undefined} onPress={() => go('material')} />
        <Row icon="next" title={t('v2.travel')} note={order.km ? `${f.num(order.km)} km` : empty} value={order.km ? f.eur0(calc.vehicle + calc.transport) : undefined} onPress={() => go('travel')} />
        <Row icon="branch-free" title={t('v2.extras')} note={extras ? tr('v2.items', { n: extras }) : empty} value={extras ? f.eur0(calc.items) : undefined} onPress={() => go('extras')} />
      </Group>
      {ready && (
        <Group title={t('v2.price')}>
          <Row title={t('v2.price')} value={f.eur0(calc.net)} status={verdict.status(calc.health)} onPress={() => go('price')} />
          <Row title={t('v2.money')} onPress={() => go('money')} />
          <Row title={t('v2.offer')} onPress={() => go('offer')} />
          <Row title={t(invoiced ? 'v2.openInvoice' : 'v2.makeInvoice')} onPress={() => go('invoice')} />
        </Group>
      )}
      <TextButton danger center label={t('o.del')} onPress={() => removeOrder(order.id)} />
    </Screen>
  );
}
