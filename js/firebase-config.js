// Importações dos SDKs do Firebase via CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Suas credenciais do Console do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBg828spVIzQeZJM3EmmhnSurWv8jn-p1E",
  authDomain: "proj-financeiro.firebaseapp.com",
  projectId: "proj-financeiro",
  storageBucket: "proj-financeiro.firebasestorage.app",
  messagingSenderId: "930621283788",
  appId: "1:930621283788:web:b195ea8f0383ce3e1dd169"
};

// Inicialização do Firebase e Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };