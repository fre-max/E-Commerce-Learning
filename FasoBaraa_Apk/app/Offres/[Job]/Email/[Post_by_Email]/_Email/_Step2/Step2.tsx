import { Document as AppDocument } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/utils";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  Mail,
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
import { LettrePreviewModal } from "./_LettreCompeteStep/LettreModal";
import { PreConfiguredLettreDrawer } from "./_LettreSelectStep/PreConfigLettreDrawer";

type Modal_Info_type = {
  Object_key?: string | null;
  index?: number | null;
  state: boolean;
};

export default function Step2() {
  const [pre_config, setpre_config] = useState<boolean>(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [openFormModal, setOpenFormModal] = useState(false);
  const [Modal_Info, SetModal_Info] = useState<Modal_Info_type>({
    state: false,
    Object_key: null,
    index: null,
  });

  const { Doc, setLetter, setLetterType } = useBuildDos();
  const selectedLetter = Doc.lettre;

  const handleFileUpload = (file: File) => {
    setLetter(file);
    setLetterType('imported');
    SetModal_Info((prev) => ({ ...prev, state: false }));
  };

  const nameFunction = (doc: AppDocument | File) => {
    if (doc instanceof File) return doc.name;
    return doc.name;
  };

  return (
    <div className="h-full flex flex-col w-full justify-between px-4 items-center">
      <div className="flex flex-col gap-6 w-full">
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex gap-3 items-center flex-wrap">
              <h2 className="text-2xl font-bold text-gray-700">La</h2>
              <span className="text-purple-600 font-black text-2xl whitespace-nowrap Telma">
                Lettre de Motivation
              </span>
              <h2 className="text-2xl font-bold text-gray-700">
                qui fait la différence
              </h2>
            </div>
            <p className="text-base text-gray-600 leading-relaxed max-w-3xl">
              Une lettre adaptée montre votre intérêt réel pour l'entreprise. Utilisez nos templates pré-configurés pour briller.
            </p>
          </div>

          <div className="flex flex-col gap-2 items-end">
            <p className="text-sm text-gray-600">Besoin d'aide ?</p>
            <Link href="/Candidat/Lettre_Motivation">
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Mes Lettres
              </Button>
            </Link>
          </div>
        </div>

        {selectedLetter ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full p-6 bg-linear-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl flex items-center justify-between shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500 rounded-lg shadow-lg">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  Lettre Sélectionnée
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </h3>
                <p className="text-slate-600 font-medium">
                  {nameFunction(selectedLetter)}
                </p>
                {Doc.lettreType === 'generated' && (
                  <p className="text-xs text-purple-600 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Lettre pré-configurée
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-green-600 bg-green-100 px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-semibold">Attachée au dossier</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                onClick={() => {
                  setLetter(null);
                  setLetterType(null);
                }}
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Section Lettres Pré-configurées */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-linear-to-br from-purple-50 via-indigo-50 to-fuchsia-50 rounded-2xl -z-10"></div>

              <div className="bg-white rounded-2xl border-2 border-purple-100 shadow-lg overflow-hidden">
                <div className="p-6">
                  {/* Avantages clés */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {[
                      {
                        icon: Zap,
                        title: "Express",
                        description: "Prête en quelques clics",
                        color: "from-purple-500 to-indigo-500",
                      },
                      {
                        icon: Target,
                        title: "Adaptée",
                        description: "Cible les besoins de l'offre",
                        color: "from-indigo-500 to-blue-500",
                      },
                      {
                        icon: Signature,
                        title: "Officielle",
                        description: "Signée numériquement",
                        color: "from-fuchsia-500 to-purple-500",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl shadow-xs"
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
                    Générez une lettre de motivation percutante et signée en moins d'une minute.
                  </p>

                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="cursor-pointer"
                    onClick={() => setpre_config(true)}
                  >
                    <div className="border-2 p-6 gap-5 group cursor-pointer rounded-2xl border-dashed w-full bg-purple-50/30 transition-all duration-300 border-purple-200 flex items-center hover:bg-purple-50 hover:border-purple-400 hover:shadow-lg">
                      <div className="w-16 h-16 flex justify-center items-center bg-purple-100 group-hover:bg-purple-500 transition-colors duration-300 text-purple-600 group-hover:text-white rounded-2xl shadow-inner">
                        <Plus className="w-8 h-8" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h4 className="text-xl font-bold text-gray-800 group-hover:text-purple-800 transition">
                          Utiliser une lettre pré-configurée
                        </h4>
                        <p className="text-sm text-gray-500 group-hover:text-purple-600">
                          Personnalisez vos modèles déjà enregistrés
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
                      <div className="text-sm text-indigo-900">
                        <p className="font-bold mb-1">Processus rapide :</p>
                        <p className="text-indigo-700 opacity-90">
                          1. Modèle → 2. Coordonnées → 3. Signature → 4. Prêt !
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Séparateur */}
            <div className="flex w-full gap-4 items-center h-fit justify-center my-4">
              <Separator decorative className="flex-1" />
              <span className="text-lg font-black text-gray-300 px-2">OU</span>
              <Separator decorative className="flex-1" />
            </div>

            {/* Section Upload Lettre existante */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-4 w-full"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold text-gray-700">
                  Déjà une lettre de prête ?
                </h3>
                <p className="text-sm text-gray-600">
                  Importez votre fichier (PDF recommandé)
                </p>
              </div>

              <div
                className={cn(
                  "border-2 p-6 gap-5 group cursor-pointer rounded-2xl border-dashed w-full bg-gray-50 transition-all duration-300 border-gray-300 flex items-center hover:bg-indigo-50 hover:border-indigo-400 hover:shadow-lg"
                )}
                onClick={() => SetModal_Info((prev) => ({ ...prev, state: true }))}
              >
                <div className="w-16 h-16 flex justify-center items-center bg-gray-200 group-hover:bg-indigo-500 transition-colors duration-300 text-gray-500 group-hover:text-white rounded-2xl shadow-inner">
                  <Plus className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="text-xl font-bold text-gray-800 group-hover:text-indigo-800 transition">
                    Importer ma lettre
                  </h4>
                  <p className="text-sm text-gray-500 group-hover:text-indigo-600">
                    Sélectionner un fichier sur votre appareil
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>

      <PreConfiguredLettreDrawer
        open={pre_config}
        onOpenChange={setpre_config}
        onSelect={(slotId: string) => {
          setSelectedSlotId(slotId);
          setpre_config(false);
          setOpenFormModal(true);
        }}
      />

      {openFormModal && selectedSlotId && (
        <LettrePreviewModal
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
        docTitle="votre Lettre de Motivation"
        documentType="Lettre de motivation"
      />
    </div>
  );
}
