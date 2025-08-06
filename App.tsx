/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import './src/styles/theme';
import {NavigationContainer} from '@react-navigation/native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
// import Login from './src/screens/Login';
import RootDrawer from './src/routes/RootDrawer.route';
import {useMMKVBoolean} from 'react-native-mmkv';
import {StorageKeys} from './src/utils/storage';
import Auth from './src/routes/Auth.route';
// import firebase from '@react-native-firebase/app';
// firebase.

function App(): React.JSX.Element {
  const [loggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGEDIN);
  return (
    <GestureHandlerRootView>
      <NavigationContainer>
        {loggedIn ? <RootDrawer /> : <Auth />}
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

export default App;
