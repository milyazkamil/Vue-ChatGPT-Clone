import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDRnUxnkZP_UpTAiaRtBvDLRoWfol2YEO0",
  authDomain: "vue-chatgpt-clone.firebaseapp.com",
  databaseURL: "https://vue-chatgpt-clone-default-rtdb.firebaseio.com",
  projectId: "vue-chatgpt-clone",
  storageBucket: "vue-chatgpt-clone.firebasestorage.app",
  messagingSenderId: "99390603538",
  appId: "1:99390603538:web:68e209e93317fdae60f3cb"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);