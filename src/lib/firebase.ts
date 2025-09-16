// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "studio-8223194199-e7d2a",
  appId: "1:234482531940:web:d5dc6b90f9363238b8e971",
  storageBucket: "studio-8223194199-e7d2a.firebasestorage.app",
  apiKey: "AIzaSyD2SP8lg9FCV0vO9VlI-qIseJ7KCGRzZ4U",
  authDomain: "studio-8223194199-e7d2a.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "234482531940",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };
