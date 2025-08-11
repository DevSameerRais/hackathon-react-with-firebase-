import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyArTAAMncdH6SpU8WxrJcN21piiSh1pMIM",
  authDomain: "hackathon-3017b.firebaseapp.com",
  projectId: "hackathon-3017b",
  storageBucket: "hackathon-3017b.firebasestorage.app",
  messagingSenderId: "1028128918865",
  appId: "1:1028128918865:web:8a3e4280e3ec24132d5770",
  measurementId: "G-P7EC7G015D"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
