# Kostenklar

Aplikacion për zejtarë, gastronomi dhe pastrim në Gjermani: llogarit çmimin e vërtetë të një pune, ofertën dhe e-faturën. Kryesisht për shqiptarët në Gjermani, në 18 gjuhë.

Kjo është **vetëm pjesa e pamjeve (front end)** me të dhëna shembull. Databaza, llogaritë, PDF-ja dhe XRechnung vijnë më vonë.

## Nisja

```bash
npm install
npx expo start
```

| Pamja | Si hapet |
| --- | --- |
| iOS | `npm run ios` në Mac, ose skano kodin me Expo Go. Liquid Glass shfaqet nga iOS 26. |
| | Nëse Expo Go nuk e hap SDK 58, bëj një development build: `npx eas-cli@latest build --profile development`. |
| Android | `npm run android`, ose skano kodin me Expo Go. |
| Shfletues | `npm run web` (vetëm parapamje; për pamjen Android: `EXPO_PUBLIC_PREVIEW_KIT=android npm run web`) |

## Komandat

| Komanda | Çfarë bën |
| --- | --- |
| `npm run check` | Kontrollon tipet dhe testet |
| `npm run preview` | Ndërton `dist/ios.html` dhe `dist/android.html` për artifacts |
| `npm run icons` | Rikrijon ikonat e Jetpack Compose nga `src/constants/icons.ts` |

## Dokumentet

- [Arkitektura](docs/ARCHITECTURE.md): dosjet, navigimi, të dhënat
- [Dizajni](docs/DESIGN.md): iOS, Android, ngjyrat, e errëta
- [Komponentët](docs/COMPONENTS.md): çfarë ka dhe kur përdoret
- [Gjuhët](docs/I18N.md): rregulli i gjermanishtes në kllapa
- [Artifacts](docs/ARTIFACTS.md): si mbahen të njëjta me aplikacionin
- [Ndryshimet](CHANGELOG.md)
