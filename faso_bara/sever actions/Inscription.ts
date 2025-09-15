// "use server";
// import { default as auth } from "@/Firebase.config";
// import { sign_up_form } from "@/Types/Type";
// import { FirebaseError } from "firebase/app";
// import {
//   createUserWithEmailAndPassword,
//   getAuth,
//   getRedirectResult,
//   GoogleAuthProvider,
//   signInWithRedirect,
// } from "firebase/auth";

// //function creation with email & password
// export const create = async (data: sign_up_form) => {
//   try {
//     const userCredential = await createUserWithEmailAndPassword(
//       auth,
//       data.email,
//       data.mot_de_passe
//     );
//     const user = userCredential.user;
//     return { sucess: true, message: "Compte créé avec sucess !!" };
//   } catch (err: any) {
//     const error = err as FirebaseError;
//     if (error.code === "auth/email-already-in-use")
//       return { sucess: false, message: "Cet Email existe déja !!" };
//     else {
//       console.log("error", error.message);
//     }
//   }
// };

// //function google provider
// export async function GoogleProvide() {

//   const provider = new GoogleAuthProvider();
//   provider.addScope("profile");
//   provider.addScope("email");

//   try {
//     await signInWithRedirect(auth, provider);
//     const result = await getRedirectResult(auth);

//     const user = result?.user;
//     return { success: true, message: "Compte créé avec sucess !!" };
//   } catch (error) {
//     const erreur = error as FirebaseError;
//     if (erreur.code === "auth/email-already-in-use")
//       return { success: false, message: "Cet Email existe déja !!" };
//     else return console.log(erreur.message);
//   }
// }
