import {Text} from 'react-native';
import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native-unistyles';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getGreeting} from '../utils/home';
import {storage, StorageKeys} from '../utils/storage';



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

  return (
    <SafeAreaView style={styles.main}>
      <Text style={styles.title}>
        {greeting} {'\n'}
        <Text style={styles.username}>{user?.name}</Text>
      </Text>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: '600',
  },
  username: {color: 'navy'},
});
