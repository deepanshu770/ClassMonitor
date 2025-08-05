import {View, Text, Button, Platform} from 'react-native';
import React, {useRef} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useIsFocused} from '@react-navigation/native';
import {useAppState} from '../hooks/useAppState';
import {StyleSheet} from 'react-native-unistyles';
import {
  BoxedInspireFace,
  CameraRotation,
  DetectMode,
  InspireFace,
} from 'react-native-nitro-inspire-face';
import {
  Camera,
  Templates,
  useCameraDevice,
  useCameraFormat,
  useCameraPermission,
  useFrameProcessor,
} from 'react-native-vision-camera';
import {useResizePlugin} from 'vision-camera-resize-plugin';
import {Skia} from '@shopify/react-native-skia';

InspireFace.launch('Pikachu');
const pixelFormat = Platform.OS === 'ios' ? 'rgb' : 'yuv';
const VisionCamera = () => {
  const {resize} = useResizePlugin();
  const device = useCameraDevice('back');

  const {hasPermission, requestPermission} = useCameraPermission();
  const isFocused = useIsFocused();
  const appState = useAppState();
  const isActive = isFocused && appState === 'active';
  const cameraRef = useRef<Camera>(null);

  const frameProcessor = useFrameProcessor(frame => {
    'worklet';

    const size = 320;
    const frameWidth = frame.height; // 720
    const scaleX = frameWidth / size; // Scale based on processed width
    const cropOffset = (frame.width - frame.height) / 2; // Adjust for cropping

    // Resize frame for processing
    const resized = resize(frame, {
      scale: {
        width: size,
        height: size,
      },
      rotation: '90deg',
      pixelFormat: 'bgr',
      dataType: 'uint8',
      mirror: true,
    });

    // frame.render();
  }, []);

  if (!hasPermission) {
    return (
      <View>
        <Text>No Permission</Text>
        <Button title="Get Permission" onPress={requestPermission} />
      </View>
    );
  }
  if (device == null) {
    return <Text>No Camera</Text>;
  }
  return (
    <SafeAreaView style={styles.main}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device!}
        isActive={isActive}
        frameProcessor={frameProcessor}
        pixelFormat={pixelFormat}
        outputOrientation="device"
        photoQualityBalance="speed"
      />
    </SafeAreaView>
  );
};

export default VisionCamera;

const sutterSize = 60;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    // padding: 10,
    // alignItems: 'center',
    // backgroundColor: 'black',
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
