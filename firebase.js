// src/api/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Replace with your Firebase project's client config
const firebaseConfig = {
  apiKey: "AIzaSyCOJgnFZ85WZJ9ROBilXsrCHEGVbunJXSY",
  authDomain: "evbangalore-39b18.firebaseapp.com",
  databaseURL: "https://evbangalore-39b18-default-rtdb.firebaseio.com",
  projectId: "evbangalore-39b18",
  storageBucket: "evbangalore-39b18.firebasestorage.app",
  messagingSenderId: "552686250408",
  appId: "1:552686250408:web:58df0d604d119c06f6959d",
  measurementId: "G-756LZX9227"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app); 