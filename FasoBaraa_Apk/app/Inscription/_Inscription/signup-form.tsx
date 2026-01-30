"use client";
import { Input } from "@/components/ui/input_Aceter";
import { Label } from "@/components/ui/label_Aceter";
import { cn } from "@/lib/utils/utils";
import { Inscript_Form_type, sign_up_form } from "@/Types/Type";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconBrandGoogle } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import React from "react";

import auth from "@/lib/Firebase/Firebase.config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendEmailVerification,
  signInWithPopup,
  updateProfile
} from "firebase/auth";
import { useSearchParams } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

//function Sign_up(){

//: SubmitHandler<sign_up_form>
//}


export default function SignupFormDemo() {
  const searchParams = useSearchParams();
  const referredBy = searchParams.get("ref"); // Capture ?ref=XYZ

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<sign_up_form>({ resolver: zodResolver(Inscript_Form_type) });

  const route = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const Google_Sign = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    provider.addScope("profile");
    provider.addScope("email");

    try {
      console.log('✨ [AUTH] Utilisation de signInWithPopup (inscription)');
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const idToken = await user.getIdToken();

      console.log('📤 [AUTH] Envoi du token au serveur (inscription)');

      const tokken_gestion = await fetch("/api/Auth/Inscription", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ idToken, referredBy }),
      });

      if (tokken_gestion.ok) {
        console.log('✅ [AUTH] Inscription réussie, redirection...');
        toast.success("Vous êtes connecté(e) !");
        route.replace("/");
      } else {
        const errorData = await tokken_gestion.json().catch(() => ({}));
        console.error('❌ [AUTH] Erreur serveur (inscription):', errorData);
        toast.error(errorData.error || "Erreur lors de l'enregistrement serveur.");
      }
    } catch (error: any) {
      console.error('❌ [AUTH] Erreur lors de la connexion Google (inscription):', error);
      switch (error.code) {
        case "auth/popup-closed-by-user":
          toast.error("Fenêtre de connexion fermée avant la fin.");
          break;
        case "auth/cancelled-popup-request":
          toast.error("Veuillez patienter avant de réessayer.");
          break;
        case "auth/account-exists-with-different-credential":
          toast.error("Ce compte existe déjà avec une autre méthode de connexion.");
          break;
        default:
          toast.error("Une erreur est survenue !");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const submit: SubmitHandler<sign_up_form> = async (data) => {
    setIsLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.mot_de_passe
      );
      const user = result.user;

      await updateProfile(user, {
        displayName: `${data.Nom} ${data.Prenom}`,
      });

      await sendEmailVerification(user);

      const idToken = await user.getIdToken();

      console.log('📤 [AUTH] Envoi du token au serveur (email/password - inscription)');

      const tokken_gestion = await fetch("/api/Auth/Inscription", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ idToken, referredBy }),
      });

      console.log('📥 [AUTH] Réponse serveur:', {
        status: tokken_gestion.status,
        ok: tokken_gestion.ok
      });

      if (tokken_gestion.ok) {
        console.log('✅ [AUTH] Inscription réussie, redirection...');
        toast.success("Compte créé ! Veuillez vérifier votre email.", { autoClose: 5000 });
        route.replace("/");
      } else {
        const errorData = await tokken_gestion.json().catch(() => ({}));
        console.error('❌ [AUTH] Erreur serveur:', {
          status: tokken_gestion.status,
          error: errorData
        });
        toast.error(errorData.error || "Erreur lors de la création du compte serveur.");
      }
    } catch (error: any) {
      console.log(error);

      switch (error.code) {
        case "auth/email-already-in-use":
          toast.error("Cette adresse e-mail est déjà utilisée.");
          break;
        case "auth/invalid-email":
          toast.error("Adresse e-mail invalide.");
          break;
        case "auth/weak-password":
          toast.error("Mot de passe trop faible (6 caractères minimum).");
          break;
        case "auth/network-request-failed":
          toast.error("Vérifiez votre connexion Internet.");
          break;
        default:
          toast.error("Une erreur est survenue !");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Bienvenue Sur Faso Bara
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Inscrivez-vous !
      </p>

      <form className="my-8" onSubmit={handleSubmit(submit)}>
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
          <LabelInputContainer>
            <Label htmlFor="Nom">Nom</Label>
            <Input
              {...register("Nom")}
              id="Nom"
              placeholder="Nom"
              type="text"
            />
            <p className="text-red-400 text-xs mt-1">{errors.Nom?.message}</p>
          </LabelInputContainer>
          <LabelInputContainer>
            <Label htmlFor="Prenom">Prenom</Label>
            <Input
              {...register("Prenom")}
              id="Prenom"
              placeholder="Prenom"
              type="text"
            />
            <p className="text-red-400 text-xs mt-1">{errors.Prenom?.message}</p>
          </LabelInputContainer>
        </div>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Adresse Email</Label>
          <Input
            {...register("email")}
            id="email"
            placeholder="Fasobara@fc.com"
            type="email"
          />
          <p className="text-red-400 text-xs mt-1">{errors.email?.message}</p>
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="Mot de Passe">Mot de Passe</Label>
          <Input
            {...register("mot_de_passe")}
            id="Mot de Passe"
            placeholder="••••••••"
            type="password"
          />
          <p className="text-red-400 text-xs mt-1">{errors.mot_de_passe?.message}</p>
        </LabelInputContainer>

        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset] disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Chargement..." : "Inscription"}
          <BottomGradient />
        </button>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <div className="flex flex-col space-y-4">
          <button
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626] disabled:opacity-50 disabled:cursor-not-allowed"
            type="button"
            onClick={Google_Sign}
            disabled={isLoading}
          >
            <IconBrandGoogle className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">
              Google
            </span>
            <BottomGradient />
          </button>
        </div>
      </form>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
