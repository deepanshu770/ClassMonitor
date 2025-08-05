import {Button, Text} from 'react-native';
import React from 'react';
import {StyleSheet} from 'react-native-unistyles';
import {SafeAreaView} from 'react-native-safe-area-context';
import FormInput from '../components/FormInput';
import {StackActions, useNavigation} from '@react-navigation/native';
import {storage, StorageKeys} from '../utils/storage';

const Login = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.main}>
      <Text style={styles.title}>Login</Text>
      <FormInput
        iconName="email"
        placeholder="E-mail"
        containerStyle={styles.input}
        keyboardType="email-address"
      />
      <FormInput
        iconName="key"
        placeholder="Password"
        containerStyle={styles.input}
        secureTextEntry
      />
      <FormInput type="submit" containerStyle={styles.input} btnTitle="Login" />
      <Text style={styles.bottomText}>
        Dont Have Account ?{' '}
        <Text
          onPress={() => {
            navigation.dispatch(StackActions.replace('REGISTER'));
          }}
          style={styles.colorBlue}>
          Sign in
        </Text>
      </Text>
      <Button
        color={'green'}
        title="Add User"
        onPress={() => {
          storage.set(StorageKeys.IS_LOGGEDIN, true);
          storage.set(
            StorageKeys.USER,
            JSON.stringify({
              name: 'Deepanshu',
              scholar_id: '24204031211',
            }),
          );
        }}
      />
      <Button
        color={'red'}
        title="Log Out"
        onPress={() => {
          storage.clearAll();
        }}
      />
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'purple',
    padding: 15,
  },
  input: {
    marginVertical: 12,
  },
  title: {
    fontSize: 40,
    margin: 10,
    fontWeight: '600',
    color: 'white',
  },
  bottomText: {
    color: 'white',
    alignSelf: 'center',
    margin: 20,
  },
  colorBlue: {
    color: 'blue',
  },
});
