import Icon from '@react-native-vector-icons/material-icons';
import {View, Text, Pressable} from 'react-native';
import {StyleSheet} from 'react-native-unistyles';

const ClassCard = ({entry, onEditPress}: any) => (
  <View style={styles.card}>
    <View style={[styles.cardContent, {borderLeftColor: entry.color}]}>
      <Text
        style={
          styles.cardTime
        }>{`${entry.start_time} - ${entry.end_time}`}</Text>
      <Text style={styles.cardSubject}>{entry.subject_name}</Text>
      <View style={styles.cardLocationBox}>
        <Icon name="location-on" size={16} color={'#eb3b3b'} />
        <Text style={styles.cardLocation}>{entry.location}</Text>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.cardInstructor}>{entry.instructor}</Text>
        <Text style={styles.cardEntryType}>{entry.entry_type}</Text>
      </View>
    </View>
    {onEditPress ? (
      <Pressable
        style={styles.editIcon}
        onPress={() => onEditPress(entry.entry_id)}>
        <Icon name="more-vert" size={20} color={'black'} />
      </Pressable>
    ) : null}
  </View>
);
export default ClassCard;
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardContent: {
    padding: 15,
    flex: 1,
    borderLeftWidth: 8,
  },

  cardTime: {
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
    marginBottom: 8,
  },
  cardSubject: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  cardLocationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLocation: {
    fontSize: 15,
    color: '#666',
    marginHorizontal: 5,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  cardInstructor: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
  },
  cardEntryType: {
    fontSize: 13,
    fontWeight: '500',
    color: '#444',
    backgroundColor: '#f0f0f0',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    overflow: 'hidden',
  },
  editIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
});
