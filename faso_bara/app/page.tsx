import { ImageUploadDemo } from "@/components/Upload";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex gap-3 ">
      <p className="text-black text-xl">Welcome to this plateform</p>
      <button className="ring-1">
        <Link href={"/Inscription"} className="text-black text-md">
          Inscription
        </Link>
      </button>
      <button>
        <Link href={"/Connexion"} className="text-black text-md">
          Connexion
        </Link>
      </button>
      <ImageUploadDemo />
    </div>
  );
}
