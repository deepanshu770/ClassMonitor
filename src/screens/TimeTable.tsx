import React, {useState, useEffect, useRef} from 'react';
import {
  Text,
  View,
  ScrollView,
  StatusBar,
  Dimensions,
  SafeAreaView,
  Pressable,
  Button,
  Alert,
} from 'react-native';
import {StyleSheet} from 'react-native-unistyles';
import Icon from '@react-native-vector-icons/material-icons';
import {mockTimetableData} from '../data/timetable';
import ClassCard from '../components/ClassCard';
import {TrueSheet} from '@lodev09/react-native-true-sheet';
// --- Helper Functions ---

/**
 * Groups schedule entries by day of the week and sorts them by start time.
 * @param {Array} entries - The schedule_entries array from Firestore.
 * @returns {Object} - An object where keys are day numbers (1-7) and values are sorted arrays of entries.
 */
const groupAndSortEntries = entries => {
  const grouped = entries.reduce((acc, entry) => {
    (acc[entry.day_of_week] = acc[entry.day_of_week] || []).push(entry);
    return acc;
  }, {});

  // Sort entries within each day by start time
  for (const day in grouped) {
    grouped[day].sort((a, b) => a.start_time.localeCompare(b.start_time));
  }
  return grouped;
};

const dayOfWeekMap = {
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
  7: 'Sunday',
};

// --- UI Components ---

/**
 * A card component to display a single class/entry.
 * The `color` from the data is used for the left border.
 */

/**
 * The main screen component that renders the entire timetable.
 */
const TimeTable = ({navigation}: any) => {
  const [timetable, setTimetable] = useState(null);
  const sheet = useRef<TrueSheet>(null);
  const rescduleSheet = useRef<TrueSheet>(null);
  const selectedEvent = useRef<any>(null);

  const onPress = (entry_id: string) => {
    selectedEvent.current = mockTimetableData.schedule_entries.find(
      e => e.entry_id === entry_id,
    );
    sheet.current?.present();
  };
  const openRescduleSheet = async () => {
    await sheet.current?.dismiss();
    navigation.navigate('RESCHEDULE', {
      entry_id: selectedEvent.current.entry_id,
    });
  };
  const onEditPress = async () => {
    await sheet.current?.dismiss();
    if (selectedEvent.current?.entry_id) {
      navigation.navigate('EDITTIMETABLE', {
        entry_id: selectedEvent.current.entry_id,
      });
    }
  };
  const cancelClass = async () => {
    await sheet.current?.dismiss();
    Alert.alert(
      selectedEvent.current?.subject_name,
      'Are you sure you want to cancel this class?',
      [
        {
          text: 'Yes',
          style: 'cancel',
          onPress: () => {
            //Cancel Class
          },
        },
        {text: 'No'},
      ],
    );
  };
  useEffect(() => {
    // In a real app, you would fetch data from Firestore here.
    // For this example, we use the mock data.
    const groupedData = groupAndSortEntries(mockTimetableData.schedule_entries);
    setTimetable({
      name: mockTimetableData.name,
      groupedEntries: groupedData,
    });
  }, []);

  if (!timetable) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // We only want to render days that have entries.
  const scheduledDays = Object.keys(timetable.groupedEntries).sort();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Timetable</Text>
          <Text style={styles.headerSubtitle}>{timetable.name}</Text>
        </View>

        <Icon
          style={styles.calenderIcon}
          onPress={() => navigation.navigate('CALENDER')}
          name="calendar-today"
          size={24}
          color={'navy'}
        />
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {scheduledDays.length > 0 ? (
          scheduledDays.map(day => (
            <View key={day} style={styles.dayContainer}>
              <Text style={styles.dayTitle}>{dayOfWeekMap[day]}</Text>
              {timetable.groupedEntries[day].map(entry => (
                <ClassCard
                  key={entry.entry_id}
                  entry={entry}
                  onEditPress={onPress}
                />
              ))}
            </View>
          ))
        ) : (
          <View style={styles.emptyStateContainer}>
            <Text style={styles.emptyStateText}>No classes scheduled.</Text>
          </View>
        )}
      </ScrollView>
      <TrueSheet ref={sheet} sizes={['auto', 'large']} cornerRadius={24}>
        <Pressable style={styles.option} onPress={onEditPress}>
          <Icon name="edit" color={'black'} size={21} />
          <Text style={styles.optionText()}>Edit</Text>
        </Pressable>
        <Pressable onPress={openRescduleSheet} style={styles.option}>
          <Icon name="lock-clock" color={'black'} size={21} />
          <Text style={styles.optionText()}>Re-schedule</Text>
        </Pressable>
        <Pressable style={styles.option} onPress={cancelClass}>
          <Icon name="cancel" color={'red'} size={21} />
          <Text style={styles.optionText('cancel')}>Cancel</Text>
        </Pressable>
        <TrueSheet
          ref={rescduleSheet}
          cornerRadius={24}
          sizes={['medium', 'large']}
        />
      </TrueSheet>
    </SafeAreaView>
  );
};

// --- Styles ---

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: 20,
    paddingBottom: 15,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderColor,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  calenderIcon: {
    padding: 10,
    color: theme.colors.primaryBlue,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.textColorStrong,
  },
  headerSubtitle: {
    fontSize: 16,
    color: theme.colors.textColorSubtle,
    marginTop: 4,
  },
  scrollViewContent: {
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  dayContainer: {
    marginBottom: 25,
  },
  dayTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.textColorSubtle,
    marginBottom: 15,
    marginLeft: 5,
  },

  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Dimensions.get('window').height / 4,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#888',
  },
  option: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: (type?: 'cancel' | 'reschedule') => {
    let color = 'black';
    if (type === 'cancel') {
      color = 'red';
    }
    if (type === 'reschedule') {
      color = 'green';
    }
    return {
      color,
      fontSize: 19,
      marginHorizontal: 10,
      fontWeight: '600',
    };
  },
}));

export default TimeTable;
