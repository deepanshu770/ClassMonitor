import {View, Text} from 'react-native';
import React, {useEffect} from 'react';
import {mockTimetableData} from '../data/timetable';
import FormInput from '../components/FormInput';
import {lightenColor} from '../utils/color';
import {StyleSheet} from 'react-native-unistyles';
type TimeTableEntryType = {
  entry_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  location: string;
  entry_type: string;
  subject_id: string;
  subject_name: string;
  subject_code: string;
  color: string;
  instructor: string;
};

const EditTimeTable = ({route}: any) => {
  const [entry, setEntry] = React.useState<TimeTableEntryType>({
    entry_id: '',
    day_of_week: 1,
    start_time: '',
    end_time: '',
    location: '',
    entry_type: '',
    subject_id: '',
    subject_name: '',
    subject_code: '',
    color: '',
    instructor: '',
  });
  const [backgroundColor, setBackgroundColor] = React.useState('#ffffff');
  useEffect(() => {
    const foundEntry = mockTimetableData.schedule_entries.find(
      e => e.entry_id === route?.params?.entry_id,
    );
    if (foundEntry) {
      setEntry(foundEntry);
      setBackgroundColor(lightenColor(foundEntry.color, 50));
    }
  }, [route?.params?.entry_id]);
  return (
    <View
      style={styles.container(backgroundColor)}>
      <Text>{JSON.stringify(entry)}</Text>
      {Object.entries(entry).map(e => (
        <FormInput placeholder={e[0]} />
      ))}
    </View>
  );
};

export default EditTimeTable;

const styles = StyleSheet.create({
  container: (backgroundColor: string) => ({
    flex: 1,
    backgroundColor,
  }),
});
