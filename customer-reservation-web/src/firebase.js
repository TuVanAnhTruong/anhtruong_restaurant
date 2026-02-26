// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyCA7UchRBEWrHkyZkxDXd1XCIv8TJuzMt4",
//   authDomain: "datban-040405.firebaseapp.com",
//   projectId: "datban-040405",
//   storageBucket: "datban-040405.firebasestorage.app",
//   messagingSenderId: "757077383728",
//   appId: "1:757077383728:web:a862fb749e0186d4d76bf5",
//   measurementId: "G-WPCK3SFECN",
// };

// // Init Firebase
// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCA7UchRBEWrHkyZkxDXd1XCIv8TJuzMt4",
  authDomain: "datban-040405.firebaseapp.com",
  projectId: "datban-040405",
  storageBucket: "datban-040405.firebasestorage.app",
  messagingSenderId: "757077383728",
  appId: "1:757077383728:web:a862fb749e0186d4d76bf5",
  measurementId: "G-WPCK3SFECN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { RecaptchaVerifier, signInWithPhoneNumber };
