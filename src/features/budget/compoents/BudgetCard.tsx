import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

const formatCurrency = (value: number) =>
  value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export function BudgetCard({ card }: any) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardIcon}>
          <ThemedText style={styles.cardIconGlyph}>◉</ThemedText>
        </View>
        <View
          style={[
            styles.cardStatus,
            card.isCritical
              ? styles.cardStatusCritical
              : styles.cardStatusNormal,
          ]}
        >
          <ThemedText
            style={[
              styles.cardStatusText,
              card.isCritical && styles.cardStatusTextCritical,
            ]}
          >
            {card.isCritical ? 'LOW' : 'STABLE'}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.cardTitle}>{card.title}</ThemedText>
      <ThemedText style={styles.cardSpent}>
        ${formatCurrency(card.spent)}
      </ThemedText>

      <ThemedText
        style={[
          styles.cardPercent,
          card.isCritical && styles.cardPercentCritical,
        ]}
      >
        {Math.round(card.percentage)}% used
      </ThemedText>

      <View style={styles.cardTrack}>
        <View
          style={[
            styles.cardFill,
            { width: `${card.percentage}%` },
            card.isCritical && styles.cardFillCritical,
          ]}
        />
      </View>

      <View style={styles.cardFooter}>
        <ThemedText
          style={[
            styles.cardLeft,
            card.isCritical && styles.cardLeftCritical,
          ]}
        >
          ${formatCurrency(card.remaining)} left
        </ThemedText>
        <ThemedText style={styles.cardLimit}>
          of ${formatCurrency(card.limit)}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: Spacing.four,
    gap: Spacing.one,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardIconGlyph: {
    color: Colors.brandBlue,
    fontSize: 12,
    fontWeight: '700',
  },
  cardStatus: {
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: 5,
  },
  cardStatusNormal: {
    backgroundColor: Colors.brandBlueLight,
  },
  cardStatusCritical: {
    backgroundColor: 'rgba(217, 45, 32, 0.12)',
  },
  cardStatusText: {
    color: Colors.textInverted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  cardStatusTextCritical: {
    color: Colors.destructive,
  },
  cardTitle: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  cardSpent: {
    color: Colors.brandBlue,
    fontSize: 28,
    fontWeight: '700',
    marginTop: Spacing.half,
  },
  cardPercent: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  cardPercentCritical: {
    color: Colors.destructive,
  },
  cardTrack: {
    width: '100%',
    height: 5,
    borderRadius: 999,
    backgroundColor: Colors.neutral,
    overflow: 'hidden',
    marginTop: Spacing.one,
  },
  cardFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: Colors.brandBlue,
  },
  cardFillCritical: {
    backgroundColor: Colors.destructive,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  cardLeft: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  cardLeftCritical: {
    color: Colors.destructive,
  },
  cardLimit: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
});