import { Tiles, Txt } from '@/components/ui';
import { BRANCHES, TRADES } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import type { Branch, Trade } from '@/types';

interface Props {
  branch: Branch;
  trade: Trade | '';
  onChange: (patch: { branch?: Branch; trade?: Trade }) => void;
  hints?: boolean;
}

/** Dega dhe, te zejtaria, zanati. */
export function BranchFields({ branch, trade, onChange, hints }: Props) {
  const { t, tr } = useI18n();
  return (
    <>
      <Tiles label={t('br.title')} value={branch} options={BRANCHES.map((b) => ({ value: b, label: t(`br.${b}`), icon: `branch-${b}` }))} onChange={(b) => onChange({ branch: b })} />
      {hints && <Txt variant="note" text={tr('br.hint')} />}
      {branch === 'hw' && (
        <Tiles label={t('f.trade')} value={trade} options={TRADES.map((x) => ({ value: x, label: t(`trade.${x}`), icon: `trade-${x}` }))} onChange={(x) => onChange({ trade: x })} />
      )}
      {branch === 'hw' && hints && <Txt variant="note" text={tr('f.tradeHint')} />}
    </>
  );
}
