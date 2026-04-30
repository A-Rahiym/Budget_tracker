import { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { useAppStore } from '@/store/AppStore';

export default function TabLayout() {
  const loadPlaceholderData = useAppStore(state => state.loadPlaceholderData);

  useEffect(() => {
    loadPlaceholderData();
  }, [loadPlaceholderData]);

  return (
    <>
      <AnimatedSplashOverlay />
      <AppTabs />
    </>
  );
}
