import { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { useAppStore } from '@/store/AppStore';
import { Stack } from 'expo-router';

export default function RootLayout() {
  const loadPlaceholderData = useAppStore(state => state.loadPlaceholderData);

  useEffect(() => {
    loadPlaceholderData();
  }, [loadPlaceholderData]);

  return (
    <>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
