import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Button,
  ActivityIndicator,
  Alert,
} from 'react-native';

import {
  getFirestore,
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';
import {useNavigation} from '@react-navigation/native';


const db = getFirestore();

const HeaderButton = (onPress: any) => () =>
  (
    <TouchableOpacity style={styles.addButton} onPress={onPress}>
      <Text style={styles.addButtonText}>+ Add New</Text>
    </TouchableOpacity>
  );

// --- Main Admin Screen Component ---
const Class = () => {
  const [classes, setClasses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();

  React.useEffect(() => {
    // Use `setOptions` to update the button that we previously specified
    // Now the button includes an `onPress` handler to update the count
    const onPress = () => setModalVisible(true);
    navigation.setOptions({
      headerRight: HeaderButton(onPress),
    });
  }, [navigation]);
  // State for the "Add Class" form
  const [newClassName, setNewClassName] = useState('');
  const [newClassSession, setNewClassSession] = useState('');
  const [newClassDepartment, setNewClassDepartment] = useState('');
  const [newTimetableId, setNewTimetableId] = useState('');

  // Fetch classes in real-time
  useEffect(() => {
    const classesCollectionRef = collection(db, 'classes');
    const unsubscribe = onSnapshot(
      classesCollectionRef,
      querySnapshot => {
        const fetchedClasses = [];
        querySnapshot.forEach(doc => {
          fetchedClasses.push({id: doc.id, ...doc.data()});
        });
        setClasses(fetchedClasses);
        setIsLoading(false);
      },
      error => {
        console.error('Error fetching classes: ', error);
        setIsLoading(false);
        Alert.alert('Error', 'Could not fetch classes.');
      },
    );

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const handleAddClass = async () => {
    if (!newClassName.trim() || !newClassSession.trim()) {
      Alert.alert('Validation Error', 'Class Name and Session are required.');
      return;
    }

    try {
      // Add the new class document
      const docRef = await addDoc(collection(db, 'classes'), {
        name: newClassName,
        session: newClassSession,
        department: newClassDepartment,
        timetable_id: newTimetableId,
      });

      // Update the document with its own ID as class_id
      await updateDoc(doc(db, 'classes', docRef.id), {
        class_id: docRef.id,
      });

      // Reset form and close modal
      setNewClassName('');
      setNewClassSession('');
      setNewClassDepartment('');
      setNewTimetableId('');
      setModalVisible(false);
      Alert.alert('Success', 'Class added successfully!');
    } catch (error) {
      console.error('Error adding class: ', error);
      Alert.alert('Error', 'Failed to add class.');
    }
  };

  const handleDeleteClass = (classId, className) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete the class "${className}"? This action cannot be undone.`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'classes', classId));
              Alert.alert('Success', 'Class deleted successfully.');
            } catch (error) {
              console.error('Error deleting class: ', error);
              Alert.alert('Error', 'Failed to delete class.');
            }
          },
        },
      ],
    );
  };

  const renderClassItem = ({item}) => (
    <View style={styles.classItem}>
      <View style={styles.classInfo}>
        <Text style={styles.className}>{item.name}</Text>
        <Text style={styles.classDetails}>Session: {item.session}</Text>
        <Text style={styles.classDetails}>
          Timetable ID: {item.timetable_id || 'Not set'}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteClass(item.id, item.name)}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {/* Class List */}
      {isLoading ? (
        <ActivityIndicator
          style={{marginTop: 50}}
          size="large"
          color="#007AFF"
        />
      ) : (
        <FlatList
          data={classes}
          renderItem={renderClassItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No classes found. Add one to get started.
            </Text>
          }
        />
      )}

      {/* Add Class Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Class</Text>
            <TextInput
              style={styles.input}
              placeholder="Class Name (e.g., MCA V Semester)"
              value={newClassName}
              onChangeText={setNewClassName}
            />
            <TextInput
              style={styles.input}
              placeholder="Session (e.g., July 2025)"
              value={newClassSession}
              onChangeText={setNewClassSession}
            />
            <TextInput
              style={styles.input}
              placeholder="Department (Optional)"
              value={newClassDepartment}
              onChangeText={setNewClassDepartment}
            />
            <TextInput
              style={styles.input}
              placeholder="Timetable ID (e.g., TT_MCA_V_2025)"
              value={newTimetableId}
              onChangeText={setNewTimetableId}
            />
            <View style={styles.modalButtons}>
              <Button
                title="Cancel"
                onPress={() => setModalVisible(false)}
                color="#888"
              />
              <Button title="Save Class" onPress={handleAddClass} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F8F9FA'},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  headerTitle: {fontSize: 24, fontWeight: 'bold', color: '#212529'},
  addButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  addButtonText: {color: '#FFF', fontSize: 16, fontWeight: '600'},
  listContainer: {padding: 15},
  classItem: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  classInfo: {flex: 1},
  className: {fontSize: 18, fontWeight: '600', color: '#343A40'},
  classDetails: {fontSize: 14, color: '#6C757D', marginTop: 4},
  deleteButton: {
    backgroundColor: '#DC3545',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteButtonText: {color: '#FFF', fontWeight: 'bold'},
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#6C757D',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'stretch',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
});

export default Class;
