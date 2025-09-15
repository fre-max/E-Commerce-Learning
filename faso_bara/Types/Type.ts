import z from "zod";

//Temporaire a revoir plus tard
const passwordSchema = z
  .string()
  .min(8, { message: "minLengthErrorMessage" })
  .max(20, { message: "maxLengthErrorMessage" });
//   .refine((password) => /[A-Z]/.test(password), {
//     message: "uppercaseErrorMessage",
//   })
//   .refine((password) => /[a-z]/.test(password), {
//     message: "lowercaseErrorMessage",
//   })
//   .refine((password) => /[0-9]/.test(password), {
//     message: "numberErrorMessage",
//   })
//   .refine((password) => /[!@#$%^&*]/.test(password), {
//     message: "specialCharacterErrorMessage",
//   });

export const Inscript_Form_type = z.object({
  Nom: z.string().min(3).max(10),
  Prenom: z.string().min(3).max(10),
  email: z.email(),
  mot_de_passe: passwordSchema,
});

export const Connection_Form_type = z.object({
  email: z.email(),
  mot_de_passe: passwordSchema,
});

export type sign_up_form = z.infer<typeof Inscript_Form_type>;
export type sign_in_form = z.infer<typeof Connection_Form_type>;
