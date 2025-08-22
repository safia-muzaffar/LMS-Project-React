// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCgkfrKLKbwzTVLYeRyfNIuwFvQbRXPAH0",
  authDomain: "formwithreduxauth.firebaseapp.com",
  projectId: "formwithreduxauth",
storageBucket: "formwithreduxauth.appspot.com",
  messagingSenderId: "117682156822",
  appId: "1:117682156822:web:4699d21af93eb7e30f4c37"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {auth};
export const db = getFirestore(app);