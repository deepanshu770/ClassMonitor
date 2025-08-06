import {View, Text} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StyleSheet} from 'react-native-unistyles';

const Reschedule = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Reschedule</Text>
    </SafeAreaView>
  );
};

export default Reschedule;

const styles = StyleSheet.create(theme=>( {
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));
