import { db } from './firebase-config';
import { collection, addDoc } from 'firebase/firestore';

const AddTestUser = async () => {
  await addDoc(collection(db, "users"), {
    name: "Test User",
    email: "test@lain-dain.com"
  });
  console.log("User inserted!");
};

AddTestUser();
