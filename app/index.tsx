import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LocalVideoList } from '@/components/LocalVideoList';

export default function HomeScreen() {

  return (
    <SafeAreaView style={styles.container}>
      <LocalVideoList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
