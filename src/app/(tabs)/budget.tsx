import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const budget = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Budget</Text>
    </View>
  )
}

export default budget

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