import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import AboutHomeScreen from '../screens/AboutHomeScreen';
import WebViewScreen from '../screens/WebViewScreen';

const ScreenStackNavigator = () => {
  // Screen 은 Web 의 page 단위라고 보자
  // 현재는 Stack 구조로 Screen 구성할 예정
  // Stack 구조의 변수는 관례상 Stack 으로 함
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="About" component={AboutHomeScreen} />
      <Stack.Screen name="WebView" component={WebViewScreen} />
    </Stack.Navigator>
  );
};
export default ScreenStackNavigator;
