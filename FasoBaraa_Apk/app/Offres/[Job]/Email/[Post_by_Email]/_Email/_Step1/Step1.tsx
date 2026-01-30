import { Document as AppDocument } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/utils";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  FileText,
  Plus,
  Signature,
  Sparkles,
  Target,
  Trash2,
  Zap
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Uplaod_Modal from "../Modal";
import { CVPreviewModal } from "./_CVCompeteStep/CVModal";
import { PreConfiguredCVDrawer } from "./_CVSelectStep/PreConfigCVDrawer";

type Modal_Info_type = {
  Object_key?: string | null;
  index?: number | null;
  state: boolean;
};

export default function Step1() {
  const [pre_config, setpre_config] = useState<boolean>(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [openFormModal, setOpenFormModal] = useState(false);
  const [Modal_Info, SetModal_Info] = useState<Modal_Info_type>({
    state: false,
    Object_key: null,
    index: null,
  });

  const { Doc, setCV, setCVType, setIsProcessing } = useBuildDos();
  const selectedCV = Doc.cv;

  const handleFileUpload = (file: File) => {
    setCV(file);
    setCVType('imported');
    SetModal_Info((prev) => ({ ...prev, state: false }));
  };

  const handleCVGenerated = (cvData: any) => {
    // Create a document object from the generated CV data
    const generatedCV: AppDocument = {
      id: `cv-${Date.now()}`,
      name: `${cvData.templateName} - ${new Date().toLocaleDateString()}`,
      type: "PDF",
      size: "1.2 MB",
      date: new Date().toLocaleDateString(),
      verified: false,
      category: "professionnel",
      templateId: cvData.templateId,
      metadata: cvData.customFields,
    };
    setIsProcessing(true);
    setCV(generatedCV);
    setCVType('generated');
  };

  return (
    <div className="h-full flex flex-col w-full justify-between  px-4 items-center">
      <div className="flex flex-col gap-6 w-full">
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex gap-3 items-center flex-wrap">
              <h2 className="text-2xl font-bold text-gray-700">Avec</h2>
              <span className="text-flag text-2xl whitespace-nowrap Telma">
                Faso Baraa
              </span>
              <h2 className="text-2xl font-bold text-gray-700">
                Chaque Candidature est unique
              </h2>
            </div>
            <p className="text-base text-gray-600 leading-relaxed max-w-3xl">
              Nos CV pré-configurés permettent à chaque utilisateur de choisir le modèle qui valorise le mieux son profil aux yeux de chaque employeur.
            </p>
          </div>

          <div className="flex flex-col gap-2 items-end">
            <p className="text-sm text-gray-600">Pas encore de CV ?</p>
            <Link href="/Candidat/Mon_CV">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Créer un CV
              </Button>
            </Link>
          </div>
        </div>

        {selectedCV ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full p-6 bg-linear-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl flex items-center justify-between shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500 rounded-lg shadow-lg">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  CV Sélectionné
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </h3>
                <p className="text-slate-600 font-medium">
                  {selectedCV instanceof File ? selectedCV.name : selectedCV.name}
                </p>
                {selectedCV instanceof File === false && selectedCV.templateId && (
                  <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    CV pré-configuré
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-green-600 bg-green-100 px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-semibold">Prêt à envoyer</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                onClick={() => {
                  setCV(null);
                  setCVType(null);
                }}
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Section CV Pré-configurés - AMÉLIORÉE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              {/* Background decorative */}
              <div className="absolute inset-0 bg-linear-to-br from-cyan-50 via-blue-50 to-purple-50 rounded-2xl -z-10"></div>

              <div className="bg-white rounded-2xl border-2 border-blue-100 shadow-lg overflow-hidden">
                {/* Header avec gradient */}


                {/* Contenu */}
                <div className="p-6">
                  {/* Avantages clés */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {[
                      {
                        icon: Zap,
                        title: "30 secondes",
                        description: "Génération ultra-rapide",
                        color: "from-orange-500 to-red-500",
                      },
                      {
                        icon: Target,
                        title: "100% adapté",
                        description: "Parfait pour cette offre",
                        color: "from-blue-500 to-cyan-500",
                      },
                      {
                        icon: Signature,
                        title: "Signature",
                        description: "Signé et Daté",
                        color: "from-purple-500 to-pink-500",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                      >
                        <div className={`shrink-0 w-10 h-10 rounded-lg bg-linear-to-br ${item.color} flex items-center justify-center shadow-md`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                          <p className="text-xs text-gray-600">{item.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-gray-600 my-1 text-sm w-full">
                    Adaptez instantanément votre CV à cette offre en 30 secondes avec notre système intelligent
                  </p>
                  {/* CTA Principal */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="cursor-pointer"
                    onClick={() => setpre_config(true)}
                  >
                    <div className="border-2 p-6 gap-4 group cursor-pointer rounded-xl border-dashed w-full bg-gray-50 transition-all duration-200 border-gray-300 flex items-center hover:bg-blue-50 hover:border-blue-400 hover:shadow-md">
                      <div className="w-16 h-16 flex justify-center items-center bg-gray-300 group-hover:bg-blue-400 transition-colors duration-200 text-white rounded-xl shadow-md">
                        <Plus className="w-8 h-8" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h4 className="text-xl font-semibold text-gray-700 group-hover:text-blue-700 transition">
                          Choisir un CV pré-configuré
                        </h4>
                        <p className="text-sm text-gray-500 group-hover:text-blue-600">
                          4 modèles professionnels prêts  à être personnalisés
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Info supplémentaire */}
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                      <div className="text-sm text-blue-900">
                        <p className="font-semibold mb-1">Comment ça marche ?</p>
                        <p className="text-blue-700">
                          1. Choisissez un template → 2. Remplissez les champs → 3. Signez et Datez → 4. Votre CV est prêt !
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Séparateur */}
            <div className="flex w-full gap-3 items-center h-fit justify-center my-3">
              <Separator decorative className="flex-1" />
              <span className="text-2xl font-bold text-gray-400 px-4">ou</span>
              <Separator decorative className="flex-1" />
            </div>

            {/* Section Upload CV existant - SIMPLIFIÉE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-3"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold text-gray-700">
                  Vous avez déjà un CV ?
                </h3>
                <p className="text-sm text-gray-600">
                  Importez votre CV existant (PDF, DOCX)
                </p>
              </div>

              <div
                className={cn(
                  "border-2 p-6 gap-4 group cursor-pointer rounded-xl border-dashed w-full bg-gray-50 transition-all duration-200 border-gray-300 flex items-center hover:bg-blue-50 hover:border-blue-400 hover:shadow-md"
                )}
                onClick={() => SetModal_Info((prev) => ({ ...prev, state: true }))}
              >
                <div className="w-16 h-16 flex justify-center items-center bg-gray-300 group-hover:bg-blue-400 transition-colors duration-200 text-white rounded-xl shadow-md">
                  <Plus className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="text-xl font-semibold text-gray-700 group-hover:text-blue-700 transition">
                    Importer un CV existant
                  </h4>
                  <p className="text-sm text-gray-500 group-hover:text-blue-600">
                    Cliquez pour sélectionner votre fichier
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>

      <PreConfiguredCVDrawer
        open={pre_config}
        onOpenChange={setpre_config}
        onSelect={(slotId: string) => {
          setSelectedSlotId(slotId);
          setpre_config(false);
          setOpenFormModal(true);
        }}
      />
      {openFormModal && selectedSlotId && (
        <CVPreviewModal
          selectedSlotId={selectedSlotId}
          onOpenChange={() => {
            setOpenFormModal(false);
            setSelectedSlotId(null);
          }}
        />
      )}
      <Uplaod_Modal
        state={Modal_Info.state}
        setstate={(s) => SetModal_Info((prev) => ({ ...prev, state: s }))}
        onFileSelect={handleFileUpload}
        docTitle="votre CV"
        documentType="CV"
      />
    </div>
  );
}
