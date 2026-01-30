"use client";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import TagInput from "@/components/ui/TagInput";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import {
  Plus,
  Save,
  Sparkles,
  Target,
  UserCircle2,
  Zap
} from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";

// Animation des conteneurs
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Animation des cartes individuelles
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

interface AboutInfoProps {
  onClose?: () => void;
}

export default function About_Info({ onClose }: AboutInfoProps) {
  const { UserPersonal_Info, UserchangePersoInfo } = useProfileStore();
  const [tags, setTags] = useState<{ id: string; text: string }[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const { register, handleSubmit, setValue, getValues, control } = useForm({
    defaultValues: {
      description: UserPersonal_Info.description?.value || "",
      objective: UserPersonal_Info.objective?.value || "",
    },
  });

  // Initialisation des tags depuis le store
  useEffect(() => {
    if (UserPersonal_Info.strengths) {
      setTags(
        UserPersonal_Info.strengths.map((text) => ({
          id: text,
          text: text,
        }))
      );
    }
  }, [UserPersonal_Info.strengths]);

  // Génération de bio par l'IA
  const handleGenerateBio = async () => {
    setIsGenerating(true);
    const currentBio = getValues("description");
    const profession = UserPersonal_Info.profession?.value;
    const strengths = tags.map((t) => t.text);

    try {
      const response = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profession,
          strengths,
          currentBio,
          request_type: "Bio_Generation",
        }),
      });

      if (!response.ok) throw new Error("Erreur de génération");

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let generatedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        generatedText += chunk;

        setValue("description", generatedText, {
          shouldValidate: false,
          shouldDirty: true,
          shouldTouch: true,
        });
      }

      toast.success("Bio générée par l'IA !");
    } catch (error) {
      toast.error("Échec de la génération.");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = (data: { description: string; objective: string }) => {
    UserchangePersoInfo({
      ...UserPersonal_Info,
      description: {
        ...UserPersonal_Info.description,
        value: data.description,
      },
      objective: {
        ...UserPersonal_Info.objective,
        value: data.objective,
      },
      strengths: tags.map((t) => t.text),
    });
    toast.success("Modifications enregistrées !");
    if (onClose) onClose();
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
        <h2 className="text-2xl font-bold bg-linear-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
          Profil & Ambitions
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Valorisez votre parcours et définissez vos objectifs de carrière.
        </p>
      </div>

      <Separator />

      <div className="flex flex-col gap-6">
        {/* Bio Section */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-slate-50/50 overflow-hidden">
            <CardContent className="p-6 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <UserCircle2 className="w-4 h-4 text-violet-500" /> Bio Professionnelle
                </Label>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateBio}
                  disabled={isGenerating}
                  className="bg-violet-50 text-violet-600 hover:bg-violet-100 h-8 rounded-full text-[10px] font-bold uppercase tracking-widest flex gap-2 border border-violet-100 ring-0 group/ai transition-all"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGenerating ? "animate-spin text-violet-400" : "group-hover/ai:rotate-12 transition-transform"}`} />
                  {isGenerating ? "Rédaction..." : "Boost IA"}
                </Button>
              </div>

              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    placeholder="Présentez-vous en quelques lignes, vos succès, vos valeurs..."
                    className="min-h-[140px] bg-white border-none shadow-inner p-4 rounded-xl resize-none focus-visible:ring-1 focus-visible:ring-violet-200 transition-all font-medium leading-relaxed"
                  />
                )}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Objectives Section */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-slate-50/50 overflow-hidden">
            <CardContent className="p-6 flex flex-col gap-4">
              <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Target className="w-4 h-4 text-fuchsia-500" /> Objectif de carrière
              </Label>
              <Textarea
                {...register("objective")}
                placeholder="Quelle est la prochaine étape de votre parcours ?"
                className="min-h-[100px] bg-white border-none shadow-inner p-4 rounded-xl resize-none focus-visible:ring-1 focus-visible:ring-fuchsia-100 transition-all font-medium"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Strengths Section */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-slate-50/50 overflow-hidden">
            <CardContent className="p-6 flex flex-col gap-4">
              <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-400" /> Vos Atouts Majeurs
              </Label>
              <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-inner">
                <TagInput
                  label="Ajouter un atout"
                  setTags={setTags}
                  tags={tags}
                  placeholder="Ex: Leadership, Résilience..."
                />
              </div>
              <p className="text-[10px] text-slate-400 italic ml-1 flex items-center gap-1.5">
                <Plus className="w-3 h-3" /> Appuyez sur Entrée pour valider chaque atout
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Separator />

      <div className="pt-4 pb-2">
        <Button
          className="w-full h-12 text-lg font-bold bg-linear-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 transition-all duration-300 shadow-lg shadow-violet-100 rounded-xl flex items-center justify-center gap-2 group"
          onClick={handleSubmit(onSubmit)}
        >
          <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Enregistrer le profil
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




