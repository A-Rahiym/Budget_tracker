import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

type CategoryItemProps = {
  name: string;
  icon: string;
  isAddNew?: boolean;
  isSelected?: boolean;
  onPress?: () => void;
};

export function CategoryItem({ name, icon, isAddNew = false, isSelected = false, onPress }: CategoryItemProps) {
  return (
    <Pressable style={[styles.item, isSelected && styles.itemSelected, isAddNew && styles.itemAddNew]} onPress={onPress}>
      <View style={[styles.iconWrap, isSelected && styles.iconWrapSelected, isAddNew && styles.iconWrapAddNew]}>
        <ThemedText style={[styles.icon, isSelected && styles.iconSelected, isAddNew && styles.iconAddNew]}>
          {icon}
        </ThemedText>
      </View>
      <ThemedText style={[styles.label, isSelected && styles.labelSelected, isAddNew && styles.labelAddNew]}>
        {name}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    width: 120,
    height: 120,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.one,
  },
  itemSelected: {
    backgroundColor: '#F6F8FF',
  },
  itemAddNew: {
    backgroundColor: '#D7E2FF',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapSelected: {
    backgroundColor: '#EDF2FF',
  },
  iconWrapAddNew: {
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  icon: {
    color: Colors.textSecondary,
    fontSize: 16,
    fontWeight: '700',
  },
  iconSelected: {
    color: Colors.brandBlue,
  },
  iconAddNew: {
    color: Colors.text,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  labelSelected: {
    color: Colors.brandBlue,
    fontWeight: '700',
  },
  labelAddNew: {
    color: Colors.text,
  },
});