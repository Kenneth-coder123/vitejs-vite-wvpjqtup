import { initializeApp } from “firebase/app”;
import { getAuth, GoogleAuthProvider } from “firebase/auth”;
import { getFirestore } from “firebase/firestore”;

const firebaseConfig = {
  apiKey: "AIzaSyCBQM5YXx3UKWn_i-0HGW_UbZdunSD0KvM",
  authDomain: "event-628ec.firebaseapp.com",
  projectId: "event-628ec",
  storageBucket: "event-628ec.firebasestorage.app",
  messagingSenderId: "369205530822",
  appId: "1:369205530822:web:941dd9cf0a2c98225407c7"
};

const app      = initializeApp(firebaseConfig);
export const auth     = getAuth(app);
export const db       = getFirestore(app);
export const provider = new GoogleAuthProvider();

provider.setCustomParameters({ prompt: “select_account” });