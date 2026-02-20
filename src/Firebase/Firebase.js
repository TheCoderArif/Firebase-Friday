// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyB7hiISdlKqtuOuA3I6JPHFgHJcS8Yo0",
  authDomain: "fir-friday-61344.firebaseapp.com",
  projectId: "fir-friday-61344",
  storageBucket: "fir-friday-61344.firebasestorage.app",
  messagingSenderId: "943071010716",
  appId: "1:943071010716:web:55394219412f40eff5f259"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);