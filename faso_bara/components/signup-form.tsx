"use client";
import { Input } from "@/components/ui/input_Aceter";
import { Label } from "@/components/ui/label_Aceter";
import { auth, db } from "@/Firebase.config";
import { cn } from "@/lib/utils";
import { Inscript_Form_type, sign_up_form } from "@/Types/Type";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconBrandGoogle } from "@tabler/icons-react";
import { doc, setDoc } from "firebase/firestore";
import { redirect } from "next/navigation";
import React from "react";
import {
  useCreateUserWithEmailAndPassword,
  useSignInWithGoogle,
} from "react-firebase-hooks/auth";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function SignupFormDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<sign_up_form>({ resolver: zodResolver(Inscript_Form_type) });

  const [sign_up, user, loading, err] = useCreateUserWithEmailAndPassword(auth);
  const [googleProvide, googleUser, googleLoading, googleeError] =
    useSignInWithGoogle(auth);

  const submit: SubmitHandler<sign_up_form> = async (data) => {
    const result = await sign_up(data.email, data.mot_de_passe);

    if (result) {
      try {
        const ressult = await setDoc(doc(db, "User", result.user.uid), {
          Nom: data.Nom,
          Prenom: data.Prenom,
          userid: result.user.uid,
          email: data.email,
          mot_de_passe: data.mot_de_passe,
          Ajoute_le: new Date(),
        });
        console.log("creation reussie");
      } catch (e: any) {
        console.log(e.message);
      }
    }
    if (err?.code === "auth/email-already-in-use") {
      toast.error("Cet Email existe déja ");
      console.error("Une erreur est survenue :", ` ${err.code} `);
    }
    if (!err) {
      toast.success(`Vous ete connecté !! `);
      redirect("/");
    } else toast.error("Une erreur c'est produite");
  };

  // const result = await create(data);
  // if (result?.sucess) {
  //   toast.success(result.message, { position: "top-center" });
  //   redirect("/");
  // } else toast.error(result?.message, { position: "top-center" });

  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Bienvenue Sur Faso Bara
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Inscrivez Vous !!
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
            <p className="text-red-400">{errors.Nom?.message}</p>
          </LabelInputContainer>
          <LabelInputContainer>
            <Label htmlFor="Prenom">Prenom</Label>
            <Input
              {...register("Prenom")}
              id="Prenom"
              placeholder="Prenom"
              type="text"
            />
            <p className="text-red-400">{errors.Prenom?.message}</p>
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
          <p className="text-red-400">{errors.email?.message}</p>
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="Mot de Passe">Mot de Passe</Label>
          <Input
            {...register("mot_de_passe")}
            id="Mot de Passe"
            placeholder="••••••••"
            type="password"
          />
          <p className="text-red-400">{errors.mot_de_passe?.message}</p>
        </LabelInputContainer>

        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit"
        >
          Inscription
          <BottomGradient />
        </button>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <div className="flex flex-col space-y-4">
          <button
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
            type="button"
            onClick={() => {
              googleProvide();
            }}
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
