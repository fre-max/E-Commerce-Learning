"use client";
import { Input } from "@/components/ui/input_Aceter";
import { Label } from "@/components/ui/label_Aceter";
import { auth } from "@/Firebase.config";
import { cn } from "@/lib/utils";
import { Connection_Form_type, sign_in_form } from "@/Types/Type";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconBrandGoogle } from "@tabler/icons-react";
import React from "react";
import { useSignInWithEmailAndPassword } from "react-firebase-hooks/auth";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function Sign_in_Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<sign_in_form>({ resolver: zodResolver(Connection_Form_type) });

  const [sign_In, user, loading, error] = useSignInWithEmailAndPassword(auth);

  const submit: SubmitHandler<sign_in_form> = async (data) => {
    const res = await sign_In(data.email, data.mot_de_passe);

    if (error?.code === "auth/invalid-email") {
      toast.error("Email Incorrecte");
      console.error("Une erreur est survenue :", ` ${error.code} `);
    }
    if (error?.code === "auth/wrong-password") {
      toast.error("Mot de passe Incorrecte");
      console.error("Une erreur est survenue :", ` ${error.code} `);
    }
    {
      !error
        ? toast.success(`Vous ete connecté !! `)
        : toast.error("Une erreur c'est produite");
    }
  };
  // const submit: SubmitHandler<sign_in_form> = async (data) => {
  //   const result = await connect(data);
  //   result?.sucess && redirect("/");
  //   {
  //     result?.sucess ? toast.success(result?.message, { position: "top-center" })
  //
  //       : toast.error(result?.message, { position: "top-center" });
  //   }};

  // if (loading) return <div> chargement ....</div>;

  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Connectez Vous !!
      </h2>
      {/* <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Inscrivez Vous !!
      </p> */}

      <form className="my-8" onSubmit={handleSubmit(submit)}>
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
          Connection
          <BottomGradient />
        </button>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <div className="flex flex-col space-y-4">
          <button className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]">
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
