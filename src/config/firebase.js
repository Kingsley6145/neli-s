import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMu_Vx7-K76rHr7qHI0yIYZfdw5cwmiEs",
  authDomain: "neli-s-solution.firebaseapp.com",
  projectId: "neli-s-solution",
  storageBucket: "neli-s-solution.firebasestorage.app",
  messagingSenderId: "363502138527",
  appId: "1:363502138527:web:24027ff8037b505b155eaa",
  measurementId: "G-S380063DK5",
  databaseURL: "https://neli-s-solution-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database
export const db = getDatabase(app);

// Initialize Firebase Auth
export const auth = getAuth(app);

export default app;