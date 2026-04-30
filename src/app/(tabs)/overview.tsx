import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ACTIONS } from '@/constants/Icons';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import { AllocationsSection } from '@/features/overview/components/AllocationsSection';
import { DashboardHeader } from '@/features/overview/components/DashboardHeader';
import { PortfolioSummary } from '@/features/overview/components/PortfolioSummary';
import { QuickActions } from '@/features/overview/components/QuickActions';
import { RecentLedger } from '@/features/overview/components/RecentLedger';
import { SavingsBreakdown } from '@/features/overview/components/SavingsBreakdown';
import { SpendingTrend } from '@/features/overview/components/SpendingTrend';
import { useOverviewData } from '@/features/overview/hooks/useOverviewData';
import { ThemedText } from '@/components/themed-text';
import { Pressable } from 'react-native';




export default function OverviewScreen() {
  const {
    balance,
    portfolioChangePercent,
    budgetCards,
    trendPoints,
    recentLedgerItems,
    savings,
  } = useOverviewData();

  return (
    <View style={styles.page}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.row}>
            <View style={styles.brandWrap}>
              <View style={styles.avatarFrame}>
                <Image source={require('@/assets/images/icon.png')} style={styles.avatar} />
              </View>
              <ThemedText style={styles.brand}>Sovereign.Ledger</ThemedText>
            </View>
            <View style={styles.bell}>
              <ThemedText style={styles.bellGlyph}>◦</ThemedText>
            </View>
          </View>
          <PortfolioSummary balance={balance} changePercent={portfolioChangePercent} />
         <View style={styles.wrap}>
              {ACTIONS.map((icon, index) => (
                <Pressable
                  key={`${icon}-${index}`}
                  style={[styles.item, index >= 2 && styles.itemSuccess]}>
                  <ThemedText style={[styles.icon, index >= 2 && styles.iconSuccess]}>{icon}</ThemedText>
                </Pressable>
              ))}
            </View>
          <QuickActions />
          <AllocationsSection budgets={budgetCards} />
          <SpendingTrend points={trendPoints} />
          <SavingsBreakdown items={savings} />
          <RecentLedger items={recentLedgerItems} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.six,
    gap: Spacing.four,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  avatarFrame: {
    width: 28,
    height: 28,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  brand: {
    color: Colors.brandBlue,
    fontWeight: '700',
    fontSize: 23,
    letterSpacing: -0.3,
  },
  bell: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellGlyph: {
    color: Colors.textSecondary,
    fontSize: 18,
    fontWeight: '700',
  },

  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.three,
  },
  item: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemSuccess: {
    backgroundColor: 'rgba(39, 174, 96, 0.12)',
  },
  icon: {
    fontSize: 16,
    color: Colors.brandBlue,
    fontWeight: '700',
  },
  iconSuccess: {
    color: Colors.success,
  },
  
});
