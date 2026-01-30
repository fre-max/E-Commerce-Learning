"use client";
import Sign_in_Form from "@/app/Connexion/_Connexion/sign-in-form";
import { ReactSVG } from "react-svg";

export default function page() {
  return (
    <div className=" max-w-screen max-h-screen h-screen w-screen relative">
      <ReactSVG
        src="/SVG/Tour.svg"
        className="absolute hidden md:block md:h-1/3 md:w-1/2 lg:h-1/2 lg:w-2/5 xl:w-1/3 right-2 md:right-3 lg:right-5 top-1/2 -translate-y-3/4 fill-transparent stroke-6 stroke-gray-400 opacity-50 md:opacity-50 lg:opacity-50"
      />
      <div className="  min-w-screen min-h-screen flex bg-transparent justify-center items-center">
        <Sign_in_Form className="pt-7 ring-1 rounded-3xl border-2 border-gray-50 bg-transparent" />
      </div>
    </div>
  );
}
