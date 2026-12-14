
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBweXnIsgNorZ6p_jIAscQx5Jc-Hw5cXr8',
  authDomain: 'petsaudedigital-a9c6a.firebaseapp.com',
  projectId: 'petsaudedigital-a9c6a',
  storageBucket: 'petsaudedigital-a9c6a.firebasestorage.app',
  messagingSenderId: '686936715435',
  appId: '1:686936715435:web:4d361b758bbf7f46ccc7ee',
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
