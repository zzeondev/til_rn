import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import ScreenStackNavigator from './src/navigations/ScreenStackNavigator';

function App() {
  return (
    <NavigationContainer>
      <ScreenStackNavigator />
    </NavigationContainer>
  );
}

export default App;
