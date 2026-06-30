import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAS3ORQXlT-tnV3_dYYsf7b6Ym0vMt063U",
  authDomain: "ikanlaku-2026.firebaseapp.com",
  projectId: "ikanlaku-2026",
  storageBucket: "ikanlaku-2026.firebasestorage.app",
  messagingSenderId: "541930167354",
  appId: "1:541930167354:web:77510573422bdbc7622903",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;