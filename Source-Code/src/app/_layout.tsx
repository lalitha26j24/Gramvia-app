import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { I18nProvider } from '@/i18n/I18nContext';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider, useAppTheme } from '@/theme/ThemeContext';

function ThemedRootStack() {
  const { colors } = useAppTheme();

  return (
    <>
      <StatusBar style={colors.statusBarStyle} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" options={{ presentation: 'modal' }} />
        <Stack.Screen name="search" />
        <Stack.Screen name="readiness" />
        <Stack.Screen name="letters" />
        <Stack.Screen name="schemes" />
        <Stack.Screen name="documents" />
        <Stack.Screen name="offices" />
        <Stack.Screen name="village" />
        <Stack.Screen name="academy" />
        <Stack.Screen name="guide/[id]" />
        <Stack.Screen name="service/[id]" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <I18nProvider>
          <AppProvider>
            <ThemedRootStack />
          </AppProvider>
        </I18nProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
