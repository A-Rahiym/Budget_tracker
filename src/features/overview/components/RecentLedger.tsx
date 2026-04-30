import { StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { OverviewLedgerItem } from '@/features/overview/hooks/useOverviewData';
import { RecentLedgerItem } from './RecentLedgerItem';

type RecentLedgerProps = {
  items: OverviewLedgerItem[];
};

export function RecentLedger({ items }: RecentLedgerProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Recent Ledger</ThemedText>
        <ThemedText style={styles.action}>VIEW ALL</ThemedText>
      </View>

      <View style={styles.list}>
        {items.map(item => (
          <RecentLedgerItem key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: Spacing.two,
    marginBottom: Spacing.five,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: Colors.text,
  },
  action: {
    fontSize: 12,
    color: Colors.brandBlue,
    letterSpacing: 1,
    fontWeight: '700',
  },
  list: {
    gap: Spacing.two,
  },
});
