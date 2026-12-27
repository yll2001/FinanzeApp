import { View } from 'react-native';
import { Hero, StackedBar, Txt } from '@/components/ui';
import type { Label } from '@/i18n/translate';
import { useColors } from '@/theme';
import type { Health } from '@/utils/calc';

interface Props {
  label: Label;
  value: string;
  /** Një fjali e thjeshtë: çfarë do të thotë ky numër. */
  sentence: string;
  health?: Health;
  /** Kostot dhe fitimi si shirit. */
  bar?: { cost: number; profit: number; label: string };
}

/** Përgjigjja e faqes: një numër i madh dhe një fjali. */
export function Verdict({ label, value, sentence, health, bar }: Props) {
  const c = useColors();
  const color = health && { ok: c.ok, low: c.low, loss: c.bad }[health];
  return (
    <View>
      <Hero style={{ gap: 8 }}>
        <Txt variant="label" text={label} />
        <Txt variant="price" text={value} adjustsFontSizeToFit numberOfLines={1} />
        {bar && bar.cost > 0 && <StackedBar label={bar.label} parts={[{ value: bar.cost, color: c.costVisible }, { value: Math.max(0, bar.profit), color: c.ok }]} />}
        <Txt variant="strong" text={sentence} color={color} />
      </Hero>
    </View>
  );
}
