
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCp5ef8w11XesAYm9cyiYcqFpNd3gr4RKE",
  authDomain: "aniwatch-5e655.firebaseapp.com",
  projectId: "aniwatch-5e655",
  storageBucket: "aniwatch-5e655.firebasestorage.app",
  messagingSenderId: "621410930399",
  appId: "1:621410930399:web:e862c6f989ce558d21236a",
  measurementId: "G-5N3VHCL1DV"
};

const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();


export { auth, provider, signInWithPopup, app }