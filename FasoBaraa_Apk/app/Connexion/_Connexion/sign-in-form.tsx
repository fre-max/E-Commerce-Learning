"use client";
import { Input } from "@/components/ui/input_Aceter";
import { Label } from "@/components/ui/label_Aceter";
import auth from "@/lib/Firebase/Firebase.config";
import { cn } from "@/lib/utils/utils";
import { Connection_Form_type, sign_in_form } from "@/Types/Type";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconBrandGoogle } from "@tabler/icons-react";
import {
  AuthError,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";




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

export default function Sign_in_Form({ className }: { className?: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<sign_in_form>({ resolver: zodResolver(Connection_Form_type) });

  const route = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const submitGoogle = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();

    try {
      console.log('✨ [AUTH] Utilisation de signInWithPopup');
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const idToken = await user.getIdToken();

      console.log('📤 [AUTH] Envoi du token au serveur');

      const res = await fetch("/api/Auth/Connexion", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ idToken }),
      });

      if (res.ok) {
        console.log('✅ [AUTH] Connexion réussie, redirection...');
        toast.success("Vous êtes connecté(e) !");
        route.replace("/");
      } else {
        const errorData = await res.json().catch(() => ({}));
        console.error('❌ [AUTH] Erreur serveur:', errorData);
        toast.error(errorData.error || "Erreur lors de la connexion.");
      }
    } catch (error: any) {
      console.error('❌ [AUTH] Erreur lors de la connexion Google:', error);
      if (error.code !== 'auth/popup-closed-by-user' && error.code !== 'auth/cancelled-popup-request') {
        toast.error("Une erreur est survenue lors de la connexion !");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // sign in with email
  const submit: SubmitHandler<sign_in_form> = async (data) => {
    setIsLoading(true);
    try {
      const result = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.mot_de_passe
      );

      if (result.user) {
        const idToken = await result.user.getIdToken();
        console.log('📤 [AUTH] Envoi du token au serveur (email/password)');

        const res = await fetch("/api/Auth/Connexion", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({ idToken }),
        });

        console.log('📥 [AUTH] Réponse serveur:', {
          status: res.status,
          ok: res.ok
        });

        if (res.ok) {
          console.log('✅ [AUTH] Connexion réussie, redirection...');
          toast.success("Vous êtes connecté(e) !");
          route.replace("/");
        } else {
          try {
            const errorData = await res.json();
            toast.error(errorData.error || "Erreur lors de la connexion serveur.");
          } catch (e) {
            toast.error("Erreur lors de la connexion serveur.");
          }
        }
      }
    } catch (error: any) {
      const er = error as AuthError;
      console.error(er);
      if (
        er.code === "auth/wrong-password" ||
        er.code === "auth/user-not-found" ||
        er.code === "auth/invalid-credential"
      ) {
        toast.error("Email ou mot de passe incorrect.");
      } else if (er.code === "auth/too-many-requests") {
        toast.error(
          "Trop de tentatives infructueuses. Veuillez réessayer plus tard."
        );
      } else {
        toast.error("Une erreur est survenue lors de la connexion.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "shadow-input mx-auto w-full max-w-md  p-4 md:rounded-2xl md:p-8 dark:bg-black border shadow-2xl border-gray-200 bg-black/5",
        className
      )}
    >
      <span>
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          Connectez-vous !
        </h2>
        <div className="flex gap-2 items-center">
          <h4 className="text-black text-sm">Je n'ai pas encore de compte</h4>
          <Link href={"/Inscription"} className="text-blue-600 text-sm">
            S'inscrire
          </Link>
        </div>
      </span>

      <form className="my-8" onSubmit={handleSubmit(submit)}>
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
          {isLoading ? "Chargement..." : "Connexion"}
          <BottomGradient />
        </button>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <div className="flex flex-col space-y-4">
          <button
            type="button"
            onClick={submitGoogle}
            disabled={isLoading}
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626] disabled:opacity-50 disabled:cursor-not-allowed"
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
