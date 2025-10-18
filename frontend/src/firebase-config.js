import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCMOpPs7fhBdVwjgDTIZ1ypAW-IBZu1_4g",
  authDomain: "laindain-bf3d3.firebaseapp.com",
  projectId: "laindain-bf3d3",
  storageBucket: "laindain-bf3d3.firebasestorage.app",
  messagingSenderId: "323771431019",
  appId: "1:323771431019:web:fa978f6936373fa3bc592e",
  measurementId: "G-TY32VS34VZ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
