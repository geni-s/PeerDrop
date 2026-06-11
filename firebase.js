import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCki4kwI0yynningzzMVIUE-VcLH5bRz9w",
  authDomain: "tamatar-4078c.firebaseapp.com",
  projectId: "tamatar-4078c",
  storageBucket: "tamatar-4078c.firebasestorage.app",
  messagingSenderId: "327553724052",
  appId: "1:327553724052:web:b914ae8356a504443dce81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);