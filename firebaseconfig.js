// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-storage.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCW_QIPS8VmDGaCabg13nPyN6DnxUd4UEY",
  authDomain: "liberaimpex-80034.firebaseapp.com",
  projectId: "liberaimpex-80034",
  storageBucket: "liberaimpex-80034.firebasestorage.app",
  messagingSenderId: "465449988669",
  appId: "1:465449988669:web:5be953e53bbe6a0a537054",
  measurementId: "G-D7MQD8CZN5"
};

//Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
