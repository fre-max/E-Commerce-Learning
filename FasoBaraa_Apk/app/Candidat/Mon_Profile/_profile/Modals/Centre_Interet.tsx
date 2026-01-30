"use client";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import TagInput from "@/components/ui/TagInput";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Heart,
  Music,
  Palmtree,
  Save,
  Sparkles
} from "lucide-react";
import { useState } from "react";
import { useMutationProfile } from "../_Core/useMutationProfile";

// Animation des conteneurs
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

interface Tag {
  id: string;
  text: string;
  rate?: number;
}

interface InteretProps {
  onClose?: () => void;
}

export default function Interet({ onClose }: InteretProps) {
  const { UserCentresInteret, UserchangeInteretInfo } = useProfileStore();
  const mutation = useMutationProfile();

  // Initialisation de l'état en extrayant le texte de l'objet du store
  const [Tags, SetTags] = useState<Tag[]>(
    UserCentresInteret.map((item) => ({
      ...item,
      text: item.text.value,
    }))
  );

  const handleSave = () => {
    // Conversion vers la structure du store
    const storeData = Tags.map((tag) => ({
      ...tag,
      text: { value: tag.text, style: {} },
    }));
    UserchangeInteretInfo(storeData);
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
        <h2 className="text-2xl font-bold bg-linear-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
          Passions & Loisirs
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Partagez vos centres d'intérêt pour donner une touche personnelle à votre profil.
        </p>
      </div>

      <Separator />

      <div className="space-y-6">
        {/* Suggestion visuelle de catégories */}
        <div className="flex flex-wrap gap-2 py-2">
          {[
            { label: "Sport", icon: Gamepad2, color: "text-blue-500", bg: "bg-blue-50" },
            { label: "Culture", icon: Music, color: "text-purple-500", bg: "bg-purple-50" },
            { label: "Voyage", icon: Palmtree, color: "text-emerald-500", bg: "bg-emerald-50" }
          ].map((cat, i) => (
            <div key={i} className={`${cat.bg} ${cat.color} px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border border-white shadow-sm`}>
              <cat.icon className="w-3 h-3" />
              {cat.label}
            </div>
          ))}
        </div>

        <div className="bg-slate-50/80 p-6 rounded-2xl border border-slate-100 shadow-inner relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Heart className="w-24 h-24 text-rose-500 -rotate-12" />
          </div>

          <TagInput
            label="Ajouter un centre d'intérêt"
            setTags={SetTags}
            tags={Tags}
            placeholder="Ex: Lecture, Football, Voyage..."
          />

          <p className="text-[10px] text-slate-400 mt-4 flex items-center gap-1.5 ml-1">
            <Sparkles className="w-3 h-3 text-orange-400" /> Appuyez sur Entrée pour valider vos thématiques
          </p>
        </div>
      </div>

      <Separator />

      <div className="pt-4 pb-2">
        <Button
          className="w-full h-12 text-lg font-bold bg-linear-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 transition-all duration-300 shadow-lg shadow-rose-100 rounded-xl flex items-center justify-center gap-2 group"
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
