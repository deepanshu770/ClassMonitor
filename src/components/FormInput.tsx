import {
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {StyleSheet} from 'react-native-unistyles';
import Icon from '@react-native-vector-icons/material-icons';
import {Pressable} from 'react-native-gesture-handler';
import {PressableEvent} from 'react-native-gesture-handler/lib/typescript/components/Pressable/PressableProps';

interface FormInputProps extends Omit<TextInputProps, 'style'> {
  iconName?: string;
  containerStyle?: ViewStyle;
  textInputStyle?: TextStyle;
  type?: 'text' | 'submit';
  btnTitle?: string;
  onSubmit?: (e: PressableEvent) => void;
}
const FormInput = (props: FormInputProps) => {
  return props.type === 'submit' ? (
    <Pressable
      style={[styles.container, props.containerStyle]}
      onPress={props.onSubmit}>
      <Text style={styles.btnText}>{props.btnTitle}</Text>
    </Pressable>
  ) : (
    <View style={[styles.container, props.containerStyle]}>
      {props.iconName ? (
        //@ts-ignore
        <Icon name={props.iconName} size={35} color={'blue'} />
      ) : null}
      <TextInput
        style={[styles.textInput, props.textInputStyle]}
        placeholderTextColor="grey"
        {...props}
      />
    </View>
  );
};

export default FormInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: 'hidden',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 5,
    color: 'black',
  },
  btnText: {
    fontSize: 20,
    fontWeight: '500',
  },
});
