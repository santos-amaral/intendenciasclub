import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBXBgGPYt04y3chzPFuyCE4FweRUWfA0PU",
  authDomain: "intendencias-club.firebaseapp.com",
  projectId: "intendencias-club",
  storageBucket: "intendencias-club.firebasestorage.app",
  messagingSenderId: "574283739168",
  appId: "1:574283739168:web:fddc84bca8d377af320c45"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);