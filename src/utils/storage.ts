import {MMKV} from 'react-native-mmkv';

export const storage = new MMKV();


export const StorageKeys = {
    IS_LOGGEDIN:'isloggedin',
    USER:'user'
}