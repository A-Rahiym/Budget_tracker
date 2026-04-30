import { StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { OverviewSavingsItem } from '@/features/overview/hooks/useOverviewData';

type SavingsBreakdownProps = {
  items: OverviewSavingsItem[];
};

const barColor = (index: number) => {
  if (index === 0) {
    return Colors.brandBlue;
  }
  if (index === 1) {
    return '#5A84CA';
  }
  return Colors.success;
};

export function SavingsBreakdown({ items }: SavingsBreakdownProps) {
  return (
    <View style={styles.card}>
      <ThemedText style={styles.title}>Savings</ThemedText>
      {items.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>{item.label}</ThemedText>
            <ThemedText style={styles.percent}>{item.percent}%</ThemedText>
          </View>
          <View style={styles.track}>
            <View
              style={[styles.fill, { width: `${item.percent}%`, backgroundColor: barColor(index) }]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  title: {
    fontWeight: '700',
    fontSize: 27,
  },
  row: {
    gap: Spacing.one,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 11,
    letterSpacing: 1,
    color: Colors.textSecondary,
    fontWeight: '700',
  },
  percent: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  track: {
    width: '100%',
    height: 7,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: Colors.neutral,
  },
  fill: {
    height: '100%',
  },
});
