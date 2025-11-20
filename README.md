# 초기 프로젝트 세팅

## 1. tsconfig.json

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "types": ["react-native"],
    "lib": ["es2019"],
    "allowJs": true,
    "jsx": "react-native",
    "noEmit": true,
    "isolatedModules": true,
    "strict": true,
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  },
  "extends": "@react-native/typescript-config",
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["**/node_modules", "**/Pods"]
}
```

## 2. `.eslintrc.js` 설정

```js
module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    '@react-native/no-deep-imports': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
  },
};
```

## 3. 테스트 해보기

### 3.1. `Android Studio` > `More action` > `Virtual Device Manager` 선택

### 3.2. `AVM 실행`

## 4. `리액트 앱` 실행

### 4.1. 청소하기

```bash
cd android

./gradlew clean

cd ..
```

### 4.2. 실행하기

```bash
npx react-native run-android
```

## 5. App.tsx 살펴보기

```tsx
import React from 'react';
import { Text, View } from 'react-native';

const App = () => {
  return (
    <View>
      <Text>안녕하세요.</Text>
    </View>
  );
};

export default App;
```

## 6. 컴포넌트 살펴보기

- https://reactnative.dev/docs/components-and-apis

## 7. 프로젝트 폴더 구성 (일반적)

- `/src` 폴더 생성
- `/src/assets` 폴더 생성
- `/src/utils` 폴더 생성
- `/src/apis` 폴더 생성
- `/src/components` 폴더 생성
- `/src/screens` 폴더 생성 (page 역할)
- `/src/navigations` 폴더 생성 (라우터 역할)

### 7.1. 기본 페이지 생성

- `/src/screens/HomeScreen.tsx` 파일 생성

```tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  return (
    <SafeAreaView style={style.container}>
      <View style={style.title}>
        <Text style={style.text}>Home Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    backgroundColor: 'aqua',
    flex: 1,
  },
  title: {
    backgroundColor: 'orange',
    flex: 0.5,
  },
  text: {
    backgroundColor: 'yellow',
  },
});

export default HomeScreen;
```

- `App.tsx` 에 `HomeScreen` 출력

```tsx
import React from 'react';
import HomeScreen from './src/screens/HomeScreen';

const App = () => {
  return <HomeScreen />;
};

export default App;
```

## 8. 컴포넌트 살펴보기

### 8.1. View

- DIV 태그라고 생각하자
- 웹과는 다르게 div 태그에 직접 글자를 작성할 수 없다.

### 8.2. Text

- https://reactnative.dev/docs/text
- 만약 글자를 입력하면 <Text> 컴포넌트에 배치한다.

### 8.3. Button

- https://reactnative.dev/docs/button
- 버튼 역할을 한다.

```tsx
<Button title="버튼이름" onPress={() => console.log('클릭')} />
```

### 8.4. TextInput

- https://reactnative.dev/docs/textInputon

```tsx
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const [name, setName] = useState('');
  const handleChange = (text: string) => {
    setName(text);
  };

  return (
    <SafeAreaView style={style.container}>
      <View style={style.title}>
        <Text style={style.text}>Home Screen</Text>
        <View>
          <Text>이름 : {name}</Text>
          <Button title="버튼이름" onPress={() => console.log('클릭')} />
          <TextInput
            style={style.input}
            value={name}
            onChangeText={handleChange}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {},
  title: {},
  text: {},
  input: {
    flex: 0.5,
    borderWidth: 2,
    color: '#000',
  },
});

export default HomeScreen;
```

## 9. Screen 이동하기

### 9.1. screen 사전준비

- `/src/screens/HomeScreen.tsx`

```tsx
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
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
```

- `/src/screens/AboutHomeScreen.tsx` 파일 생성

```tsx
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
```

- `/src/screens/LoginHomeScreen.tsx` 파일 생성

```tsx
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
```

### 9.2. npm 설치하기

- https://reactnavigation.org/docs/getting-started/
- https://reactnative.dev/docs/navigation
- [블로그 참조](https://velog.io/@slobber/React-native-navigation-%EC%9D%B4%EC%9A%A9%ED%95%98%EC%97%AC-%EA%B0%9C%EB%B0%9C%ED%95%98%EA%B8%B0)
- npm 의 각 라이브러리 버전을 주의해서 설치

```bash
# Navigation 패키지 설치 (safe-area-context 제외)
npm install @react-navigation/native@6.1.18
npm install @react-navigation/stack@6.4.1
npm install @react-native-masked-view/masked-view@0.3.1
npm install react-native-gesture-handler@2.20.0
npm install react-native-screens@3.34.0
```

### 9.3. 필수 설정

- `/index.js` 수정

```js
/**
 * @format
 */
