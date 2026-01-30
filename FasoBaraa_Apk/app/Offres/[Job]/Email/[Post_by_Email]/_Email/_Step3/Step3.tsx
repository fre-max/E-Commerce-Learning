"use client";
import { useDocumentStore } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import PDFPreview from "@/components/ui/PDFPreview";
import { Separator } from "@/components/ui/separator";
import { db } from "@/lib/db";
import { countAvailableDocuments, findBestMatchingDocument } from "@/lib/utils/documentMatching";
import { mergePDFs } from "@/lib/utils/pdfMerge";
import { ApplicationDocument, useApplicationDocumentStore } from "@/lib/zustand/ApplicationDocumentStore";
import { useBaaraStore } from "@/lib/zustand/Job_Store/Baara_Store";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle, Eye, FolderOpen, Merge, Plus, Sparkles, Trash2, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { v4 } from "uuid";
import Uplaod_Modal from "../Modal";
import MergeDocumentsModal from "./MergeDocumentsModal";

type Modal_Info_type = {
  Object_key?: string | null;
  index?: number | null;
  state: boolean;
  documentType?: string;
};

export default function Step3({ Job_ID }: { Job_ID: string }) {
  const [showPreview, setShowPreview] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewName, setPreviewName] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isAutoFilling, setIsAutoFilling] = useState(false);
  const [showMergeModal, setShowMergeModal] = useState(false);

  const { Baara } = useBaaraStore();
  const { documents } = useDocumentStore();
  const { getApplicationDocuments, getApplicationDocumentFile, removeApplicationDocument, addApplicationDocument } = useApplicationDocumentStore();

  const [Modal_Info, SetModal_Info] = useState<Modal_Info_type>({
    state: false,
    Object_key: null,
    index: null,
    documentType: undefined,
  });

  const jobId = Number(Job_ID);
  const applicationDocs = getApplicationDocuments(jobId);

  const handleFileUpload = (file: File) => {
    SetModal_Info((prev) => ({ ...prev, state: false }));
  };

  const handlePreview = async (documentType: string) => {
    const file = await getApplicationDocumentFile(jobId, documentType);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setPreviewName(file.name);
      setShowPreview(true);
    }
  };

  const handleDelete = async (documentType: string) => {
    await removeApplicationDocument(jobId, documentType);
  };

  const currentJob = Baara.find((item) => item.id === jobId);
  const requiredDocs = currentJob?.required || [
    {
      DocName: "CV",
      SizeMax: "5MB",
      Type: 'CV',
      FormatType: 'pdf'
    },
    {
      DocName: "Cover Letter",
      SizeMax: "5MB",
      Type: 'Cover Letter',
      FormatType: 'pdf'
    },
    {
      DocName: "Permis de conduire",
      SizeMax: "5MB",
      Type: 'Permis de conduire',
      FormatType: 'pdf'
    },
    {
      DocName: "Permis de travail",
      SizeMax: "5MB",
      Type: 'Permis de travail',
      FormatType: 'pdf'
    },
    {
      DocName: "CNI",
      SizeMax: "5MB",
      Type: 'CNI',
      FormatType: 'pdf'
    }
  ];

  const totalDocs = requiredDocs.length;
  const uploadedDocs = applicationDocs.length;
  const progress = totalDocs > 0 ? (uploadedDocs / totalDocs) * 100 : 0;

  // Count available documents for auto-fill
  const availableCount = useMemo(() => {
    const types = requiredDocs.map(d => d.Type).filter((type): type is string => type !== undefined);
    return countAvailableDocuments(types, documents);
  }, [requiredDocs, documents]);

  // Check if document is available in store
  const isDocumentAvailable = (requiredType: string) => {
    return findBestMatchingDocument(requiredType, documents) !== null;
  };

  // Auto-fill logic
  const handleAutoFill = async () => {
    // Check if there are already uploaded docs
    if (uploadedDocs > 0) {
      setShowConfirmModal(true);
    } else {
      await performAutoFill();
    }
  };

  const performAutoFill = async () => {
    console.log("🚀 [AUTO-FILL] Démarrage de l'auto-remplissage");
    console.log("📋 [AUTO-FILL] Documents requis:", requiredDocs);
    console.log("📚 [AUTO-FILL] Documents internes disponibles:", documents);

    setIsAutoFilling(true);
    setShowConfirmModal(false);

    let addedCount = 0;
    let notFoundCount = 0;
    const notFoundDocs: string[] = [];

    try {
      for (const requiredDoc of requiredDocs) {
        console.log(`\n📄 [AUTO-FILL] Traitement de: ${requiredDoc.DocName} (Type: ${requiredDoc.Type})`);

        const matchedDoc = requiredDoc.Type ? findBestMatchingDocument(requiredDoc.Type, documents) : null;

        if (matchedDoc) {
          console.log(`✅ [AUTO-FILL] Document correspondant trouvé: ${matchedDoc.name}`);
          console.log(`📋 [AUTO-FILL] Document complet:`, matchedDoc);

          // Retrieve file from IndexedDB or URL
          let fileBlob: Blob | null = null;

          try {
            // List all documents in IndexedDB for debugging
            const allDocs = await db.documents.toArray();
            console.log("📚 [AUTO-FILL] Tous les documents dans IndexedDB:", allDocs.map(d => ({ id: d.id, hasFile: !!d.file })));

            const record = await db.documents.get(matchedDoc.id);
            console.log("💾 [AUTO-FILL] Recherche IndexedDB pour:", matchedDoc.id, "Record:", record);

            if (record && record.file) {
              fileBlob = record.file;
              console.log("✅ [AUTO-FILL] Fichier récupéré depuis IndexedDB, size:", record.file.size);
            } else if (matchedDoc.url) {
              console.log("🌐 [AUTO-FILL] Tentative de récupération depuis URL:", matchedDoc.url);
              const response = await fetch(matchedDoc.url);
              console.log("🌐 [AUTO-FILL] Response status:", response.status, response.ok);
              if (response.ok) {
                fileBlob = await response.blob();
                console.log("✅ [AUTO-FILL] Fichier récupéré depuis URL, size:", fileBlob.size);
              } else {
                console.error("❌ [AUTO-FILL] Échec fetch, status:", response.status);
              }
            } else {
              console.warn("⚠️ [AUTO-FILL] Aucune source de fichier");
              console.warn("   - record:", record);
              console.warn("   - matchedDoc.url:", matchedDoc.url);
            }
          } catch (dbError) {
            console.error("❌ [AUTO-FILL] Erreur IndexedDB/Fetch:", dbError);
          }

          if (fileBlob) {
            const file = new File([fileBlob], matchedDoc.name, {
              type: fileBlob.type || 'application/pdf',
            });

            console.log("📦 [AUTO-FILL] Fichier créé:", file.name, file.size, "bytes");

            await addApplicationDocument({
              id: `${jobId}_${requiredDoc.Type}`,
              jobId,
              documentType: requiredDoc.Type as string,
              fileName: file.name,
              fileSize: matchedDoc.size,
              uploadedAt: new Date().toISOString(),
            }, file);

            console.log("✅ [AUTO-FILL] Document ajouté à ApplicationDocumentStore");
            addedCount++;
          } else {
            console.warn("⚠️ [AUTO-FILL] Impossible de récupérer le fichier pour:", matchedDoc.name);
            notFoundCount++;
            notFoundDocs.push(requiredDoc.DocName);
          }
        } else {
          console.log(`❌ [AUTO-FILL] Aucun document correspondant pour: ${requiredDoc.DocName}`);
          notFoundCount++;
          notFoundDocs.push(requiredDoc.DocName);
        }
      }

      console.log(`\n📊 [AUTO-FILL] Résumé: ${addedCount} ajoutés, ${notFoundCount} non trouvés`);

      // Show summary toast
      if (addedCount > 0) {
        toast.success(`✅ ${addedCount} document${addedCount > 1 ? 's ajoutés' : ' ajouté'}`);
      }
      if (notFoundCount > 0) {
        toast.warning(`⚠️ ${notFoundCount} document${notFoundCount > 1 ? 's' : ''} non trouvé${notFoundCount > 1 ? 's' : ''}: ${notFoundDocs.join(', ')}`);
      }

    } catch (error) {
      console.error("❌ [AUTO-FILL] Erreur globale:", error);
      toast.error("Erreur lors de l'auto-remplissage");
    } finally {
      setIsAutoFilling(false);
    }
  };

  // Merge documents logic
  const handleMergeDocuments = async (orderedDocs: ApplicationDocument[], filename: string) => {
    console.log("🔄 [MERGE-STEP3] Début de la fusion pour", orderedDocs.length, "documents");

    try {
      const files: File[] = [];

      // Récupérer chaque fichier
      for (const doc of orderedDocs) {
        console.log(`📄 [MERGE-STEP3] Récupération de: ${doc.fileName}`);

        let fileBlob: Blob | null = null;

        // Try IndexedDB first
        try {
          const record = await db.applicationDocuments.get(`${doc.jobId}_${doc.documentType}`);
          if (record && record.file) {
            fileBlob = record.file;
            console.log("  ✅ Récupéré depuis IndexedDB");
          }
        } catch (dbError) {
          console.warn("  ⚠️ Pas dans IndexedDB:", dbError);
        }

        // Try URL if not in IndexedDB
        if (!fileBlob && doc.url) {
          console.log("  🌐 Tentative via URL...");
          try {
            const response = await fetch(doc.url);
            if (response.ok) {
              fileBlob = await response.blob();
              console.log("  ✅ Récupéré depuis URL");
            }
          } catch (fetchError) {
            console.error("  ❌ Échec URL:", fetchError);
          }
        }

        if (!fileBlob) {
          throw new Error(`Impossible de récupérer le fichier: ${doc.fileName}`);
        }

        // Convert to File
        const file = new File([fileBlob], doc.fileName, {
          type: fileBlob.type || 'application/pdf'
        });

        files.push(file);
      }

      console.log("✅ [MERGE-STEP3] Tous les fichiers récupérés");

      // Fusionner les PDFs
      const mergedBlob = await mergePDFs(files);

      console.log("✅ [MERGE-STEP3] Fusion terminée");
      return mergedBlob;

    } catch (error: any) {
      console.error("❌ [MERGE-STEP3] Erreur:", error);
      throw error;
    }
  };

  // Replace all documents with merged file
  const handleReplaceWithMerged = async (mergedBlob: Blob, filename: string) => {
    console.log("🔄 [REPLACE] Remplacement des documents par le fichier fusionné");

    try {
      // Delete all existing documents
      console.log("🗑️ [REPLACE] Suppression des documents existants...");
      for (const doc of applicationDocs) {
        await removeApplicationDocument(doc.jobId, doc.documentType);
        console.log(`  ✅ Supprimé: ${doc.fileName}`);
      }

      // Add merged document as a single new document
      const finalFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
      const mergedFile = new File([mergedBlob], finalFilename, {
        type: 'application/pdf'
      });

      console.log("📄 [REPLACE] Ajout du fichier fusionné...");
      await addApplicationDocument({
        id: `${jobId}_merged`,
        jobId,
        documentType: 'Document fusionné',
        fileName: finalFilename,
        fileSize: `${(mergedBlob.size / (1024 * 1024)).toFixed(2)} MB`,
        uploadedAt: new Date().toISOString(),
      }, mergedFile);

      console.log("✅ [REPLACE] Remplacement terminé");
      toast.success(`✅ Documents remplacés par: ${finalFilename}`);
    } catch (error: any) {
      console.error("❌ [REPLACE] Erreur:", error);
      toast.error(`Erreur lors du remplacement: ${error.message || 'Erreur inconnue'}`);
      throw error;
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-6 mb-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FolderOpen className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              Documents requis
            </h2>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {/* Auto-Fill Button */}
            {availableCount > 0 && (
              <Button
                onClick={handleAutoFill}
                disabled={isAutoFilling}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {isAutoFilling ? "Remplissage..." : `Auto-remplir (${availableCount})`}
              </Button>
            )}

            {/* Merge Button */}
            {uploadedDocs > 1 && (
              <Button
                onClick={() => setShowMergeModal(true)}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white gap-2"
              >
                <Merge className="w-4 h-4" />
                Fusionner ({uploadedDocs})
              </Button>
            )}
          </div>
        </div>

        <p className="text-gray-600 text-lg">
          Complétez votre dossier en téléchargeant les documents nécessaires pour cette candidature.
        </p>

        {/* Progress Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Progression</span>
            <span className="font-semibold text-purple-600">
              {uploadedDocs} / {totalDocs} documents
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
            />
          </div>
        </div>

        <Separator />
      </motion.div>

      {/* Documents Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 gap-4"
      >
        {requiredDocs.map((doc, i) => {
          const uploadedDoc = applicationDocs.find(d => d.documentType === doc.Type);
          const isUploaded = !!uploadedDoc;
          const isAvailable = isDocumentAvailable(doc.Type as string);

          return (
            <motion.div
              key={v4()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-4 border-2 rounded-xl transition-all ${isUploaded
                ? "border-green-300 bg-green-50"
                : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Label className="text-base font-semibold text-gray-900">
                      {doc.DocName}
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    {!isUploaded && isAvailable && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                        Disponible
                      </span>
                    )}
                  </div>
                  {isUploaded && (
                    <div className="flex items-center gap-1 text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs font-medium">Ajouté</span>
                    </div>
                  )}
                </div>

                {isUploaded ? (
                  <div className="flex items-center justify-between p-3 bg-white border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-700 truncate">
                        {uploadedDoc.fileName}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => handlePreview(doc.Type as string)}
                        className="flex-1 py-2 px-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-xs font-medium flex items-center justify-center gap-1"
                        title="Voir le document"
                      >
                        <Eye className="w-3 h-3" />
                        Voir
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(doc.Type as string)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full border-dashed border-2 hover:border-purple-500 hover:bg-purple-50 group"
                    onClick={() =>
                      SetModal_Info({
                        state: true,
                        index: i,
                        Object_key: doc.DocName,
                        documentType: doc.Type,
                      })
                    }
                  >
                    <Plus className="w-4 h-4 mr-2 group-hover:text-purple-600" />
                    Ajouter le fichier
                  </Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowConfirmModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    Remplacer les documents existants ?
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Vous avez déjà {uploadedDocs} document{uploadedDocs > 1 ? 's' : ''} uploadé{uploadedDocs > 1 ? 's' : ''}.
                    L'auto-remplissage remplacera tous les documents par ceux de vos documents internes.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setShowConfirmModal(false)}
                      className="flex-1"
                    >
                      Annuler
                    </Button>
                    <Button
                      onClick={performAutoFill}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      Continuer
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <Uplaod_Modal
        state={Modal_Info.state}
        setstate={(s) => SetModal_Info((prev) => ({ ...prev, state: s }))}
        Object_key={Modal_Info?.Object_key ?? undefined}
        index={Modal_Info?.index ?? undefined}
        onFileSelect={handleFileUpload}
        jobId={jobId}
        documentType={Modal_Info.documentType}
      />

      {/* Merge Documents Modal */}
      {showMergeModal && (
        <MergeDocumentsModal
          documents={applicationDocs}
          jobTitle={currentJob?.title}
          onMerge={handleMergeDocuments}
          onReplace={handleReplaceWithMerged}
          onClose={() => setShowMergeModal(false)}
        />
      )}

      {/* PDF Preview Sheet */}
      <PDFPreview
        isOpen={showPreview}
        onClose={() => {
          setShowPreview(false);
          if (previewUrl) URL.revokeObjectURL(previewUrl);
        }}
        documentName={previewName}
        documentUrl={previewUrl}
      />
    </div>
  );
}
