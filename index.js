/**
 * @format
 */
import 'react-native-gesture-handler'; // 추가된 라이브러리
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
