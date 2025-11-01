import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAqBEUnEgTKdTxfpd--f0ue0POrG8_3LRw",
  authDomain: "skin-ai-project.firebaseapp.com",
  projectId: "skin-ai-project",
  storageBucket: "skin-ai-project.firebasestorage.app",
  messagingSenderId: "317779840025",
  appId: "1:317779840025:web:3909b31b204327d52f6e88"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
