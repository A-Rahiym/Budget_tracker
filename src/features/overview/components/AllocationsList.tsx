import { ScrollView, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { OverviewBudgetCard } from '@/features/overview/hooks/useOverviewData';
import { AllocationCard } from './AllocationCard';

type AllocationsListProps = {
  budgets: OverviewBudgetCard[];
};

export function AllocationsList({ budgets }: AllocationsListProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Allocations</ThemedText>
        <ThemedText style={styles.action}>View All</ThemedText>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cards}>
        {budgets.map(card => (
          <AllocationCard
            key={card.id}
            title={card.title}
            amount={card.amount}
            left={card.left}
            progress={card.progress}
            isCritical={card.isCritical}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: Spacing.two,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Spacing.four,
    marginHorizontal: Spacing.two,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  action: {
    color: Colors.brandBlue,
    fontWeight: '700',
    fontSize: 14,
  },
  cards: {
    gap: Spacing.two,
    paddingRight: Spacing.four,
  },
});
