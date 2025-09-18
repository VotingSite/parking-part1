import { initializeApp, getApps } from 'firebase/app';
import { getAuth, browserLocalPersistence, setPersistence, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase web app config provided by user
const firebaseConfig = {
  apiKey: "AIzaSyBO67m3XMA76ykSJAWmeP3povPqkYXImNo",
  authDomain: "parkease-ec218.firebaseapp.com",
  databaseURL: "https://parkease-ec218-default-rtdb.firebaseio.com",
  projectId: "parkease-ec218",
  storageBucket: "parkease-ec218.firebasestorage.app",
  messagingSenderId: "250870244401",
  appId: "1:250870244401:web:1fb4d4e93cdb9bdfb72110",
  measurementId: "G-J4NHCFT61B",
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Ensure sessions persist across refresh
setPersistence(auth, browserLocalPersistence).catch(() => {
  // Ignore persistence errors silently to avoid breaking the app
});

export default app;
