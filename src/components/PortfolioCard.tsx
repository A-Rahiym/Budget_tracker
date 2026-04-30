import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Colors, Spacing } from "@/constants/theme";

interface PortfolioCardProps {
  title?: string;
  value: number;
  changePercent?: number;
  subtitle?: string;
  onDeposit?: () => void;
  onWithdraw?: () => void;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({
  title = "LIQUID WEALTH PORTFOLIO",
  value,
  changePercent,
  subtitle = "Market valuation as of today",
  onDeposit,
  onWithdraw,
}) => {
  return (
    <View style={styles.card}>
      {/* Top Row */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>

        {changePercent !== undefined && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {changePercent > 0 ? "+" : ""}
              {changePercent}%
            </Text>
          </View>
        )}
      </View>

      {/* Value */}
      <Text style={styles.value}>
        ${value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>{subtitle}</Text>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={onDeposit}>
          <Text style={styles.buttonText}>Deposit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={onWithdraw}>
          <Text style={styles.buttonText}>Withdraw</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PortfolioCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.brandBlue,
    borderRadius: 24,
    padding: Spacing.four,
    
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 4,
  },

  title: {
    color: Colors.textInverted,
    fontSize: 12,
    letterSpacing: 1,
    fontWeight: "600",
    opacity: 0.9,
  },

  badge: {
    backgroundColor: "rgba(39, 174, 96, 0.2)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  badgeText: {
    color: Colors.success,
    fontSize: 12,
    fontWeight: "600",
  },

  value: {
    color: Colors.textInverted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: Spacing.three,
  },

  subtitle: {
    color: Colors.textInverted,
    opacity: 0.7,
    fontSize: 13,
    marginTop: 4,
  },

  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: Spacing.four,
  },

  button: {
    flex: 1,
    backgroundColor: Colors.brandBlueLight,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: Colors.textInverted,
    fontWeight: "600",
    fontSize: 14,
  },
});