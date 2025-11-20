import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  return (
    <SafeAreaView style={style.container}>
      <View>
        <Text>Home Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'aqua',
  },
});

export default HomeScreen;
