import { DarkTheme, DefaultTheme, Stack, ThemeProvider as NavigationTheme } from 'expo-router';
import { useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Toast } from '@/components/layout';
import { useI18n } from '@/hooks/use-i18n';
import { useSheetOptions } from '@/hooks/use-sheet-options';
import { ThemeProvider, useTheme } from '@/theme';

function RootStack() {
  const { colors: c, mode } = useTheme();
  const { rtl } = useI18n();
  const sheet = useSheetOptions();
  // Sfondin e vizatojnë vetë ekranet; navigimi nuk shton të vetin.
  const navigation = useMemo(() => {
    const base = mode === 'dark' ? DarkTheme : DefaultTheme;
    return { ...base, colors: { ...base.colors, primary: c.accent, background: 'transparent', card: c.surface, text: c.text, border: c.line } };
  }, [mode, c]);
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, direction: rtl ? 'rtl' : 'ltr' }} {...(Platform.OS === 'web' && { dir: rtl ? 'rtl' : 'ltr' })}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <NavigationTheme value={navigation}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="order/[id]" />
          <Stack.Screen name="employee/[id]" options={sheet} />
          <Stack.Screen name="hours/[id]" options={sheet} />
          <Stack.Screen name="language" options={sheet} />
        </Stack>
      </NavigationTheme>
      <Toast />
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootStack />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
