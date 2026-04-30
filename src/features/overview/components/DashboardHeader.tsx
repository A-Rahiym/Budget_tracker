import { Image, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

export function DashboardHeader() {
  return (
    <View style={styles.row}>
      <View style={styles.brandWrap}>
        <View style={styles.avatarFrame}>
          <Image source={require('@/assets/images/icon.png')} style={styles.avatar} />
        </View>
        <ThemedText style={styles.brand}>Sovereign.Ledger</ThemedText>
      </View>
      <View style={styles.bell}>
        <ThemedText style={styles.bellGlyph}>◦</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  avatarFrame: {
    width: 28,
    height: 28,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  brand: {
    color: Colors.brandBlue,
    fontWeight: '700',
    fontSize: 23,
    letterSpacing: -0.3,
  },
  bell: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellGlyph: {
    color: Colors.textSecondary,
    fontSize: 18,
    fontWeight: '700',
  },
});
