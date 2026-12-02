// import firebase config
import { Platform } from 'react-native';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

// import key from firebase 
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

//firebase init
const isFirstInit = getApps().length === 0;
const app = isFirstInit ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);



// Declare the auth variable.
// It will be initialized depending on the platform.
let auth;

// Check if the application is running on the web platform.
if (Platform.OS === 'web') {

  // On the web, use the standard Firebase Authentication initialization.
  auth = getAuth(app);

// Check if this is the first Firebase initialization on a native platform.
} else if (isFirstInit) {

  // On iOS and Android, initialize Firebase Authentication
  // with AsyncStorage persistence.
  // This allows user sessions to remain active even after
  // the application is closed or restarted.
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });

// If Firebase has already been initialized on a native platform.
} else {

  // Retrieve the existing Firebase Authentication instance
  // to prevent duplicate initialization errors.
  auth = getAuth(app);
}

// Export the Firebase app and authentication instances
// so they can be used throughout the application.
export { app, auth, db };
