import { useRouter } from 'expo-router';
import { useState } from 'react';
import { IntroArt } from '@/components/home/intro-art';
import { FooterActions, LanguageButton, Screen, TopBar } from '@/components/layout';
import { Dots, Surface, TextButton, Txt } from '@/components/ui';
import { INTRO_SLIDES } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import type { TKey } from '@/i18n/languages';

export function IntroScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const [slide, setSlide] = useState(0);
  const last = slide === INTRO_SLIDES - 1;
  const done = () => router.replace('/plans');
  return (
    <Screen
      header={
        <TopBar title={t('intro')} onBack={() => (slide ? setSlide(slide - 1) : router.back())} action={<LanguageButton />}>
          <Txt variant="small" text={`${slide + 1} / ${INTRO_SLIDES}`} />
        </TopBar>
      }
      footer={
        <>
          <Dots count={INTRO_SLIDES} current={slide} onSelect={setSlide} labelFor={(i) => tr('a11y.slide', { n: i + 1 })} />
          <FooterActions primary={{ label: t(last ? 'btn.toPlans' : 'btn.next'), iconEnd: 'next', onPress: last ? done : () => setSlide(slide + 1) }} />
        </>
      }>
      <Surface style={{ alignItems: 'center', paddingVertical: 36 }}>
        <IntroArt index={slide} />
      </Surface>
      <Txt variant="h1" text={t(`intro.t${slide}` as TKey)} accessibilityRole="header" style={{ marginTop: 10 }} />
      <Txt variant="lead" text={tr(`intro.d${slide}` as TKey)} />
      {!last && <TextButton label={t('btn.skip')} onPress={done} />}
    </Screen>
  );
}
