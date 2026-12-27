import { describe, expect, it } from 'vitest';
import { sampleData, type SampleBranch } from '@/data/sample';
import { translate } from '@/i18n/translate';
import type { AppData } from '@/types';
import { calcInvoice, calcOrder, calcQuick } from '@/utils/calc';

const load = (branch: SampleBranch) => sampleData(branch, (key) => translate('de', branch, key));
const context = ({ company, settings, fixed, employees }: AppData) => ({ company, settings, fixed, employees });

// Vlerat vijnë nga demoja HTML, që shërben si referencë.
describe('Zanati: tri punët e modelit', () => {
  const data = load('hw');
  const ctx = context(data);

  it('llogarit çmimin, fitimin dhe marzhin e punës së parë', () => {
    const calc = calcOrder(data.orders[0], ctx);
    expect(calc.net).toBeCloseTo(2937.71, 2);
    expect(calc.self).toBeCloseTo(2622.96, 2);
    expect(calc.profit).toBeCloseTo(314.75, 2);
    expect(calc.margin).toBeCloseTo(0.107, 3);
  });

  it('jep të njëjtin total në faturë', () => {
    const invoice = calcInvoice(data.orders[0], calcOrder(data.orders[0], ctx), ctx);
    expect(invoice.gross).toBeCloseTo(3495.87, 2);
    expect(invoice.lines.reduce((s, l) => s + l.amount, 0)).toBeCloseTo(invoice.net, 2);
  });

  it('dallon marzhin e mirë nga ai i dobët', () => {
    const [, second, third] = data.orders.map((o) => calcOrder(o, ctx));
    expect(second.margin).toBeCloseTo(0.13, 2);
    expect(third.margin).toBeCloseTo(0.029, 3);
    expect(third.health).toBe('low');
  });

  it('llogaritësi i shpejtë përdor kostot e biznesit', () => {
    const quick = calcQuick(data.quick, ctx);
    expect(quick.self).toBeCloseTo(1225.44, 2);
    expect(quick.recommended).toBeCloseTo(1372.5, 1);
  });
});

describe.each(['hw', 'gastro', 'clean'] as const)('Biznesi model „%s“', (branch) => {
  it('fatura mblidhet saktë për çdo punë', () => {
    const data = load(branch);
    const ctx = context(data);
    for (const order of data.orders) {
      const calc = calcOrder(order, ctx);
      const invoice = calcInvoice(order, calc, ctx);
      expect(invoice.net).toBeCloseTo(calc.net, 2);
      expect(invoice.gross).toBeCloseTo(calc.gross, 2);
    }
  });
});
