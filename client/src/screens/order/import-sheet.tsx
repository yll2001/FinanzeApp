import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Sheet } from '@/components/layout';
import { Button, Field } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useToastStore } from '@/store/toast-store';
import { uid } from '@/utils/id';
import { parseNotes } from '@/utils/import-notes';

/** Shënime të lira → zëra, një për rresht. */
export function ImportSheet() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const { list } = useLocalSearchParams<{ list?: string }>();
  const { order, set } = useOrder();
  const toast = useToastStore((s) => s.show);
  const [text, setText] = useState('');
  const toItems = list === 'items';

  const apply = () => {
    const rows = parseNotes(text, toItems ? 'pausch' : 'Stk').map((row) => ({ ...row, id: uid(), k: '' }));
    if (!rows.length) return toast(tr('imp.none'));
    set(
      toItems
        ? { items: [...order.items, ...rows.map((row) => ({ ...row, hidden: false, on: true }))] }
        : { materials: [...order.materials, ...rows.map((row) => ({ ...row, v: 0 }))] },
    );
    toast(tr('imp.done', { n: rows.length }));
    router.back();
  };
  return (
    <Sheet title={t('imp.title')} lead={tr('imp.lead')}>
      <Field multiline value={text} onChange={setText} placeholder="3 Stk Silikon  6,90 €" accessibilityLabel={tr('imp.title')} />
      <Button variant="primary" label={t('imp.do')} onPress={apply} />
    </Sheet>
  );
}
