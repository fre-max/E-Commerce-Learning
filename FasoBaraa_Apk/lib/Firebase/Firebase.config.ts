import { getAuth } from 'firebase/auth';
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
// apiKey: process.env.bara_api,
//   authDomain: process.env.bara_Domain,
//   projectId: process.env.bara_Id,
//   storageBucket: process.env.bara_storage,
//   messagingSenderId: process.env.bara_messagingSenderId,
//   appId: process.env.bara_appId,
//   measurementId: process.env.bara_measurementId
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // const analytics = getAnalytics(app);
// export const auth = getAuth(app);
// export const db = getFirestore(app);


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {


//   apiKey: "AIzaSyD6p-IhPWmtoW2bKDhQYt1Ycyd7pkN2OsU",
//   authDomain: process.env.bara_Domain,
//   projectId: process.env.bara_Id,
//   storageBucket: process.env.bara_storage,
//   messagingSenderId: process.env.bara_messagingSenderId,
//   appId: process.env.bara_appId,
//   measurementId: process.env.bara_measurementId
// };

const firebaseConfig = {
  apiKey: "AIzaSyD6p-IhPWmtoW2bKDhQYt1Ycyd7pkN2OsU",
  authDomain: "faso-bara-5337a.firebaseapp.com",
  projectId: "faso-bara-5337a",
  storageBucket: "faso-bara-5337a.firebasestorage.app",
  messagingSenderId: "576975846874",
  appId: "1:576975846874:web:37a53de355b42550b894e3",
  measurementId: "G-EG6H44R5Z7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
// const analytics = getAnalytics(app);
