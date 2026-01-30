// import admin from "firebase-admin";
// // lib/firebaseAdmin.ts

// if (!admin.apps.length) {
//   admin.initializeApp({
//     credential: admin.credential.cert({
//       projectId: process.env.bara_Id,
//       clientEmail: process.env.bara_client_email,
//       privateKey: process.env.bara_api,
//     }),
//   });
// }

// export default admin;

// lib/fireadmin.ts
import { cert, getApps, initializeApp ,} from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";


const serviceAccount = JSON.parse(
  process.env.PROJET_ADMIN_KEY as string
);

const app = !getApps().length
  ? initializeApp({
      credential: cert(serviceAccount),
    })
  : getApps()[0];

const admin = {
  auth: () => getAuth(app),
  firestore: () => getFirestore(app),
  storage : ()=> getStorage(app)
};

export default admin;


