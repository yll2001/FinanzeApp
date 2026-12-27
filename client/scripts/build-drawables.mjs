/** Krijon ikonat Android (vector drawable) nga src/constants/icons.ts. Ekzekutohet me: npm run icons */
import { readFileSync, writeFileSync } from 'node:fs';

const USED = ['plus', 'next', 'chat', 'check', 'clock', 'pdf', 'share', 'import'];
const source = readFileSync(new URL('../src/constants/icons.ts', import.meta.url), 'utf8');

for (const name of USED) {
  const path = source.match(new RegExp(`\\b${name}: '([^']+)'`))?.[1];
  if (!path) throw new Error(`Ikona mungon: ${name}`);
  writeFileSync(
    new URL(`../assets/drawables/${name}.xml`, import.meta.url),
    `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
  <path android:pathData="${path}" android:strokeColor="#FF000000" android:strokeWidth="2.2" android:strokeLineCap="round" android:strokeLineJoin="round" />
</vector>
`,
  );
}
console.log(`${USED.length} ikona u krijuan te assets/drawables`);
