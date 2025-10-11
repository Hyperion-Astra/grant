// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXGkkT1i6kgChkHPBzbXcm8kRDJEohVHE",
  authDomain: "global-reliefs.firebaseapp.com",
  projectId: "global-reliefs",
  storageBucket: "global-reliefs.firebasestorage.app",
  messagingSenderId: "359498201533",
  appId: "1:359498201533:web:ef35142bcdf68a2f50bad4",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
