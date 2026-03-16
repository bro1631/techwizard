// ============================================
// 🔥 Firebase Configuration
// ============================================
// IMPORTANT: Replace these values with YOUR Firebase project config
// Go to Firebase Console > Project Settings > General > Your apps > Web app
// ============================================

const firebaseConfig = {
  apiKey: "AIzaSyAgmIElnZE7j722kM8_ovlIFpYmuU_I7Tk",
  authDomain: "wizard-quiz-38076.firebaseapp.com",
  projectId: "wizard-quiz-38076",
  storageBucket: "wizard-quiz-38076.firebasestorage.app",
  messagingSenderId: "281725894254",
  appId: "1:281725894254:web:1088ab6c4535fd81c8f07f",
  measurementId: "G-9MREVKGFZM"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Admin password (change this for your event)
const ADMIN_PASSWORD = "proctor@2026";

