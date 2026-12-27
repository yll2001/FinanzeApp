import { Button, EmptyState } from '@/components/ui';
import { hasTemplate, templateRows } from '@/data/templates';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';

/** Lista bosh: ofron zërat tipikë të zanatit. */
export function TemplateHint({ part }: { part: 'materials' | 'items' }) {
  const { tr } = useI18n();
  const { order, set } = useOrder();
  const { branch, trade } = order;
  const load = () => {
    const rows = templateRows(branch, trade);
    set(part === 'items' ? { items: rows.items } : { materials: rows.materials, machines: rows.machines });
  };
  return (
    <EmptyState text={tr('tpl2.empty')}>
      {hasTemplate(branch, trade) && (
        <Button size="sm" label={tr('tpl2.load', { x: tr(branch === 'hw' && trade ? `trade.${trade}` : `br.${branch}`) })} onPress={load} />
      )}
    </EmptyState>
  );
}
