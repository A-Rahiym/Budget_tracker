import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ACTIONS } from '@/constants/Icons';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import { AllocationsList } from '@/features/overview/components/AllocationsList';
import { PortfolioSummary } from '@/features/overview/components/PortfolioSummary';
import { Header } from '@/components/header';
import { RecentLedger } from '@/features/overview/components/RecentLedger';
import { SavingsBreakdown } from '@/features/overview/components/SavingsBreakdown';
import { SpendingTrend } from '@/features/overview/components/SpendingTrend';
import { useOverviewData } from '@/features/overview/hooks/useOverviewData';
import QuickActionsItem from '@/features/overview/components/QuickActionsItem';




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
          <Header />
          <PortfolioSummary balance={balance} changePercent={portfolioChangePercent} />
         <View style={styles.wrap}>
              {ACTIONS.map((icon, index) => (
                <QuickActionsItem key={`${icon}-${index}`} icon={icon} issuccess={index >= 2} />
              ))} 
            </View>
          <AllocationsList budgets={budgetCards} />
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
