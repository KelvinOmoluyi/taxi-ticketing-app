import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Provider } from 'react-redux';
import { store } from '@/shared/stores';

import { ThemeProvider, useTheme } from '@/design-system/theme';
import { Layout } from '@/design-system/tokens';

function RootNavigation() {
  const { theme, isDark } = useTheme();

  useEffect(() => {
    StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content');
  }, [isDark]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={Layout.fill}>
      <Provider store={store}>
        <ThemeProvider>
          <RootNavigation />
        </ThemeProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
