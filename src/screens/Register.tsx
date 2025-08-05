import {Text} from 'react-native';
import React from 'react';
import {StyleSheet} from 'react-native-unistyles';
import {SafeAreaView} from 'react-native-safe-area-context';
import FormInput from '../components/FormInput';
import {StackActions, useNavigation} from '@react-navigation/native';

const Register = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.main}>
      <Text style={styles.title}>Register</Text>
      <FormInput
        iconName="person"
        placeholder="Name"
        containerStyle={styles.input}
        keyboardType="ascii-capable"
      />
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
      <FormInput
        iconName="key"
        placeholder="Confirm Password"
        containerStyle={styles.input}
        secureTextEntry
      />
      <FormInput
        type="submit"
        containerStyle={styles.input}
        btnTitle="Register"
      />
      <Text style={styles.bottomText}>
        Already have an account ?{' '}
        <Text
          onPress={() => {
            navigation.dispatch(StackActions.replace('LOGIN'));
          }}
          style={styles.colorBlue}>
          Login
        </Text>
      </Text>
    </SafeAreaView>
  );
};

export default Register;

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
