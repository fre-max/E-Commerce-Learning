// "use server";
// import auth from "@/Firebase.config";
// import { sign_in_form } from "@/Types/Type";
// import { FirebaseError } from "firebase/app";
// import { signInWithEmailAndPassword } from "firebase/auth";

// export async function connect(form: sign_in_form) {
//   try {
//     const result = await signInWithEmailAndPassword(
//       auth,
//       form.email,
//       form.mot_de_passe
//     );
//     const credential = result.user;
//     return { sucess: true, message: "Vous ete connectez" };
//   } catch (err) {
//     const error = err as FirebaseError;
//     if (error.code === "auth/invalid-email")
//       return { sucess: false, message: "Email Incorrecte" };
//     if (error.code === "auth/wrong-password")
//       return { sucess: false, message: "Mot de passe Incorrecte" };
//     else console.log(error);
//   }
// }
