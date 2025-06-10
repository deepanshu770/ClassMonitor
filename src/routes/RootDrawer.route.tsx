import React from 'react';
import VisionCamera from '../screens/VisionCamera';
import Auth from './Auth.route';
import Home from '../screens/Home';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from '@react-native-vector-icons/material-icons';

const Tab = createBottomTabNavigator();
type TabIconsProps = {
  focused: boolean;
  color: string;
  size: number;
};
const TabIcons = [
  ({}: TabIconsProps) => <Icon name="house" size={30} />,
  ({}: TabIconsProps) => <Icon name="person" size={30} />,
  ({}: TabIconsProps) => <Icon name="lock-open" size={30} />,
];

const RootDrawer = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        options={{tabBarIcon: TabIcons[0]}}
        name="HOME"
        component={Home}
      />
      <Tab.Screen
        options={{tabBarIcon: TabIcons[1]}}
        name="CAMERA"
        component={VisionCamera}
      />
      <Tab.Screen
        options={{tabBarIcon: TabIcons[2]}}
        name="AUTH"
        component={Auth}
      />
    </Tab.Navigator>
  );
};

export default RootDrawer;
