import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing, MaxContentWidth } from '@/constants/theme';

const categories = [
  { id: '1', name: 'Utilities', amount: 150, left: 100, critical: true },
  { id: '2', name: 'Entertainment', amount: 200, left: 100 },
  { id: '3', name: 'Groceries', amount: 250, left: 75 },
  { id: '4', name: 'Transportation', amount: 100, left: 50, critical: true },
  { id: '5', name: 'Health & Fitness', amount: 120, left: 30 },
  { id: '6', name: 'Clothing', amount: 180, left: 60 },
];

export default function CategoriesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <ThemedText style={styles.back}>←</ThemedText>
        </Pressable>
        <ThemedText style={styles.title}>Categories</ThemedText>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {categories.map(cat => {
          const percentage = ((cat.amount - cat.left) / cat.amount) * 100;

          return (
            <View key={cat.id} style={styles.card}>
              <ThemedText style={styles.name}>{cat.name}</ThemedText>

              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${percentage}%` },
                    cat.critical && styles.fillCritical,
                  ]}
                />
              </View>

              <View style={styles.row}>
                <ThemedText style={styles.amount}>${cat.amount}</ThemedText>
                <ThemedText
                  style={[
                    styles.left,
                    cat.critical && styles.leftCritical,
                  ]}
                >
                  ${cat.left} LEFT
                </ThemedText>
              </View>
            </View>
          );
        })}

        <Pressable
          style={styles.create}
          onPress={() => router.push('/budget/add-category')}
        >
          <ThemedText style={styles.createText}>
            + Create New Category
          </ThemedText>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.four,
  },
  back: {
    fontSize: 20,
    color: Colors.text,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  content: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  name: {
    fontWeight: '600',
    fontSize: 14,
  },
  track: {
    height: 6,
    borderRadius: 999,
    backgroundColor: Colors.neutral,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.brandBlue,
  },
  fillCritical: {
    backgroundColor: Colors.destructive,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.brandBlue,
  },
  left: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  leftCritical: {
    color: Colors.destructive,
  },
  create: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.brandBlue,
    borderRadius: 20,
    padding: Spacing.four,
    alignItems: 'center',
  },
  createText: {
    fontWeight: '600',
  },
});