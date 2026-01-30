"use client";
import { Projets_Info, useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  FileText,
  FolderKanban,
  FolderLock,
  Plus,
  Save,
  Trash2,
  Wand2
} from "lucide-react";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { v4 } from "uuid";
import { useMutationProfile } from "../_Core/useMutationProfile";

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

interface ProjetProps {
  onClose?: () => void;
}

export default function Projets({ onClose }: ProjetProps) {
  const { UserProjets, UserchangeProjetsInfo } = useProfileStore();
  const mutation = useMutationProfile();
  const [isRewriting, setIsRewriting] = useState<number | null>(null);

  const { control, register, handleSubmit, setValue, getValues } = useForm({
    defaultValues: {
      Projets:
        UserProjets.length > 0
          ? UserProjets
          : [
            {
              id: v4(),
              titre: { value: "", style: {} },
              description: { value: "", style: {} },
              lien: { value: "", style: {} },
            },
          ],
    },
  });

  const { remove, append, move, fields } = useFieldArray({
    control,
    name: "Projets",
  });

  // Sauvegarde globale
  const onSubmit = (data: { Projets: Projets_Info }) => {
    UserchangeProjetsInfo(data.Projets);
    mutation.mutate(undefined, {
      onSuccess: () => {
        if (onClose) onClose();
      }
    });
  };

  // Reformulation par IA
  const handleRewrite = async (index: number) => {
    setIsRewriting(index);
    const projectTitle = getValues(`Projets.${index}.titre.value`);
    const rawText = getValues(`Projets.${index}.description.value`);

    if (!rawText) {
      toast.warning("Veuillez d'abord écrire une description du projet.");
      setIsRewriting(null);
      return;
    }

    try {
      const response = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectTitle,
          rawText,
          request_type: "Project_Reformulation",
        }),
      });

      if (!response.ok) throw new Error("Erreur de reformulation");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let generatedText = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          generatedText += chunk;
          setValue(`Projets.${index}.description.value`, generatedText, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }
      }
      toast.success("Description améliorée !");
    } catch (error) {
      console.error(error);
      toast.error("Impossible d'améliorer la description.");
    } finally {
      setIsRewriting(null);
    }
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
        <h2 className="text-2xl font-bold bg-linear-to-r from-emerald-600 to-emerald-800 bg-clip-text text-transparent">
          Réalisations & Projets
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Valorisez vos projets les plus significatifs et vos contributions.
        </p>
      </div>

      <Separator />

      <div className="flex flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {fields.map((el, index) => (
            <motion.div
              key={el.id}
              variants={itemVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.95 }}
              layout
            >
              <Card className="border-none shadow-md bg-slate-50/50 relative group transition-all hover:bg-slate-50">
                {/* Actions flottantes */}
                <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100">
                  {index !== 0 && (
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-8 w-8 bg-white/80 backdrop-blur-sm shadow-sm"
                      onClick={() => move(index, index - 1)}
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </Button>
                  )}
                  {index !== fields.length - 1 && (
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-8 w-8 bg-white/80 backdrop-blur-sm shadow-sm"
                      onClick={() => move(index, index + 1)}
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </Button>
                  )}
                  <Button
                    size="icon"
                    variant="destructive"
                    className="h-8 w-8 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border-none shadow-sm"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>

                <CardHeader className="pb-4 flex-row items-center gap-3 space-y-0">
                  <div className="p-2 bg-emerald-100 rounded-lg shrink-0">
                    <FolderKanban className="w-5 h-5 text-emerald-600" />
                  </div>
                  <CardTitle className="text-lg">Projet {index + 1}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                      <FileText className="w-3.5 h-3.5" /> Titre du projet
                    </Label>
                    <Input
                      {...register(`Projets.${index}.titre.value`)}
                      placeholder="Ex: Application de gestion de stock"
                      className="bg-white border-none shadow-inner h-11 px-4 rounded-xl"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center px-1">
                      <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <FolderLock className="w-3.5 h-3.5" /> Description du projet
                      </Label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRewrite(index)}
                        disabled={isRewriting === index}
                        className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest flex gap-2 border border-emerald-100 transition-all group/ai"
                      >
                        <Wand2 className={`w-3.5 h-3.5 ${isRewriting === index ? "animate-spin" : "group-hover/ai:rotate-12 transition-transform"}`} />
                        {isRewriting === index ? "Reformulation..." : "Améliorer par IA"}
                      </Button>
                    </div>
                    <Textarea
                      {...register(`Projets.${index}.description.value`)}
                      placeholder="Décrivez les technologies utilisées et votre rôle..."
                      className="bg-white border-none shadow-inner rounded-2xl min-h-[120px] p-4 resize-none transition-all focus-visible:ring-1 focus-visible:ring-emerald-100"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                      <ExternalLink className="w-3.5 h-3.5" /> Lien du projet (Optionnel)
                    </Label>
                    <Input
                      {...register(`Projets.${index}.lien.value`)}
                      placeholder="Ex: https://github.com/votre-projet"
                      className="bg-white border-none shadow-inner h-11 px-4 rounded-xl"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.div layout>
          <Button
            onClick={() =>
              append({
                id: v4(),
                titre: { value: "", style: {} },
                description: { value: "", style: {} },
                lien: { value: "", style: {} },
              })
            }
            variant="outline"
            className="w-full border-dashed border-2 py-8 rounded-2xl bg-slate-50/30 hover:bg-slate-50 hover:border-emerald-200 text-gray-500 hover:text-emerald-600 transition-all group"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-bold uppercase tracking-widest text-xs">Ajouter un projet</span>
          </Button>
        </motion.div>
      </div>

      <Separator />

      <div className="pt-4 pb-2">
        <Button
          className="w-full h-12 text-lg font-bold bg-linear-to-r from-emerald-600 to-emerald-800 hover:from-emerald-700 hover:to-emerald-900 transition-all duration-300 shadow-lg shadow-emerald-100 rounded-xl flex items-center justify-center gap-2 group"
          onClick={handleSubmit(onSubmit)}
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
