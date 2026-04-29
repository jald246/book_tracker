// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJSePjTrajeuGDeOccMk-_fD456yFOOBg",
  authDomain: "book-tracker-21c3f.firebaseapp.com",
  projectId: "book-tracker-21c3f",
  storageBucket: "book-tracker-21c3f.firebasestorage.app",
  messagingSenderId: "6031653320",
  appId: "1:6031653320:web:56cd3466093333511968fd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app)

export { app, db, auth}