// AddTestData.jsx
import React, { useEffect } from 'react';
import { db } from './firebase-config';
import { collection, addDoc } from 'firebase/firestore';

function AddTestData() {
  useEffect(() => {
    const addTestData = async () => {
      try {
        const docRef = await addDoc(collection(db, 'testCollection'), {
          name: 'Test Item',
          timestamp: new Date()
        });
        console.log('Document written:', docRef.id);
      } catch (error) {
        console.error('Error adding document:', error);
      }
    };
    addTestData();
  }, []);

  return <div>Uploading test data...</div>;
}

export default AddTestData;
