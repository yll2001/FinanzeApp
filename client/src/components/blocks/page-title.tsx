import { View } from 'react-native';
import type { Label } from '@/i18n/translate';
import { Txt } from '@/components/ui';

/** Titulli i faqes: ku jam dhe, me një fjali, çfarë bëj këtu. */
export function PageTitle({ title, lead }: { title: Label; lead?: string }) {
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="h1" text={title} accessibilityRole="header" />
      {lead && <Txt variant="lead" text={lead} />}
    </View>
  );
}
