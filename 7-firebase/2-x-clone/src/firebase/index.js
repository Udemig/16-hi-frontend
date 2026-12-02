// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "hi-x-71bc4.firebaseapp.com",
  projectId: "hi-x-71bc4",
  storageBucket: "hi-x-71bc4.firebasestorage.app",
  messagingSenderId: "69957381567",
  appId: "1:69957381567:web:ff7620e8f76c5bb510050a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth servisi referansı
export const auth = getAuth(app);

// google sağlayıcısı kurulumu
export const provider = new GoogleAuthProvider();

// firestore veritabanı servisi referansı
export const db = getFirestore(app);

// storage servisinin referansı
export const storage = getStorage(app);
