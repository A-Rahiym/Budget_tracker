import { NativeTabs } from 'expo-router/unstable-native-tabs';
import React from 'react';
import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const colors = Colors;

  return (
    <NativeTabs
      // The bar itself is white, floating on the off-white background
      backgroundColor={colors.surface}
      indicatorColor={colors.navActive} 
      // Indicator weight/style to create that "pill" effect behind the icon
      rippleColor={colors.navInactive}
      style={{
        marginHorizontal: 16,
        marginBottom: 24,
        borderRadius: 24, // Highly rounded container
        height: 80,
        // Shadow for the floating effect
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 5,
      }}
      labelStyle={{ 
        selected: { 
          color: colors.brandBlue, 
          fontSize: 10, 
          fontWeight: '700', 
          textTransform: 'uppercase' 
        },
        unselected: { 
          color: colors.navInactive, 
          fontSize: 10, 
          fontWeight: '500', 
          textTransform: 'uppercase' 
        }
      }}>
      
      <NativeTabs.Trigger name="(tabs)/overview">
        <NativeTabs.Trigger.Label>Overview</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/overview.png')}
          renderingMode="template"
          tintColor={{ selected: colors.brandBlue, unselected: colors.navInactive }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(tabs)/budget">
        <NativeTabs.Trigger.Label>Budgets</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/budget.png')}
          renderingMode="template"
          tintColor={{ selected: colors.brandBlue, unselected: colors.navInactive }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(tabs)/assets">
        <NativeTabs.Trigger.Label>Assets</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/assets.png')}
          renderingMode="template"
          tintColor={{ selected: colors.brandBlue, unselected: colors.navInactive }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(tabs)/settings">
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/settings.png')}
          renderingMode="template"
          tintColor={{ selected: colors.brandBlue, unselected: colors.navInactive }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}