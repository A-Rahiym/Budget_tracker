import { StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { TrendPoint } from '@/entities/transaction/selector';
import { TrendBar } from './TrendBar';

type SpendingTrendProps = {
  points: TrendPoint[];
};

export function SpendingTrend({ points }: SpendingTrendProps) {
  const max = Math.max(...points.map(point => point.value), 1);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <ThemedText style={styles.title}>Spending Trend</ThemedText>
          <ThemedText style={styles.date}>Last 4 weeks</ThemedText>
        </View>
        <View style={styles.dotRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>
      </View>

      <View style={styles.chartArea}>
        {points.map(point => (
          <View key={point.label} style={styles.barWrap}>
            <TrendBar height={Math.max(24, (point.value / max) * 92)} />
            <ThemedText style={styles.weekLabel}>{point.label}</ThemedText>
          </View>
        ))}
      </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 27,
    color: Colors.text,
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: Spacing.half,
  },
  dotRow: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.neutral,
  },
  dotActive: {
    backgroundColor: Colors.brandBlue,
  },
  chartArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    minHeight: 120,
  },
  barWrap: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  weekLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
});
