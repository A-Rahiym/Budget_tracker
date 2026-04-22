import { StyleSheet, View, Text } from "react-native";
import React from "react";
import { useColorScheme } from "react-native";
import { Colors } from "@/constants/theme";

const Assets = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Assets</Text>
    </View>
  )
}
export default Assets
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // vertical center
    alignItems: 'center',     // horizontal center
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
  }
})