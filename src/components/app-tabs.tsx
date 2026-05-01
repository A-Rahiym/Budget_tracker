import { Colors } from '@/constants/theme';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import React from 'react';

export default function AppTabs() {
  const colors = Colors;

  return (
    <NativeTabs
      backgroundColor={colors.surface}
      indicatorColor={colors.brandBlueTransparent} // pill background
      rippleColor="transparent"
      labelStyle={{
        default: {
          color: colors.navInactive,
          fontSize: 11,
          fontWeight: '500',
        },
        selected: {
          color: colors.navActive,
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      {/* OVERVIEW */}
      <NativeTabs.Trigger name="overview">
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/overview.png')}
        />
        <NativeTabs.Trigger.Label>Overview</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* BUDGET */}
      <NativeTabs.Trigger name="budget">
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/budget.png')}
        />
        <NativeTabs.Trigger.Label>Budgets</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* ASSETS */}
      <NativeTabs.Trigger name="assets">
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/assets.png')}
        />
        <NativeTabs.Trigger.Label>Assets</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* SETTINGS */}
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/settings.png')}
        />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}