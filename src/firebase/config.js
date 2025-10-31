// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDWSZe6Nm515k6247LOidsccpRMlr3Z548",
  authDomain: "monkcord1.firebaseapp.com",
  projectId: "monkcord1",
  storageBucket: "monkcord1.firebasestorage.app",
  messagingSenderId: "38540010735",
  appId: "1:38540010735:web:1ad9a4cd349c1bc24a671a",
  measurementId: "G-YVNYZ1ETS3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);