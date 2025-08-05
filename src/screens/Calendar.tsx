import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native-unistyles';
import {
  CalendarBody,
  CalendarContainer,
  CalendarHeader,
} from '@howljs/calendar-kit';
import {mockTimetableData} from '../data/timetable';

const mapScheduleToCalendarEvents = (scheduleEntries, referenceDate) => {
  const today = referenceDate;
  const currentDayOfWeek = today.getDay(); // 0=Sunday, 1=Monday, ..., 6=Saturday

  // Calculate the date of the most recent Monday
  const mondayDate = new Date(today);
  const dayOffset = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1; // Adjust for Sunday
  mondayDate.setDate(today.getDate() - dayOffset);

  return scheduleEntries.map(entry => {
    const [startHour, startMinute] = entry.start_time.split(':').map(Number);
    const [endHour, endMinute] = entry.end_time.split(':').map(Number);

    // Calculate the specific date for the event
    const eventDate = new Date(mondayDate);
    eventDate.setDate(mondayDate.getDate() + (entry.day_of_week - 1));

    const startDate = new Date(
      eventDate.setHours(startHour, startMinute, 0, 0),
    );

    const endDate = new Date(eventDate.setHours(endHour, endMinute, 0, 0));

    return {
      id: entry.entry_id,
      title: entry.subject_name,
      start: {dateTime:startDate.toISOString()},
      end:{ dateTime:endDate.toISOString()},
      color: entry.color,
    };
  });
};

const Calendar = () => {
  const [events, setEvents] = useState<any[]>([]);
  useEffect(() => {
    const now = new Date();
    const _events = mapScheduleToCalendarEvents(
      mockTimetableData.schedule_entries,
      now,
    );
    console.log(_events);
    setEvents(_events);
  }, []);
  return (
    <CalendarContainer
    allowPinchToZoom
      numberOfDays={6}
      events={events}>
      <CalendarHeader />
      <CalendarBody />
    </CalendarContainer>
  );
};

export default Calendar;

const styles = StyleSheet.create({});
