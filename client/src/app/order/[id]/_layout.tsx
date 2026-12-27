import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { useSheetOptions } from '@/hooks/use-sheet-options';
import { useAppStore } from '@/store/app-store';
import { useColors } from '@/theme';

/** Të gjitha ekranet e një pune. Nëse puna nuk ekziston më (p.sh. u fshi), kthehet te lista. */
export default function OrderLayout() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exists = useAppStore((s) => s.orders.some((o) => o.id === id));
  const sheet = useSheetOptions();
  const c = useColors();
  if (!exists) return <Redirect href="/(tabs)/orders" />;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="invoice" />
      <Stack.Screen name="offer" options={sheet} />
      <Stack.Screen name="import" options={sheet} />
      <Stack.Screen name="item" options={sheet} />
    </Stack>
  );
}
