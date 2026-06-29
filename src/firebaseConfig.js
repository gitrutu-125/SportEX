// src/firebaseConfig.js

// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
//import { db } from "../firebaseConfig";

// Optional: analytics (you can keep or remove)
import { getAnalytics } from "firebase/analytics";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrvNJIlKn335zlROyXrnjG1rFaqm21cm4",
  authDomain: "sportshub-30e40.firebaseapp.com",
  projectId: "sportshub-30e40",
  storageBucket: "sportshub-30e40.firebasestorage.app",
  messagingSenderId: "414987853884",
  appId: "1:414987853884:web:bf120f80709e8837b9e339",
  measurementId: "G-BXBN0G1GS0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Optional: initialize analytics if needed
//export const analytics = getAnalytics(app);
