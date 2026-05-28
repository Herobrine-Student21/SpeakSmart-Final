// Firebase Configuration for SpeakSmart3
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  query, 
  orderBy, 
  limit, 
  getDocs, 
  serverTimestamp, 
  where, 
  addDoc,
  increment,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCy5_jwWk8eumgpdGxP7Z5x7lYdtBySYrM",
  authDomain: "speaksmart3.firebaseapp.com",
  projectId: "speaksmart3",
  storageBucket: "speaksmart3.firebasestorage.app",
  messagingSenderId: "976273587511",
  appId: "1:976273587511:web:34081448fa9c65b3ba2eb2",
  measurementId: "G-HZ9FGBGN0Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// Configure Google Provider for better UX
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

console.log("[SpeakSmart] Firebase initialized with project:", firebaseConfig.projectId);

// Export everything
export { 
  app, 
  auth, 
  db, 
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
  where,
  addDoc,
  increment,
  deleteDoc,
  GoogleAuthProvider
};
