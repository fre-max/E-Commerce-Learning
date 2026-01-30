"use client";
import { Competence, useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RateStar } from "@/components/ui/RateStar";
import { Separator } from "@/components/ui/separator";
import TagInput from "@/components/ui/TagInput";
import { cn } from "@/lib/utils/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Cpu,
  HeartHandshake,
  Plus,
  Save,
  Sparkles,
  Trash2
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useMutationProfile } from "../_Core/useMutationProfile";

// Animation des conteneurs
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

// Animation des badges de compétences
const itemVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 400, damping: 25 } }
};

interface Tag {
  id: string;
  text: string;
  rate?: number;
}

interface SkillsProps {
  onClose?: () => void;
}

export default function Skills({ onClose }: SkillsProps) {
  const {
    UserSkills,
    UserchangeSkillsInfo,
    UserSkillsTech,
    UserchangeSkillsTechInfo,
    UserPersonal_Info
  } = useProfileStore();

  const mutation = useMutationProfile();
  const [activeTab, setActiveTab] = useState<"tech" | "soft">("tech");
  const [isSuggesting, setIsSuggesting] = useState(false);

  // États locaux pour gérer les deux listes de compétences
  const [techTags, setTechTags] = useState<Tag[]>([]);
  const [softTags, setSoftTags] = useState<Tag[]>([]);

  // Initialisation au montage
  useEffect(() => {
    if (UserSkillsTech) {
      setTechTags(UserSkillsTech.map(s => ({ ...s, text: s.text?.value || "" })));
    }
    if (UserSkills) {
      setSoftTags(UserSkills.map(s => ({ ...s, text: s.text?.value || "" })));
    }
  }, [UserSkills, UserSkillsTech]);

  const currentTags = activeTab === "tech" ? techTags : softTags;
  const setCurrentTags = activeTab === "tech" ? setTechTags : setSoftTags;

  const handleUpdate = (id: string, newRate: number) => {
    setCurrentTags((prev) =>
      prev.map((item) => (item.id === id ? { ...item, rate: newRate } : item))
    );
  };

  const handleRemove = (id: string) => {
    setCurrentTags((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    // Conversion vers la structure du store pour les deux types
    const techStoreData: Competence = techTags.map((tag) => ({
      id: tag.id,
      text: { value: tag.text, style: {} },
      rate: tag.rate,
    }));

    const softStoreData: Competence = softTags.map((tag) => ({
      id: tag.id,
      text: { value: tag.text, style: {} },
      rate: tag.rate,
    }));

    // Mise à jour de Zustand
    UserchangeSkillsTechInfo(techStoreData);
    UserchangeSkillsInfo(softStoreData);

    // Synchronisation Firestore
    mutation.mutate(undefined, {
      onSuccess: () => {
        if (onClose) onClose();
      }
    });
  };

  const handleSuggestSkills = async () => {
    setIsSuggesting(true);
    const profession = UserPersonal_Info.profession?.value;
    const currentSkillsStrings = currentTags.map((t) => t.text);

    try {
      const response = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profession,
          currentSkills: currentSkillsStrings,
          request_type: activeTab === "tech" ? "Technical_Skill_Suggestion" : "Soft_Skill_Suggestion",
        }),
      });

      if (!response.ok) throw new Error("Erreur de suggestion");

      const text = await response.text();
      const suggestions = text.split(",").map((s) => s.trim().replace(/\.$/, ""));

      const newTags = suggestions
        .filter((s) => s && !currentTags.some((t) => t.text.toLowerCase() === s.toLowerCase()))
        .map((s) => ({
          id: Math.random().toString(36).substr(2, 9),
          text: s,
          rate: 3,
        }));

      if (newTags.length > 0) {
        setCurrentTags((prev) => [...prev, ...newTags]);
        toast.success(`${newTags.length} suggestions ajoutées !`);
      } else {
        toast.info("Aucune nouvelle suggestion trouvée.");
      }
    } catch (error) {
      console.error("❌ [AI Skills] Error:", error);
      toast.error("Échec de la génération par IA.");
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full flex flex-col gap-6 py-2"
    >
      {/* En-tête avec Sélecteur Premium */}
      <div className="flex flex-col gap-6 px-1">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              {activeTab === "tech" ? "Expertise Technique" : "Savoir-être & Soft Skills"}
            </h2>
            <p className="text-gray-500 font-medium text-sm">
              Validez vos acquis et listez vos {activeTab === "tech" ? "technologies" : "qualités humaines"}.
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleSuggestSkills}
            disabled={isSuggesting}
            className="bg-violet-50 text-violet-600 hover:bg-violet-100 hover:text-violet-700 h-9 rounded-xl text-[10px] font-bold uppercase tracking-widest flex gap-2 border border-violet-100 transition-all group/ai ring-0"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isSuggesting ? "animate-spin text-violet-400" : "group-hover/ai:rotate-12 transition-transform"}`} />
            {isSuggesting ? "IA..." : "Booster par IA"}
          </Button>
        </div>

        {/* Sélecteur de type de compétence */}
        <div className="flex p-1 bg-slate-100/80 rounded-2xl border border-slate-200/50 shadow-inner">
          <button
            onClick={() => setActiveTab("tech")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300",
              activeTab === "tech"
                ? "bg-white text-violet-600 shadow-sm"
                : "text-slate-400 hover:text-slate-600"
            )}
          >
            <Cpu className={cn("w-4 h-4", activeTab === "tech" ? "text-violet-500" : "text-slate-400")} />
            Technique
          </button>
          <button
            onClick={() => setActiveTab("soft")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300",
              activeTab === "soft"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-400 hover:text-slate-600"
            )}
          >
            <HeartHandshake className={cn("w-4 h-4", activeTab === "soft" ? "text-indigo-500" : "text-slate-400")} />
            Savoir-être
          </button>
        </div>
      </div>

      <Separator />

      {/* Zone de listage */}
      <div className="space-y-3 min-h-[300px]">
        <AnimatePresence mode="popLayout">
          {currentTags.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {currentTags.map((tab) => (
                <motion.div
                  key={tab.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  exit={{ scale: 0.8, opacity: 0, filter: "blur(4px)" }}
                  layout
                >
                  <Card className="border-none shadow-sm bg-slate-50/50 hover:bg-white hover:shadow-md transition-all group overflow-hidden">
                    <CardContent className="p-3 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "p-2 bg-white rounded-lg shadow-xs transition-colors",
                          activeTab === "tech" ? "group-hover:bg-violet-50" : "group-hover:bg-indigo-50"
                        )}>
                          {activeTab === "tech" ? (
                            <BrainCircuit className="w-4 h-4 text-violet-500" />
                          ) : (
                            <HeartHandshake className="w-4 h-4 text-indigo-500" />
                          )}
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
              className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-100"
            >
              <div className="p-5 bg-white rounded-full shadow-inner opacity-20">
                {activeTab === "tech" ? <Cpu className="w-12 h-12" /> : <HeartHandshake className="w-12 h-12" />}
              </div>
              <p className="text-sm font-medium italic text-slate-300">
                Aucune compétence {activeTab === "tech" ? "technique" : "relationnelle"} ajoutée.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Zone d'ajout */}
      <div className="pt-4 border-t border-slate-100">
        <div className="p-5 bg-slate-50/80 rounded-2xl border border-slate-100 shadow-inner">
          <TagInput
            setTags={setCurrentTags}
            tags={currentTags}
            placeholder={activeTab === "tech" ? "React, Python, Cloud..." : "Esprit d'équipe, Curiosité..."}
            label={`Ajouter une compétence ${activeTab === "tech" ? "technique" : "sociale"}`}
          />
          <p className="text-[10px] text-slate-400 mt-3 flex items-center gap-1.5 ml-1">
            <Plus className="w-3 h-3" /> Appuyez sur Entrée pour valider.
          </p>
        </div>
      </div>

      <Separator />

      {/* Actions de sauvegarde */}
      <div className="pt-4 pb-2">
        <Button
          className={cn(
            "w-full h-14 text-lg font-black transition-all duration-500 shadow-xl rounded-2xl flex items-center justify-center gap-3 group active:scale-95",
            activeTab === "tech"
              ? "bg-linear-to-r from-violet-600 to-indigo-600 hover:shadow-violet-200"
              : "bg-linear-to-r from-indigo-600 to-blue-600 hover:shadow-indigo-200",
            mutation.isPending && "animate-pulse"
          )}
          onClick={handleSave}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <span className="flex items-center gap-2">
              <Save className="w-6 h-6 animate-spin" />
              Validation...
            </span>
          ) : (
            <>
              <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="uppercase tracking-widest">Enregistrer tout mon expertise</span>
            </>
          )}
        </Button>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-6 text-slate-300 hover:text-slate-500 text-[10px] font-black transition-all uppercase tracking-[0.3em] py-2"
        >
          Abandonner les changements
        </button>
      </div>
    </motion.div>
  );
}
