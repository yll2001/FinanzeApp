# Artifacts

Çdo ndryshim në aplikacion shfaqet edhe në të dy artifacts, që puna të jetë e dukshme.

- iOS: https://claude.ai/artifact/CTKqCvX4DjngabUb6m4qzG
- Android: https://claude.ai/artifact/NRCLNzMtY32YtDNmSMAJMZ

Ato nuk vizatohen veç: `npm run preview` ndërton vetë kodin e aplikacionit për shfletues dhe e vendos në një faqe HTML.

1. Ndrysho kodin, `npm run check`.
2. `npm run preview`.
3. Përditëso të dy artifacts me `dist/ios.html` dhe `dist/android.html`.
4. Shëno ndryshimin në `CHANGELOG.md`.

Ekranet e listës anash janë te `preview/bridge.ts` dhe `preview/notes.mjs`.

Kufiri: pjesët native (Liquid Glass, Jetpack Compose) në shfletues janë imituar. Pamja përfundimtare kontrollohet në telefon.
