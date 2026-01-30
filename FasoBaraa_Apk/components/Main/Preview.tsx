"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { toast } from "react-toastify";
// import pdfjsWorker from  "'pdfjs-dist/build/pdf.worker.entry'";  // Importe le worker compatible

//Dis à pdf.js où est le worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

// pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker

// pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PdfPreviewSidebar() {
  const [files, setFiles] = useState<File[]>([]);
  const [open, setOpen] = useState(false);
  //  const [Pages, setNumPages] = useState<number>(0)
  const [Pages, setNumPages] = useState<number[]>([]);
  //  const pageN = useRef(0)

  async function DossierBuilde() {
    // const formdata = new FormData();
    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append("files", file);
    });

    const res = await fetch("/api/pdf/fusion", {
      method: "POST",
      body: formData,
    });

    // fetch("/api/pdf/fusion",{ FormData(files)})
    if (res.ok) {
      const blob = await res.blob();
      // Étape 1 : blob -> ArrayBuffer
      const arrayBuffer = await blob.arrayBuffer();

      // Étape 2 : ArrayBuffer -> Uint8Array (vue binaire)
      const uint8Array = new Uint8Array(arrayBuffer);

      // Étape 3 (optionnel) : convertir en tableau "classique"
      const byteArray = Array.from(uint8Array);
      const pdf = new File([blob], "file");
      setFiles([pdf]);
    }
  }

  return (
    <div className="w-full">
      {/* Bouton Upload */}
      <input
        type="file"
        accept="application/pdf"
        multiple
        onChange={(e) => {
          if (e.target.files) {
            setFiles(files.concat(Array.from(e.target.files)));
            setOpen(true); // Ouvre la sidebar après upload
          }
        }}
      />

      {/* Sidebar Shadcn */}
      <Sheet  open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <div>
            <Button>Voir les PDF importés</Button>
            <Button onClick={DossierBuilde}>Constituer le Dossier</Button>
          </div>
        </SheetTrigger>
        <SheetContent side="right" 
         className="lg:w-4/5 md:w-4/5">
          <SheetHeader>
            <SheetTitle>Prévisualisation Du Dossier</SheetTitle>
          </SheetHeader>

          <div className="space-y-6 w-full mt-4">
            {files.map((file, idx) => (
              <div key={idx} className="border rounded-md p-2 shadow-sm">
                <h3 className="font-semibold text-sm mb-2">{file.name}</h3>

                <Document
                  file={file}
                  onLoadError={(err) => {
                    toast.warning(
                      "Une Erreur est survenue lors de l'ouverture du pdf"
                    );
                    console.error("Erreur PDF:", err);
                  }}
                  // onLoadSuccess={()=>}
                  onLoadSuccess={({ numPages }) => {
                    setNumPages([...Pages, numPages]);
                    // setNumPages(numPages)
                  }}
                >
                  {/* Ici seulement la 1ère page → Preview */}

                  {Array.from(new Array(Pages[idx]), (el, index) => (
                    <Page
                      // key={`page_${index + 1}`}

                      key={` ${files[idx].name}/page${index} `}
                      pageNumber={index + 1}
                      width={500} // largeur d’affichage
                    />
                  ))}

                  {/* <Page pageNumber={1}   width={350} /> */}
                </Document>
              </div>
            ))}
          </div>
          <SheetDescription hidden></SheetDescription>
        </SheetContent>
      </Sheet>
    </div>
  );
}

//Le code pour afficher toutes les pages de chaque pdf

// <Document
//   file={file}
//   onLoadError={(err) => {
//     toast.warning("Une Erreur est survenue lors de l'ouverture du pdf")
//     console.error("Erreur PDF:", err)}}
//     // onLoadSuccess={()=>}
// >
//   {/* Ici seulement la 1ère page → Preview */}

//   <Page pageNumber={1}   width={600} />
// </Document>
