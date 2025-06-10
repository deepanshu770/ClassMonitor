
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Register from '../screens/Register';
const AuthStack = createNativeStackNavigator();

const Auth = () => {

  return (
    <AuthStack.Navigator screenOptions={{headerShown:false}}>
      <AuthStack.Screen name="LOGIN" component={Login} />
      <AuthStack.Screen name="REGISTER" component={Register} />
    </AuthStack.Navigator>
  );
};

export default Auth;
