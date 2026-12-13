import {
  initializeApp,
  getApp,
  getApps,
} from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyA3ELpavFgfz5mPDo6XB7ba2iJUjt9E--w",
  authDomain: "fittrackmobilapp.firebaseapp.com",
  projectId: "fittrackmobilapp",
  storageBucket: "fittrackmobilapp.firebasestorage.app",
  messagingSenderId: "213411746970",
  appId: "1:213411746970:web:27844c1d822c71319e3b23",
  measurementId: "G-L58F682SCX"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };