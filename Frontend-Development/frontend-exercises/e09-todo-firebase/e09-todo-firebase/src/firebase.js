import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBZA0lAtPUb-6x3NBiJ0d0IjgpLkCbFTEQ",
  authDomain: "e09-todo-firebase-ec9de.firebaseapp.com",
  projectId: "e09-todo-firebase-ec9de",
  storageBucket: "e09-todo-firebase-ec9de.firebasestorage.app",
  messagingSenderId: "188067163972",
  appId: "1:188067163972:web:e7ce3a02a3515e9dacb111",
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
