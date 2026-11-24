// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAWNndbimqNKkf30dgCfELnTRBVOmoZs9c",
  authDomain: "minox-shop.firebaseapp.com",
  projectId: "minox-shop",
  storageBucket: "minox-shop.firebasestorage.app",
  messagingSenderId: "64691984224",
  appId: "1:64691984224:web:7f95df04a9704b96173005",
  measurementId: "G-TP17W9CT4J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);