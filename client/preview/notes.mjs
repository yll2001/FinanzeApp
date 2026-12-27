/** Teksti anash telefonit në secilin artifact. */
export const SCREENS = [
  ['onboarding', 'Regjistrimi'], ['tax', 'Tatimi dhe banka'], ['plan', 'Paketa'], ['payment', 'Pagesa'], ['start', 'Kreu'],
  ['quick', 'Llogaritje e shpejtë'], ['hours', 'Orët'], ['orders', 'Punët'], ['job', 'Puna'], ['client', 'Klienti'],
  ['people', 'Ekipi i punës'], ['material', 'Materiali'], ['travel', 'Udhëtimi'], ['extras', 'Kosto të tjera'], ['price', 'Çmimi'],
  ['money', 'Ku shkojnë paratë'], ['offer', 'Oferta'], ['invoice', 'E-fatura'], ['team', 'Ekipi'], ['business', 'Biznesi'],
  ['plans', 'Krahasimi i paketave'], ['glossary', 'Fjalori'],
];

export const KITS = {
  ios: {
    title: 'Kostenklar për iOS',
    heading: 'Kostenklar për iOS',
    lead: 'Kjo është pamja e vetë kodit të aplikacionit Expo. Skedat, butonat, kartat dhe fletët përdorin Liquid Glass.',
    font: 'Inter,-apple-system,BlinkMacSystemFont,system-ui,sans-serif',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap',
    radius: '54px',
    parts: [
      ['Skedat poshtë', 'Expo Router, Native Tabs'],
      ['Karta dhe butona prej xhami', 'expo-glass-effect, GlassView'],
      ['Çelësa dhe rrëshqitës', '@expo/ui (SwiftUI)'],
      ['Fletë nga poshtë', 'Expo Router, formSheet'],
    ],
    note: 'Xhami i vërtetë vizatohet nga iOS 26 në telefon. Këtu është imituar me CSS, prandaj në pajisje do të duket pak ndryshe.',
  },
  android: {
    title: 'Kostenklar për Android',
    heading: 'Kostenklar për Android',
    lead: 'Kjo është pamja e vetë kodit të aplikacionit Expo. Ngjyrat dhe format ndjekin Material 3 Expressive.',
    font: '"Google Sans Flex","Google Sans",Roboto,system-ui,sans-serif',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400..800&display=swap',
    radius: '44px',
    parts: [
      ['Libraria', '@expo/ui (Jetpack Compose)'],
      ['Navigimi poshtë', 'Expo Router, Native Tabs'],
      ['Butona, filtra, zgjedhje', 'Button, FilterChip, SegmentedButton'],
      ['Butoni „Punë e re“', 'FloatingActionButton'],
      ['Fletë nga poshtë', 'Expo Router, formSheet'],
    ],
    note: 'Në telefon këto pjesë i vizaton vetë Android-i. Këtu janë imituar në shfletues, prandaj në pajisje do të duken pak ndryshe.',
  },
};
