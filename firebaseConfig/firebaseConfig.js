import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCuLU89B5aBTbzLBgU7XSzSjhoVm5UDdL0",
  authDomain: "ifpe-6dd55.firebaseapp.com",
  projectId: "ifpe-6dd55",
  storageBucket: "ifpe-6dd55.appspot.com", // ✅ corrigido
  messagingSenderId: "799679682792",
  appId: "1:799679682792:web:de309a7c3368fb2617d15d"
};

const app = initializeApp(firebaseConfig);

export default app;