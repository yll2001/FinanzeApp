import { Redirect } from 'expo-router';

/** Vetëm bartës i butonit „+“ te shiriti i iOS-it; prekja hap punën e re (shih app-tabs.tsx). */
export default function NewOrderTab() {
  return <Redirect href="/(tabs)/orders" />;
}
