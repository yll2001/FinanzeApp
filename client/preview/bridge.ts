import { router, type Href } from 'expo-router';
import { translate } from '@/i18n/translate';
import { sampleData } from '@/data/sample';
import { useAppStore } from '@/store/app-store';
import { usePrefsStore } from '@/store/prefs-store';
import type { AccentChoice, ThemeMode } from '@/theme/palette';

/** Ekranet që hap lista anash telefonit. */
const orderHref = (params: string) => () => `/order/${useAppStore.getState().orders[0].id}${params}` as Href;
const SCREENS: Record<string, () => Href> = {
  onboarding: () => '/onboarding/person',
  plans: () => '/plans',
  start: () => '/(tabs)',
  orders: () => '/(tabs)/orders',
  team: () => '/(tabs)/team',
  business: () => '/(tabs)/business',
  details: orderHref('?step=0'),
  people: orderHref('?step=1'),
  material: orderHref('?step=2'),
  drive: orderHref('?step=3'),
  price: orderHref('?step=4'),
  calculation: orderHref('?step=4&view=calculation'),
  invoice: orderHref('/invoice'),
  offer: orderHref('/offer'),
  glossary: () => '/glossary',
};

function open(screen: string) {
  const store = useAppStore.getState();
  if (screen !== 'onboarding') {
    if (!store.orders.length) {
      const { lang } = usePrefsStore.getState();
      store.replaceAll(sampleData('hw', (key) => translate(lang, 'hw', key)));
    }
    store.finishOnboarding();
    if (screen === 'invoice') store.prepareInvoice(useAppStore.getState().orders[0].id);
  }
  if (router.canDismiss()) router.dismissAll();
  const href = SCREENS[screen]();
  const isRoot = ['onboarding', 'start', 'orders', 'team', 'business'].includes(screen);
  if (isRoot) return router.replace(href);
  router.replace('/(tabs)');
  setTimeout(() => router.push(href));
}

Object.assign(globalThis, {
  kostenklar: {
    open,
    setAccent: (accent: AccentChoice) => usePrefsStore.getState().setAccent(accent),
    setMode: (mode: ThemeMode) => usePrefsStore.getState().setMode(mode),
    setLang: usePrefsStore.getState().setLang,
    onPrefs: (listener: () => void) => usePrefsStore.subscribe(listener),
    prefs: () => usePrefsStore.getState(),
  },
});
