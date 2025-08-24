// src/services/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyB-6molk0VoQ0VqYtGRBL9dRQIbT-bMMQ8',
//   authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'reels-54120',
  storageBucket: 'reels-54120.firebasestorage.app',
  messagingSenderId: '754658941617',
  appId: '1:754658941617:android:1ca053ddcf95e2e6f82090',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
