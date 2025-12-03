// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQSVbjaBgWDXY14QI8RME7mTeclFzFVkI",
  authDomain: "vb-short.firebaseapp.com",
  projectId: "vb-short",
  storageBucket: "vb-short.firebasestorage.app",
  messagingSenderId: "1050898629550",
  appId: "1:1050898629550:web:0ee4ede1a5ddaaddefbe3f",
  measurementId: "G-ZCL8YDPWVZ"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
let analytics;
try {
  // analytics requires a browser environment; guard to avoid errors in SSR/tests
  analytics = getAnalytics(firebaseApp);
} catch (e) {
  // When not available (e.g. during SSR or in non-browser env), just warn and continue
  // This keeps initialization safe when running dev tooling or tests.
  // eslint-disable-next-line no-console
  console.warn('Firebase analytics not initialized:', e && e.message ? e.message : e);
}

export { firebaseApp, analytics };
