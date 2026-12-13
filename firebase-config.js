import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC6Nd1Oj2tuRzCAr87WJsnOi4A9XXhdjJ4",
  authDomain: "framma-43a89.firebaseapp.com",
  projectId: "framma-43a89",
  storageBucket: "framma-43a89.firebasestorage.app",
  messagingSenderId: "912950514500",
  appId: "1:912950514500:web:600bf7173f972a75da7d11"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
