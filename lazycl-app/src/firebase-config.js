// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCmmMlxHlHbagocYN6w9VYF-gtDT6u5YL0",
  authDomain: "lazycl.firebaseapp.com",
  projectId: "lazycl",
  storageBucket: "lazycl.appspot.com",
  messagingSenderId: "1064002362545",
  appId: "1:1064002362545:web:6c2c837aba303a16805690",
  measurementId: "G-R1KTGX91T0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);