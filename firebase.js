import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBnT3kSdPwrlshz8U0_gafozpQ7xrEqyhw",
  authDomain: "firechat-8e96c.firebaseapp.com",
  projectId: "firechat-8e96c",
  storageBucket: "firechat-8e96c.firebasestorage.app",
  messagingSenderId: "1046517590743",
  appId: "1:1046517590743:web:0f4d64a24bc761f6331e92",
  measurementId: "G-TMEPEPLW8F"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

export { app, auth, db };