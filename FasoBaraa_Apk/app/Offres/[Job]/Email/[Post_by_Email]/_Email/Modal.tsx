import { FileUpload } from "@/components/ui/file-upload";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";

import { useDocumentStore } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label_Aceter";
import { db } from "@/lib/db";
import { useApplicationDocumentStore } from "@/lib/zustand/ApplicationDocumentStore";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { useBuildDos } from "../../../_Core/Dossier_store";

export default function Uplaod_Modal({
  state,
  setstate,
  Object_key,
  index,
  onFileSelect,
  jobId,
  documentType,
  docTitle = "document",
}: {
  state: boolean;
  setstate: (s: boolean) => void;
  Object_key?: string;
  index?: number;
  onFileSelect?: (file: File) => void;
  jobId?: number;
  documentType?: string;
  docTitle?: string;
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("professionnel");
  const [selectedDocumentId, setSelectedDocumentId] = useState<string>("");
  const [isLoadingDocument, setIsLoadingDocument] = useState(false);
  const [activeTab, setActiveTab] = useState<"internal" | "upload">("internal");

  const { documents, categories } = useDocumentStore();
  const { addApplicationDocument } = useApplicationDocumentStore();
  const { setIsProcessing } = useBuildDos();

  // Filter documents by selected category
  const filteredDocuments = useMemo(() => {
    if (!selectedCategory) return [];
    return documents.filter((doc) => doc.category === selectedCategory);
  }, [documents, selectedCategory]);

  const handleReset = () => {
    setSelectedCategory("professionnel");
    setSelectedDocumentId("");
    setSelectedFile(null);
  };

  const switchTab = (tab: "internal" | "upload") => {
    setActiveTab(tab);
    // Reset selection of the other tab when switching
    if (tab === "internal") {
      setSelectedFile(null);
    } else {
      setSelectedDocumentId("");
      setSelectedCategory("professionnel");
    }
  };

  const handleSave = async () => {
    // Priority: Internal document > Uploaded file
    if (selectedDocumentId) {
      // User selected an internal document
      setIsLoadingDocument(true);
      try {
        const selectedDoc = documents.find((d) => d.id.toString() === selectedDocumentId);
        if (!selectedDoc) {
          toast.error("Document introuvable");
          return;
        }

        console.log("Selected document:", selectedDoc);

        // Try to get from IndexedDB first
        let fileBlob: Blob | null = null;

        try {
          const record = await db.documents.get(selectedDoc.id);
          console.log("IndexedDB record:", record);

          if (record && record.file) {
            fileBlob = record.file;
            console.log("File retrieved from IndexedDB");
          }
        } catch (dbError) {
          console.warn("IndexedDB error:", dbError);
        }

        // If not in IndexedDB, try URL
        if (!fileBlob && selectedDoc.url) {
          console.log("Trying to fetch from URL:", selectedDoc.url);
          try {
            const response = await fetch(selectedDoc.url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            fileBlob = await response.blob();
            console.log("File retrieved from URL");
          } catch (fetchError) {
            console.error("Fetch error:", fetchError);
          }
        }

        if (!fileBlob) {
          console.error("No file source available for document:", selectedDoc);
          toast.error("Ce document n'a pas de fichier associé. Veuillez uploader un nouveau fichier.");
          setIsLoadingDocument(false);
          return;
        }

        // Convert blob to File
        const file = new File([fileBlob], selectedDoc.name, {
          type: fileBlob.type || 'application/pdf',
        });

        console.log("File created:", file);

        // Trigger global lottie animation
        setIsProcessing(true);
        // Execute callback
        onFileSelect && onFileSelect(file);
        // Close modal
        setstate(false);

      } catch (error) {
        console.error("Erreur lors de la récupération du document:", error);
        toast.error("Erreur lors de la récupération du document");
      } finally {
        setIsLoadingDocument(false);
      }
    } else if (activeTab === "upload" && selectedFile && onFileSelect) {
      // Trigger global lottie animation
      setIsProcessing(true);

      // Save to ApplicationDocumentStore if jobId and documentType are provided
      if (jobId && documentType) {
        try {
          await addApplicationDocument({
            id: `${jobId}_${documentType}`,
            jobId,
            documentType,
            fileName: selectedFile.name,
            fileSize: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
            uploadedAt: new Date().toISOString(),
          }, selectedFile);
        } catch (error) {
          console.error("Failed to save to ApplicationDocumentStore:", error);
        }
      }

      // Execute callback
      onFileSelect && onFileSelect(selectedFile);
      // Close modal
      setstate(false);
    } else {
      const message = activeTab === "internal"
        ? `Veuillez sélectionner un ${docTitle}`
        : `Veuillez téléverser votre file`;
      toast.error(message);
    }
  };

  if (!state) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setstate(false)}
      />
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-3xl relative z-10 transition-all duration-300 scale-100 opacity-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Ajouter {docTitle} depuis vos Documents Internes ou le téléverser
            </h2>
          </div>
          <button
            onClick={() => setstate(false)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>

        <div className="flex flex-col p-6 gap-6">
          {/* Tab Switcher */}
          <div className="flex p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => switchTab("internal")}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === "internal"
                ? "bg-white text-purple-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
                }`}
            >
              📁 Mes Documents
            </button>
            <button
              onClick={() => switchTab("upload")}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === "upload"
                ? "bg-white text-purple-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
                }`}
            >
              📤 Nouveau Téléchargement
            </button>
          </div>

          {activeTab === "internal" ? (
            <div className="flex border border-gray-100 p-5 rounded-2xl flex-col gap-4 bg-slate-50/50 animate-in fade-in slide-in-from-left-4 duration-300">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-slate-800">Fichiers Internes</h3>
                <Button
                  onClick={handleReset}
                  variant="ghost"
                  size="sm"
                  className="text-xs text-slate-500 hover:text-purple-600 h-7"
                >
                  Réinitialiser
                </Button>
              </div>

              <div className="grid gap-4">
                <div>
                  <Label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Catégorie de {docTitle}
                  </Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-full bg-white border-slate-200">
                      <SelectValue placeholder="Sélectionnez une catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Sélectionner {docTitle}
                  </Label>
                  <Select
                    value={selectedDocumentId}
                    onValueChange={setSelectedDocumentId}
                    disabled={!selectedCategory || filteredDocuments.length === 0}
                  >
                    <SelectTrigger className="w-full bg-white border-slate-200">
                      <SelectValue placeholder={
                        !selectedCategory
                          ? "Sélectionnez d'abord une catégorie"
                          : filteredDocuments.length === 0
                            ? "Désolé, rien ici !"
                            : "Choisir un document..."
                      } />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredDocuments.map((doc) => (
                        <SelectItem key={doc.id} value={doc.id.toString()}>
                          {doc.name} • {doc.size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex flex-col gap-2">
                <div className="p-1 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/30 hover:bg-purple-50/20 hover:border-purple-200 transition-colors duration-500">
                  <FileUpload
                    accept={{
                      'application/pdf': ['.pdf'],
                      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
                      'application/msword': ['.doc'],
                    }}
                    onChange={(file) => {
                      setSelectedFile(file);
                    }}
                  />
                </div>
                <p className="text-[10px] text-center text-slate-400 font-medium italic">
                  Formats autorisés : PDF, DOCX, DOC (Un seul fichier)
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
          <Button variant={"outline"} onClick={() => setstate(false)}>
            Annuler
          </Button>
          <Button
            onClick={handleSave}
            variant={"default"}
            disabled={isLoadingDocument || (!selectedDocumentId && !selectedFile)}
          >
            {isLoadingDocument ? "Chargement..." : "Enregistrer"}
          </Button>
        </div>
      </div>
    </div>
  );
}
