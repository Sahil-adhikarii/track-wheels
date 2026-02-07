// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCyLLGh9dgTmdY8Ud0FXOV2Zog7NumL17g",
  authDomain: "vehicle-tracking-system-3317b.firebaseapp.com",
  projectId: "vehicle-tracking-system-3317b",
  storageBucket: "vehicle-tracking-system-3317b.firebasestorage.app",
  messagingSenderId: "499925772529",
  appId: "1:499925772529:web:9a05888538699925f42150",
  measurementId: "G-YYMZLGCF4T",
  DATABASE_URL: "https://vehicle-tracking-system-3317b-default-rtdb.firebaseio.com/"

};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); 
