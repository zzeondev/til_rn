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

### 10.0. 수업용 github 주소

- 세팅은 반드시 위의 과정으로 해야 버전오류가 없음
- https://github.com/devgreact/til-rna-app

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
```

### 11.3. 필수 설정

- `/index.js` 수정

```js
/**
 * @format
 */
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

import 'react-native-gesture-handler'; // 추가된 라이브러리
AppRegistry.registerComponent(appName, () => App);
```

## 12. `오류 발생 처리`

- `Metoro Cli` 닫고 실행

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

## 13. Stack 이동하기

- `/src/screens/HomeScreen.tsx` 추가

```tsx
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }: { navigation: any }) => {
  return (
    <SafeAreaView style={style.container}>
      <View>
        <Text>Home Screen</Text>
        <Button
          title={'About 이동'}
          onPress={() => navigation.navigate('About')}
        />
        <Button
          title={'WebView 이동'}
          onPress={() => navigation.navigate('WebView')}
        />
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

## 14. Webview 적용하기

### 14.1. 설치

```bash
npm install react-native-webview
```

```bash
cd android
./gradlew clean
```

```bash
cd..
```

### 14.2. 에스트용 React/Next 웹 프로젝트 생성

```bash
npm create vite@latest .
```

- 프로젝트 실행 후 주소를 `http://192.168.0.번호:5173`
- `/vite.config.js` 업데이트

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // ← 외부 접근 허용
    port: 5173, // ← 원하는 포트
  },
});
```

### 14.3. WebView 에 웹 화면 출력시키기

- `/src/screens/WebViewScreen.tsx` 업데이트

```tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

const WebViewScreen = () => {
  // 보여줄 웹 주소
  //   const webUrl = 'https://project-ara.vercel.app';
  const webUrl = 'http://192.168.0.33:5173';

  return (
    <SafeAreaView style={style.container}>
      <WebView source={{ uri: webUrl }} />
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'yellowgreen',
  },
});

export default WebViewScreen;
```

### 14.4. 로딩 인디케이터 적용하기

```tsx
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

const WebViewScreen = () => {
  // 보여줄 웹 주소
  // const webUrl = 'https://project-ara.vercel.app';
  const webUrl = 'http://192.168.0.33:5173';

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        style={styles.webview}
        source={{ uri: webUrl }} // webview 에 보여줄 주소
        startInLoadingState={true} // webview 로딩 인디케이터 표시
        // 로딩 중일 때 보여줄 내용
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0000ff" />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// css
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});

export default WebViewScreen;
```

## 15. `WebView` 와 `JS` 연동

### 15.1. 웹서비스 사이트

- Next.js , React 프로젝트 코드 예제

```tsx
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  // 전달받은 메시지 확인용 state
  const [message, setMessage] = useState('');

  // Native 로 메시지 보내기
  // 시간을 메시지로 보냄
  const handleTime = () => {
    (window as any).ReactNativeWebView?.postMessage(new Date().toISOString());
  };
  // "INIT_DATA"을 메시지로 보냄
  const handleCount = () => {
    (window as any).ReactNativeWebView?.postMessage('INIT_DATA');
  };

  // 메시지를 받아들이는 리액트, 또는 Next 컨텐츠 컴포넌트
  const handleMessage = (event: MessageEvent) => {
    try {
      // 메세지로 전달된 원본 데이터
      const rawData = event.data;

      // 타입 체크
      const data = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
      if (!data) {
        return;
      }

      // 전달된 data 는  type 과 payload 속성이 존재함
      // type 의 단어들은 알아서 규칙을 정하면 됨
      if (data.type === 'INIT_DATA') {
        setMessage(`${data.payload.message}`);
      } else if (data.type === 'UPDATE_COUNT') {
        setMessage(`UPDATE : ${data.payload.count}`);
      }
    } catch (error) {
      console.log('메시지 파싱 에러 : ', error);
      setMessage(`ERROR : ${error}`);
    }
  };

  // 화면에 보이면 addEventListener 로 이벤트 핸들러 등록
  useEffect(() => {
    window.addEventListener('message', handleMessage);

    // 클린업 함수 : 화면에서 사라지면 이벤트 핸들러는 해제해주셔야 합니다.
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <div>
      <div>전달받은 메세지 : {message}</div>
      <div className="flex flex-col gap-5 justify-between">
        <button className="border" onClick={handleTime}>
          날짜 보내기
        </button>
        <button className="border" onClick={handleCount}>
          Count 초기화 보내기
        </button>
      </div>
    </div>
  );
}

export default App;
```

### 15.2. React Native 적용

```tsx
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

const WebViewScreen = () => {
  // 보여줄 웹 주소
  //   const webUrl = 'https://project-ara.vercel.app';
  const webUrl = 'http://192.168.0.33:5173';

  // WebView 의 url 에 있는 페이지가 모두 로딩이 되었는지 체크
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  // 어떤 WebView를 대상으로 메시지 체크를 할 것인가?
  const webViewRef = useRef<WebView>(null);
  // count state 관련
  const [count, setCount] = useState<number>(0);
  // 전달 받은 message 관련
  const [message, setMessage] = useState<string>('');

  // 웹 뷰로 데이터를 보내는 함수
  const sendDataWeb = (data: any) => {
    const messageData = JSON.stringify(data);
    webViewRef.current?.injectJavaScript(`
      window.postMessage('${messageData}', '*');
      true;
    `);
  };

  // 웹 뷰로 부터 데이터를 받는 함수
  const onMessage = (event: any) => {
    const data = event.nativeEvent.data;
    console.log(data);

    if (data === 'load') {
      setIsLoaded(true);
      // 모두 준비가 되었으니 Webview 로 메시지를 보내준다.
      sendDataWeb({ type: 'INIT_DATA', payload: { message: 'Hellow Next!' } });
      return;
    }
    // Webview 에서 INIT_DATA 글자가 전송된 경우
    if (data === 'INIT_DATA') {
      setCount(0);
      return;
    }
    // 날짜가 전송된 경우
    setMessage(data);
  };

  // 버튼 클릭시 count 값을 1 올려주고, 데이터 전송
  const handleButtonClick = () => {
    const temp = count + 1;
    setCount(temp);
    // Webview 로 전송
    sendDataWeb({ type: 'UPDATE_COUNT', payload: { count: temp } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        ref={webViewRef}
        onMessage={onMessage}
        injectedJavaScript={`
            window.ReactNativeWebView.postMessage('load');
            window.addEventListener('message', function(event){
                try {
                    const data = JSON.parse(event.data);
                    if(data.type === 'UPDATE_COUNT' ) {
                        // 웹페이지에서 카운트 데이터 처리
                        console.log('Count updated : ', data.payload.count)
                    }
                } catch (e) { 
                 console.log(e)
                }
            });
            true;
        `}
        style={styles.webview}
        source={{ uri: webUrl }} // webview 에 보여줄 주소
        startInLoadingState={true} // webview 로딩 인디케이터 표시
        // 로딩 중일 때 보여줄 내용
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0000ff" />
          </View>
        )}
      />
      <View style={styles.messageContainer}>
        <Text>{message}</Text>
      </View>
      <View style={styles.control}>
        <TouchableOpacity
          style={styles.roundButton}
          onPress={handleButtonClick}
        >
          <Text style={styles.buttonTxt}>{count}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// css
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  messageContainer: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    zIndex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 5,
  },
  control: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 1,
  },
  roundButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTxt: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default WebViewScreen;
```
