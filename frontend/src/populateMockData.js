// src/populateMockData.js
import { db } from './firebase-config';
import { collection, addDoc } from 'firebase/firestore';
import { mockUsers } from './mockusers';

async function populateUsers() {
  for (const user of mockUsers) {
    await addDoc(collection(db, 'users'), user);
    console.log('User added:', user.email);
  }
}

populateUsers();