import 'react-native-gesture-handler'; // 추가된 라이브러리
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
```

### 9.4. `MainActivity.kt 업데이트`

- `/android/app/src/main/java/com/앱명/MainActivity.kt`

```txt
package com.tilapp

// 추가
import android.os.Bundle

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "tilapp"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  // 추가
   override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(null)
  }
}
```

## 10. 라이브러리 알아보기

### 10.1. @react-navigation/native

- React Navigation의 핵심 패키지
- 화면 간 이동(라우팅) 기본 기능 제공
- 웹의 React Router 같은 역할

### 10.2. @react-navigation/stack

- 스택 네비게이션 제공
- 화면을 쌓아올리는 방식 (A → B → C)
- iOS/Android 네이티브 전환 애니메이션
- 뒤로가기 시 이전 화면으로 복귀

### 10.3. @react-native-masked-view/masked-view

- 헤더 애니메이션 효과에 필요
- Stack Navigator의 헤더 전환 효과
- 화면 전환 시 부드러운 시각 효과

### 10.4. react-native-gesture-handler

- 제스처 인식 (스와이프, 드래그 등)
- 뒤로가기 스와이프 제스처
- 네이티브 수준의 터치 성능
- React Native 기본 터치보다 성능 좋음

### 10.5. react-native-screens

- 네이티브 화면 최적화
- 메모리 사용량 감소
- 화면 전환 성능 향상
- iOS/Android 네이티브 스크린 활용

### 10.6. react-native-safe-area-context (이미 설치됨)

- 안전 영역 관리
- 노치, 상태바, 홈 인디케이터 영역 회피
- iPhone X 이상, Android 노치폰 대응

## 11. 적용하기

- `App.tsx` 에 설정

```tsx
import React from 'react';
import { View } from 'react-native';

function App() {
  return <View>App</View>;
}

export default App;
```

### 11.1. Stack 만들기

- 기본 Screen 구조를 생성함
- `/src/navigations/RootkNavigator.tsx`

```tsx
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';

const Stack = createStackNavigator();

export const RootNavitator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: '홈',
            headerStyle: { backgroundColor: '#007AFF' },
            headerTintColor: '#fff',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

### 11.2. App.tsx 에 출력하기

```tsx
import React from 'react';
import { RootNavitator } from './src/navigations/RootNavigator';

function App() {
  return <RootNavitator />;
}

export default App;
```

## 12. `오류 발생 처리`

### 12.1. 단계 1

- 터미널에서 `android 폴더`로 이동

```bash
# Android 폴더로 이동
cd android

# gradle 캐시 정리
./gradlew clean

# 빌드 폴더 삭제
rm -rf app/build
rm -rf app/.cxx
rm -rf build
```

### 12.2. 단계 2

- 터미널에서 `프로젝트 폴더`로 이동

```bash
cd ..
```

### 12.3. 단계 3

```bash
# node_modules와 캐시 삭제
rm -rf node_modules
rm -rf package-lock.json

# 재설치
npm install

```

### 12.4. 단계 4

```bash
# 패키지 재설치
npm uninstall react-native-gesture-handler

#최신 버전으로
npm install react-native-gesture-handler@latest
```

### 12.5. 단계 5

```bash
#최신 버전으로
npm install react-native-screens@latest
```

### 12.6. 단계 6

```bash
# Android 폴더로 이동
cd android

# gradle 캐시 정리
./gradlew clean
```

### 12.7. 단계 7

```bash
cd ..

npx react-native run-android
```
