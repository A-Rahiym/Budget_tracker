import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

type AllocationCardProps = {
  title: string;
  amount: number;
  left: number;
  progress: number;
  isCritical: boolean;
};

export function AllocationCard({ title, amount, left, progress, isCritical }: AllocationCardProps) {
  const clampedProgress = Math.min(progress, 100);

  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <ThemedText style={styles.iconGlyph}>◉</ThemedText>
      </View>
      <ThemedText style={styles.title}>{title}</ThemedText>
      <ThemedText style={styles.amount}>${Math.round(amount)}</ThemedText>
      <ThemedText style={[styles.percent, isCritical && styles.criticalText]}>
        {Math.round(clampedProgress)}% used
      </ThemedText>
      <View style={styles.track}>
        <View
          style={[
            styles.progress,
            { width: `${clampedProgress}%` },
            isCritical && styles.criticalProgress,
          ]}
        />
      </View>
      <ThemedText style={[styles.left, isCritical && styles.criticalText]}>${left.toFixed(2)} LEFT</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180,
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  iconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.one,
  },
  iconGlyph: {
    color: Colors.brandBlue,
    fontSize: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  amount: {
    color: Colors.brandBlue,
    fontSize: 29,
    fontWeight: '700',
  },
  percent: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    width: '100%',
    height: 4,
    borderRadius: 999,
    backgroundColor: Colors.neutral,
    overflow: 'hidden',
    marginTop: Spacing.one,
  },
  progress: {
    height: '100%',
    backgroundColor: Colors.brandBlue,
  },
  criticalProgress: {
    backgroundColor: Colors.destructive,
  },
  left: {
    marginTop: Spacing.one,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  criticalText: {
    color: Colors.destructive,
  },
});
