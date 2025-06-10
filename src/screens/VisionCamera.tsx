import {View, Text, Button, Pressable} from 'react-native';
import React, {useRef} from 'react';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useIsFocused} from '@react-navigation/native';
import {useAppState} from '../hooks/useAppState';
import {StyleSheet} from 'react-native-unistyles';
import {loadTensorflowModel} from 'react-native-fast-tflite';
// import {loadTensorflowModel} from 'react-native-fast-tflite';

const VisionCamera = () => {
  const {hasPermission, requestPermission} = useCameraPermission();

  const device = useCameraDevice('front');
  const isFocused = useIsFocused();
  const appState = useAppState();
  const isActive = isFocused && appState === 'active';
  const cameraRef = useRef<Camera>(null);
  const loadModel = async() => {
    const model = await loadTensorflowModel(
      require('../../assets/model.tflite'),
    );
  
  };
  if (!hasPermission) {
    return (
      <View>
        <Text>No Permission</Text>
        <Button title="Get Permission" onPress={requestPermission} />
        <Button title="Load Model" onPress={loadModel} />
      </View>
    );
  }
  if (device == null) {
    return <Text>No Camera</Text>;
  }
  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.cameraContainer}>
        <Camera
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          photo
          device={device}
          isActive={isActive}
          resizeMode="cover"
        />
      </View>
      <Pressable style={styles.shutter} />
    </SafeAreaView>
  );
};

export default VisionCamera;

const sutterSize = 60;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    backgroundColor: 'black',
  },
  cameraContainer: {
    flex: 1,
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  shutter: {
    borderStyle: 'solid',
    width: sutterSize,
    height: sutterSize,
    borderRadius: sutterSize / 2,
    borderColor: 'white',
    borderWidth: 6,
    bottom: 80,
  },
});
