import { StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';

type TrendBarProps = {
  height: number;
};

export function TrendBar({ height }: TrendBarProps) {
  return <View style={[styles.bar, { height }]} />;
}

const styles = StyleSheet.create({
  bar: {
    width: 7,
    borderRadius: 7,
    backgroundColor: Colors.brandBlue,
  },
});
