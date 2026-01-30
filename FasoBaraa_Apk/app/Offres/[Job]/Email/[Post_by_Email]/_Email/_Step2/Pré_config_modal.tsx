import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/utils";
import { Document, useDocumentStore } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { FileText, Plus, X } from "lucide-react";
import Link from "next/link";
import { ReactSVG } from "react-svg";

const images = [
  {
    src: "https://images.unsplash.com/photo-1504051771394-dd2e66b2e08f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGdpcmx8ZW58MHx8MHx8fDA%3D",
    alt: "Professional portrait of a woman",
  },
];

export function Selecteur({
  className,
  setter,
}: {
  setter?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        " border-2 p-7 group cursor-pointer rounded-2xl min-w-5xl border-dashed w-full h-full bg-gray-100 transition-colors duration-200  border-gray-300 flex hover:bg-blue-100  hover:border-blue-300",
        className
      )}
      onClick={setter}
    >
      <div className=" w-full h-full flex gap-3">
        <div className="w-1/8 flex justify-center group-hover:bg-blue-300 transition-colors duration-200 items-center bg-gray-300  text-white rounded-2xl ">
          <Plus className="" />
        </div>
        <div className=" flex w-fit   flex-col gap-1.5">
          <h2 className=" text-3xl text-gray-600 group-hover:text-white ">
            Choisisez un CV parmis
          </h2>
          <h2 className=" text-3xl text-gray-600 font-medium group-hover:text-white">
            Ceux que vous avez pré-configurer
          </h2>
        </div>
      </div>
    </div>
  );
}

export function Config_Modal({
  className,
  setter,
  onSelect,
}: {
  className?: string;
  setter: () => void;
  onSelect?: (doc: Document) => void;
}) {
  return (
    <div className="absolute h-full  w-full top-0  bg-black/60 backdrop-blur-sm z-50 flex  items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl  w-full shadow-3xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Sélectionnez un document
            </h2>
          </div>
          <button
            onClick={() => setter()}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>
        <div className="overflow-y-auto p-6">
          <Modal_content onSelect={onSelect} />
        </div>
      </div>
    </div>
  );
}

function Modal_content({ onSelect }: { onSelect?: (doc: Document) => void }) {
  const { documents } = useDocumentStore();

  if (documents.length === 0) {
    return <Modal_Empty />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {documents.map((doc) => (
        <div
          key={doc.id}
          className="border rounded-xl p-4 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all flex items-start gap-3"
          onClick={() => onSelect && onSelect(doc)}
        >
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 line-clamp-1">{doc.name}</h3>
            <p className="text-sm text-slate-500">{doc.category}</p>
            <p className="text-xs text-slate-400 mt-1">{doc.size}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Modal_Empty() {
  return (
    <div className=" flex flex-col gap-2 items-center  ">
      <h2 className="text-xl text-center text-gray-700 font-semibold">
        Vous n'avez aucun document pré-configuré
      </h2>
      <div className=" w-full flex gap-1.5 justify-center items-center">
        <div className=" w-full h-full flex items-center p-2 flex-col gap-2  rounded-2xl">
          <div className="w-full flex flex-col items-center justify-center ">
            <ReactSVG
              src="/SVG/Empty file.svg"
              className=" w-full h-full  right-5 fill-transparent stroke-3 stroke-gray-200"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <Button className="bg-blue-600" size={"lg"}>
          <Link href="/Candidat/Mes_Documents">Ajouter des documents</Link>
        </Button>
      </div>
    </div>
  );
}
