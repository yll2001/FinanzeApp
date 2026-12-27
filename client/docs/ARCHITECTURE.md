# Arkitektura

```
src/
  app/          Rrugët e Expo Router: skedarë të hollë, vetëm layout-e dhe lidhje me ekranet
  screens/      Përmbajtja e çdo ekrani
  components/
    ui/         Pjesët bazë (Button, Field, Surface …), pa logjikë biznesi
    layout/     Korniza e ekranit, koka, fundi, skedat, fletët
    home/ order/ team/ firm/   Pjesë që njohin të dhënat e fushës së vet
  hooks/        useI18n, useOrder, useCalcContext, useNewOrder …
  store/        Zustand: app-store (të dhënat), prefs-store (gjuha, pamja), toast-store
  utils/        Funksione të pastra; utils/calc mban gjithë llogaritjet
  data/         Vlerat fillestare, shabllonet e zanateve, biznesi model
  constants/    Katalogu (degë, role, statuse, plane) dhe ikonat
  i18n/         18 gjuhë dhe rregulli i kllapave
  theme/        Ngjyrat, masat, iOS ose Android
  types/        Modelet e të dhënave
preview/        Faqja rreth telefonit për artifacts
tests/          Llogaritjet, gjuhët, funksionet
```

## Navigimi

| Rruga | Ekrani |
| --- | --- |
| `/onboarding/person` → `business` → `tax` | Regjistrimi; koka me hapat është në layout |
| `/intro`, `/plans` | Prezantimi dhe planet |
| `/(tabs)` : `index`, `orders`, `team`, `business` | Kreu, Punët, Ekipi, Biznesi |
| `/order/[id]?step=0…4` | Puna në pesë hapa; `view=calculation` hap „Llogaritja“ |
| `/order/[id]/invoice` | E-fatura |
| `/order/[id]/offer`, `/order/[id]/import` | Fletë: oferta, futja nga shënimet |
| `/employee/[id]`, `/hours/[id]`, `/language` | Fletë: punonjësi, orët, gjuha |
| `/glossary` | Fjalori |

`order/[id]/_layout.tsx` kthen te lista nëse puna nuk ekziston më, prandaj ekranet brenda e marrin gjithmonë një punë nga `useOrder()`.

## Të dhënat

Ekranet lexojnë dhe ndryshojnë të dhëna **vetëm** përmes `useAppStore`. Tani ato rrinë në kujtesë dhe humbin kur mbyllet aplikacioni; ruhen vetëm gjuha, pamja dhe ngjyra. Kur të vijë databaza, ndryshon `src/store/app-store.ts`, jo ekranet.

Llogaritjet në `utils/calc` nuk dinë asgjë për React. Vlerat krahasohen në teste me demon HTML. Një dallim me qëllim: brutoja rrumbullakoset si në faturë, që oferta dhe fatura të mos ndryshojnë me 1 cent.
