import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAHeao53kMcPcRZdCO-OU8ttzB5v0m1vtk",
  authDomain: "loginsignup-3b390.firebaseapp.com",
  projectId: "loginsignup-3b390",
  storageBucket: "loginsignup-3b390.firebasestorage.app",
  messagingSenderId: "593559956109",
  appId: "1:593559956109:web:08e4e381f58e1c82afd0c4",
  measurementId: "G-VES5E2LBTK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app