import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDEdBzcJu7ZKbpgkj4ZWRNs7pOvyjCXUH0",
    authDomain: "kpss-voice.firebaseapp.com",
    projectId: "kpss-voice",
    storageBucket: "kpss-voice.firebasestorage.app",
    messagingSenderId: "608566810859",
    appId: "1:608566810859:web:876c92ece6d32a8ee0c6ae",
    measurementId: "G-ZG4Q2JLP4K"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);