"use client";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RateStar } from "@/components/ui/RateStar";
import { Separator } from "@/components/ui/separator";
import TagInput from "@/components/ui/TagInput";
import { AnimatePresence, motion } from "framer-motion";
import {
  Globe2,
  Languages as LangIcon,
  Plus,
  Save,
  Trash2
} from "lucide-react";
import { useState } from "react";
import { useMutationProfile } from "../_Core/useMutationProfile";

// Animation des conteneurs
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

// Animation des badges de langues
const itemVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 400, damping: 25 } }
};

interface Tag {
  id: string;
  text: string;
  rate?: number;
}

interface LangueProps {
  onClose?: () => void;
}

export default function Langues({ onClose }: LangueProps) {
  const { UserLangues, UserchangeLangueInfo } = useProfileStore();
  const mutation = useMutationProfile();

  // Initialisation de l'état local en extrayant le texte de l'objet du store
  const [Tags, setTags] = useState<Tag[]>(
    UserLangues.map((lang) => ({
      ...lang,
      text: lang.text.value,
    }))
  );

  const handleUpdate = (id: string, newRate: number) => {
    setTags((prev) =>
      prev.map((item) => (item.id === id ? { ...item, rate: newRate } : item))
    );
  };

  const handleRemove = (id: string) => {
    setTags((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    // Conversion vers la structure du store
    const storeData = Tags.map((tag) => ({
      ...tag,
      text: { value: tag.text, style: {} },
    }));
    UserchangeLangueInfo(storeData);
    mutation.mutate(undefined, {
      onSuccess: () => {
        if (onClose) onClose();
      }
    });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full flex flex-col gap-6 py-2"
    >
      {/* En-tête de section */}
      <div className="flex flex-col gap-1 px-1">
        <h2 className="text-2xl font-bold bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Langues Maîtrisées
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Indiquez les langues que vous parlez et votre niveau d'aisance.
        </p>
      </div>

      <Separator />

      <div className="space-y-3 min-h-[160px]">
        <AnimatePresence mode="popLayout">
          {Tags.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {Tags.map((tab) => (
                <motion.div
                  key={tab.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  exit={{ scale: 0.8, opacity: 0 }}
                  layout
                >
                  <Card className="border-none shadow-sm bg-slate-50/50 hover:bg-white hover:shadow-md transition-all group overflow-hidden">
                    <CardContent className="p-3 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg shadow-xs group-hover:bg-cyan-50 transition-colors">
                          <Globe2 className="w-4 h-4 text-cyan-500" />
                        </div>
                        <span className="font-bold text-slate-700 text-sm">{tab.text}</span>
                      </div>

                      <div className="flex items-center gap-6">
                        <RateStar
                          value={tab.rate}
                          onRate={(rating) => handleUpdate(tab.id, rating)}
                        />
                        <button
                          onClick={() => handleRemove(tab.id)}
                          className="text-slate-300 hover:text-red-500 transition-all p-1.5 hover:bg-red-50 rounded-lg group-hover:text-slate-400"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-10 text-slate-400 gap-3 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-100"
            >
              <LangIcon className="w-10 h-10 opacity-20" />
              <p className="text-sm font-medium italic">Aucune langue ajoutée</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-100 shadow-inner">
          <TagInput
            setTags={setTags}
            tags={Tags}
            placeholder="Ex: Français, Anglais, Dioula..."
            label="Ajouter une langue"
          />
          <p className="text-[10px] text-slate-400 mt-3 flex items-center gap-1.5 ml-1">
            <Plus className="w-3 h-3" /> Appuyez sur Entrée pour valider
          </p>
        </div>
      </div>

      <Separator />

      <div className="pt-4 pb-2">
        <Button
          className="w-full h-12 text-lg font-bold bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-cyan-100 rounded-xl flex items-center justify-center gap-2 group"
          onClick={handleSave}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <span className="flex items-center gap-2">
              <Save className="w-5 h-5 animate-pulse" />
              Sauvegarde...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Enregistrer les modifications
            </span>
          )}
        </Button>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-4 text-gray-400 hover:text-gray-600 text-sm font-bold transition-all uppercase tracking-widest"
        >
          Annuler
        </button>
      </div>
    </motion.div>
  );
}
