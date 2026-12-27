# Dizajni

Një kod, dy pamje. `src/theme/kit.ts` zgjedh sipas pajisjes; komponentët që ndryshojnë shumë kanë skedar `.ios.tsx` ose `.android.tsx`.

| Pjesa | iOS | Android |
| --- | --- | --- |
| Shiriti poshtë | Native Tabs, xhami i sistemit | Native Tabs, Material 3 |
| Kartat, butonat | `GlassView` (expo-glass-effect) | Tone Material 3; butonat me Jetpack Compose |
| Filtra, zgjedhje, FAB | Xham | `FilterChip`, `SegmentedButton`, `FloatingActionButton` nga `@expo/ui` |
| Çelësa | `@expo/ui` SwiftUI | `@expo/ui` Jetpack Compose |
| Fletë | `formSheet` me xham | `formSheet` |

Para iOS 26 nuk ka Liquid Glass; `surface.ios.tsx` përdor atëherë sfond të plotë.

## Rregullat

- Një faqe ka **një temë, një përgjigje dhe një buton kryesor**. Detajet hapen në faqen e tyre.
- Çdo numër i madh ka një fjali të thjeshtë që e shpjegon.
- Aplikacioni hapet gjithmonë **i çelët**, çfarëdo që të ketë telefoni. I errët bëhet vetëm te Biznesi → Pamja.
- Ngjyra kryesore ndjek degën: zejtari blu, gastronomi korale, pastrim gurkali, e lirë vjollcë. Përdoruesi mund ta ndryshojë.
- Ngjyrat merren nga `useColors()`, masat nga `theme/metrics.ts`. Asnjë ngjyrë e shkruar me dorë në ekrane (përjashtim: letra e faturës, gjithmonë e bardhë).
- Gjelbër, portokalli dhe e kuqe tregojnë vetëm fitimin dhe marzhin.
