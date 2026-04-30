import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

const ACTIONS = ['⎘', '✎', '⊞', '⇄'];

export function QuickActions() {
  return (
    <View style={styles.wrap}>
      {ACTIONS.map((icon, index) => (
        <Pressable
          key={`${icon}-${index}`}
          style={[styles.item, index >= 2 && styles.itemSuccess]}>
          <ThemedText style={[styles.icon, index >= 2 && styles.iconSuccess]}>{icon}</ThemedText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.three,
  },
  item: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemSuccess: {
    backgroundColor: 'rgba(39, 174, 96, 0.12)',
  },
  icon: {
    fontSize: 16,
    color: Colors.brandBlue,
    fontWeight: '700',
  },
  iconSuccess: {
    color: Colors.success,
  },
});
