import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TimeTable from '../screens/TimeTable';
import EditTimeTable from '../screens/EditTimeTable';
import Calendar from '../screens/Calendar';
import Reschedule from '../screens/Reschedule';

const Stack = createNativeStackNavigator();
const TimeTableStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="TIMETABLE" component={TimeTable} />
      <Stack.Screen name="EDITTIMETABLE" component={EditTimeTable} />
      <Stack.Screen name="RESCHEDULE" component={Reschedule} />
      <Stack.Screen name="CALENDER" component={Calendar} />
    </Stack.Navigator>
  );
};

export default TimeTableStack;
