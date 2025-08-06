import {View, SafeAreaView, Text, Button} from 'react-native';
import React, {useEffect, useState} from 'react';
import {StyleSheet, UnistylesRuntime} from 'react-native-unistyles';

import {getGreeting} from '../utils/home';
import {storage, StorageKeys} from '../utils/storage';
import {dayOfWeekMap, mockTimetableData} from '../data/timetable';
import ClassCard from '../components/ClassCard';
import {ScrollView} from 'react-native-gesture-handler';

const Home = () => {
  const [user, setUser] = React.useState({name: '', scholar_id: ''});
  useEffect(() => {
    const userJson = storage.getString(StorageKeys.USER);
    if (!userJson) {
      throw new Error('User data now found');
    }
    setUser(JSON.parse(userJson));
  }, []);
  const greeting = getGreeting();
  const [upcomingClasses, setUpcomingClasses] = useState<any[]>([]);
  const [tomorrowsClasses, setTomorrowsClasses] = useState<any[]>([]);
  // const [isLoading, setIsLoading] = useState(true);
  const [tomorrowDay, setTomorrowDay] = useState(1);
  useEffect(() => {
    const now = new Date();
    const currentDay = now.getDay() === 0 ? 7 : now.getDay(); // Sunday is 0, we map it to 7
    const _tomorrowDay = (currentDay % 7) + 1;
    setTomorrowDay(_tomorrowDay - 1);
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;

    // // Find the active timetable
    // const activeTimetable = mockTimetableData.find(tt => tt.isActive);
    // if (!activeTimetable) {
    //   setIsLoading(false);
    //   return;
    // }

    const allEntries = mockTimetableData.schedule_entries;

    // Filter for upcoming classes today
    const upcoming = allEntries
      .filter(
        entry =>
          entry.day_of_week === currentDay && entry.start_time > currentTime,
      )
      .sort((a, b) => a.start_time.localeCompare(b.start_time));

    // Filter for all of tomorrow's classes
    const tomorrow = allEntries
      .filter(entry => entry.day_of_week === _tomorrowDay)
      .sort((a, b) => a.start_time.localeCompare(b.start_time));

    setUpcomingClasses(upcoming);
    setTomorrowsClasses(tomorrow);
    // setIsLoading(false);
  }, []);

  const renderClassList = (classes, title) => {
    if (classes.length === 0) {
      return (
        <View style={styles.dayContainer}>
          <Text style={styles.dayTitle}>{title}</Text>
          <Text style={styles.noClassesText}>No classes scheduled.</Text>
        </View>
      );
    }

    return (
      <View style={styles.dayContainer}>
        <Text style={styles.dayTitle}>{title}</Text>
        {classes.map(entry => (
          <ClassCard key={entry.entry_id} entry={entry} />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Button
        title="Change Theme"
        onPress={() => {
          UnistylesRuntime.setTheme(
            UnistylesRuntime.themeName === 'dark' ? 'light' : 'dark',
          );
        }}
      />
      <Text style={styles.title}>
        {greeting} {'\n'}
        <Text style={styles.username}>{user?.name}</Text>
      </Text>
      <Text style={styles.headerTitle}>Upcoming Classes</Text>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {renderClassList(upcomingClasses, 'Today')}
        {renderClassList(
          tomorrowsClasses,
          `Tomorrow (${dayOfWeekMap[tomorrowDay]})`,
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create(({colors}) => ({
  container: {flex: 1, backgroundColor: colors.background},
  title: {
    padding: 15,
    fontSize: 25,
    fontWeight: '600',
    color: colors.textColorStrong,
  },
  username: {color: colors.primaryBlue},
  dayContainer: {marginBottom: 25},
  dayTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textColorMain,
    marginBottom: 15,
    marginLeft: 5,
  },
  noClassesText: {
    fontSize: 16,
    color: colors.textColorSubtle,
    textAlign: 'center',
    paddingVertical: 20,
    fontStyle: 'italic',
  },
  headerTitle: {
    padding: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderColor,
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textColorMain,
  },
  scrollViewContent: {paddingHorizontal: 15, paddingVertical: 20},
}));
