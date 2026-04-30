import { StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { OverviewLedgerItem } from '@/features/overview/hooks/useOverviewData';

type RecentLedgerItemProps = {
  item: OverviewLedgerItem;
};

export function RecentLedgerItem({ item }: RecentLedgerItemProps) {
  const isIncome = item.type === 'income';
  const amountPrefix = isIncome ? '+' : '-';

  return (
    <View style={styles.row}>
      <View style={styles.leftCluster}>
        <View style={[styles.iconWrap, isIncome && styles.iconWrapIncome]}>
          <ThemedText style={[styles.iconGlyph, isIncome && styles.iconGlyphIncome]}>
            {isIncome ? '$' : '◷'}
          </ThemedText>
        </View>
        <View style={styles.textBlock}>
          <ThemedText style={styles.title}>{item.title}</ThemedText>
          <ThemedText style={styles.meta}>{item.category.toUpperCase()}</ThemedText>
        </View>
      </View>

      <View style={styles.rightBlock}>
        <ThemedText style={[styles.amount, isIncome ? styles.income : styles.expense]}>
          {`${amountPrefix}$${item.amount.toFixed(2)}`}
        </ThemedText>
        <ThemedText style={styles.date}>{item.dateLabel.toUpperCase()}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  leftCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    flexShrink: 1,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapIncome: {
    backgroundColor: 'rgba(39, 174, 96, 0.12)',
  },
  iconGlyph: {
    color: Colors.brandBlue,
    fontSize: 14,
    fontWeight: '700',
  },
  iconGlyphIncome: {
    color: Colors.success,
  },
  textBlock: {
    gap: Spacing.half,
    flexShrink: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
  },
  meta: {
    fontSize: 10,
    color: Colors.textSecondary,
    letterSpacing: 1,
    fontWeight: '700',
  },
  rightBlock: {
    alignItems: 'flex-end',
    gap: Spacing.half,
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
  },
  income: {
    color: Colors.success,
  },
  expense: {
    color: Colors.destructive,
  },
  date: {
    fontSize: 10,
    color: Colors.textSecondary,
    letterSpacing: 1,
    fontWeight: '700',
  },
});
