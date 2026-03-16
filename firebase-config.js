// ============================================
// 🔥 Firebase Configuration
// ============================================
// IMPORTANT: Replace these values with YOUR Firebase project config
// Go to Firebase Console > Project Settings > General > Your apps > Web app
// ============================================

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Admin password (change this for your event)
const ADMIN_PASSWORD = "proctor@2026";
