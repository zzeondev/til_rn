import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutHomeScreen = () => {
  return (
    <SafeAreaView style={style.container}>
      <View>
        <Text>About Home Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'orange',
  },
});

export default AboutHomeScreen;
