import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';
import { useState } from 'react';
import { useAppStore } from '@/store/AppStore';


export default function AddCategoryScreen() {

  const addCategory = useAppStore(state => state.addCategory);
  const addBudget = useAppStore(state => state.addBudget);
  const categories = useAppStore(state => state.categories);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [amount, setAmount] = useState('');
  const [period, setPeriod] = useState<'weekly'|'monthly'> ('monthly');
  const handleSave = () => {
    if (!name || !amount) return;

    addCategory({
      id: Date.now().toString(),
      name,
      type: 'income',
      isSystemCategory: false,
    });

    addBudget({
      id: Date.now().toString(),
      categoryId: Date.now().toString(),
      limit: parseFloat(amount),
      period: period as 'weekly' | 'monthly',
      startDate: new Date().toISOString(),
    });
    console.log('Category added:', { name, notes, amount, period });
    console.log('Current categories:', categories);
    router.back();
  }
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <ThemedText style={styles.back}>←</ThemedText>
        </Pressable>
        <ThemedText style={styles.title}>New Category</ThemedText>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <ThemedText style={styles.label}>CATEGORY NAME</ThemedText>
          <TextInput
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <ThemedText style={styles.label}>NOTES</ThemedText>
          <TextInput
            placeholder="What was this for?"
            value={notes}
            onChangeText={setNotes}
            style={[styles.input, styles.textarea]}
            multiline
          />
        </View>

        <View style={styles.card}>
          <ThemedText style={styles.label}>CATEGORY BUDGET</ThemedText>
          <TextInput
            placeholder="0.00"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            style={styles.amount}
          />
        </View>
      </View>

      <Pressable style={styles.cta} onPress={handleSave}>
        <ThemedText style={styles.ctaText}>Save Up!</ThemedText>
      </Pressable>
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
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: Spacing.two,
  },
  textarea: {
    height: 100,
    textAlignVertical: 'top',
  },
  amount: {
    fontSize: 40,
    fontWeight: '700',
    color: Colors.brandBlue,
  },
  cta: {
    backgroundColor: Colors.brandBlue,
    margin: Spacing.four,
    padding: Spacing.three,
    borderRadius: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: Colors.textInverted,
    fontWeight: '700',
  },
});