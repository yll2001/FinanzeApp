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
  tax: () => '/onboarding/tax',
  plan: () => '/onboarding/plan',
  payment: () => '/onboarding/payment',
  plans: () => '/plans',
  start: () => '/(tabs)',
  orders: () => '/(tabs)/orders',
  team: () => '/(tabs)/team',
  business: () => '/(tabs)/business',
  quick: () => '/quick',
  hours: () => '/hours',
  job: orderHref(''),
  client: orderHref('/client'),
  people: orderHref('/team'),
  material: orderHref('/material'),
  travel: orderHref('/travel'),
  extras: orderHref('/extras'),
  price: orderHref('/price'),
  money: orderHref('/money'),
  invoice: orderHref('/invoice'),
  offer: orderHref('/offer'),
  glossary: () => '/glossary',
};

const SIGN_UP = ['onboarding', 'tax', 'plan', 'payment'];

function open(screen: string) {
  const store = useAppStore.getState();
  if (!SIGN_UP.includes(screen)) {
    if (!store.orders.length) {
      const { lang } = usePrefsStore.getState();
      store.replaceAll(sampleData('hw', (key) => translate(lang, 'hw', key)));
    }
    store.finishOnboarding();
    if (screen === 'invoice') store.prepareInvoice(useAppStore.getState().orders[0].id);
  }
  if (router.canDismiss()) router.dismissAll();
  const href = SCREENS[screen]();
  const isRoot = [...SIGN_UP, 'start', 'orders', 'team', 'business'].includes(screen);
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
