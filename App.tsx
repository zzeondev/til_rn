import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import ScreenStackNavigator from './src/navigations/ScreenStackNavigator';

function App() {
  return (
    <NavigationContainer>
      <ScreenStackNavigator />
    </NavigationContainer>
  );
}

export default App;
