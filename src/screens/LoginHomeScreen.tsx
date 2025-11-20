import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginHomeScreen = () => {
  return (
    <SafeAreaView style={style.container}>
      <View>
        <Text>Login Home Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'yellow',
  },
});

export default LoginHomeScreen;
