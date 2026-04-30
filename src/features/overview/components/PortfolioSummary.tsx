import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

type PortfolioSummaryProps = {
  balance: number;
  changePercent: number;
};

export function PortfolioSummary({ balance, changePercent }: PortfolioSummaryProps) {
  const sign = changePercent > 0 ? '+' : '';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <ThemedText style={styles.caption}>LIQUID WEALTH PORTFOLIO</ThemedText>
        <View style={styles.pill}>
          <ThemedText style={styles.pillText}>{`${sign}${changePercent.toFixed(1)}%`}</ThemedText>
        </View>
      </View>

      <ThemedText style={styles.balance}>${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</ThemedText>
      <ThemedText style={styles.subtle}>Market valuation as of today</ThemedText>

      <View style={styles.actions}>
        <Pressable style={styles.button}>
          <ThemedText style={styles.buttonText}>DEPOSIT</ThemedText>
        </Pressable>
        <Pressable style={styles.button}>
          <ThemedText style={styles.buttonText}>WITHDRAW</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.brandBlue,
    borderRadius: 20,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  caption: {
    color: '#AFC2E6',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  pill: {
    backgroundColor: 'rgba(39, 174, 96, 0.2)',
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    margin: Spacing.half,
  },
  pillText: {
    color: Colors.success,
    fontWeight: '700',
    fontSize: 12,
  },
  balance: {
    color: Colors.textInverted,
    fontWeight: '700',
    fontSize: 32,
  },
  subtle: {
    color: '#B8CAE9',
    fontStyle: 'italic',
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  button: {
    flex: 1,
    backgroundColor: Colors.brandBlueLight,
    borderRadius: 12,
    paddingVertical: Spacing.two,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.textInverted,
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.5,
  },
});
