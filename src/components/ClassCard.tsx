import Icon from '@react-native-vector-icons/material-icons';
import {View, Text} from 'react-native';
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
      <Icon
        style={styles.editIcon}
        onPress={() => onEditPress(entry.entry_id)}
        name="more-vert"
        size={23}
        color={'black'}
      />
    ) : null}
  </View>
);
export default ClassCard;
const styles = StyleSheet.create(theme => ({
  card: {
    backgroundColor: theme.components.card.base.backgroundColor,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: theme.components.card.base.shadowColor,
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
    color: theme.colors.textColorSubtle,
    marginBottom: 8,
  },
  cardSubject: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.textColorMain,
    marginBottom: 6,
  },
  cardLocationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLocation: {
    fontSize: 15,
    color: theme.colors.textColorSubtle,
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
    color: theme.colors.textColorSubtle,

    fontStyle: 'italic',
  },
  cardEntryType: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.textColorSubtle,
    backgroundColor: theme.colors.background,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    overflow: 'hidden',
  },
  editIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 5,
    color:theme.colors.textColorMain,
  },
}));
