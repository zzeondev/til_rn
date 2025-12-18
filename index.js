/**
 * @format
 */
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

import 'react-native-gesture-handler'; // 추가된 라이브러리
AppRegistry.registerComponent(appName, () => App);
