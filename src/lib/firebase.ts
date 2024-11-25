import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBEMh2HBE_pniywi39wGQ_6m1znvQGUk80",
  authDomain: "near-me-8248a.firebaseapp.com",
  projectId: "near-me-8248a",
  storageBucket: "near-me-8248a.firebasestorage.app",
  messagingSenderId: "762542951576",
  appId: "1:762542951576:web:af94bb4e2c8f9ce339d4ed",
  measurementId: "G-8GD13JGPGQ",
  databaseURL: `https://${import.meta.env.VITE_FIREBASE_PROJECT_ID || "near-me-8248a"}.firebasedatabase.app`
} as const;

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
export const analytics = getAnalytics(app);