import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/header';
const budget = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header/>
      <Text style={styles.text}>Budget</Text>
    </SafeAreaView>
  )
}

export default budget

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
  }
})