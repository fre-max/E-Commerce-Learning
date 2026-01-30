"use client";
import { Etude_Info, useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Calandar } from "@/components/Calandar";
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
  BookOpen,
  Calendar as CalendarIcon,
  GraduationCap,
  Plus,
  Save,
  School,
  Sparkles,
  Trash2,
  Wand2
} from "lucide-react";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutationProfile } from "../_Core/useMutationProfile";
import DiplomeAutoFillModal from "./DiplomeAutoFillModal";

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

interface EtudeProps {
  onClose?: () => void;
}

export default function Etude({ onClose }: EtudeProps) {
  const { UserEtude, UserchangeEtudeInfo } = useProfileStore();
  const mutation = useMutationProfile();
  const [isRewriting, setIsRewriting] = useState<number | null>(null);

  const {
    getValues,
    setValue,
    control,
    register,
    handleSubmit,
  } = useForm({
    defaultValues: {
      Etude: UserEtude && UserEtude.length > 0 ? UserEtude : [
        {
          id: "",
          diplome: { value: "" },
          ecole: { value: "" },
          dateDebut: { value: "" },
          dateFin: { value: "" },
          description: { value: "" },
        },
      ],
    },
  });

  const { remove, append, move, fields } = useFieldArray({
    control,
    name: "Etude",
  });

  // Sauvegarde globale
  const onSubmit = (data: { Etude: Etude_Info }) => {
    UserchangeEtudeInfo(data.Etude);
    mutation.mutate(undefined, {
      onSuccess: () => {
        if (onClose) onClose();
      }
    });
  };

  const [isAutoFillOpen, setIsAutoFillOpen] = useState(false);

  const handleAutoFillConfirm = (generatedDiplomes: any[]) => {
    // On ajoute l'ID manquant
    const diplomesWithId = generatedDiplomes.map(d => ({ ...d, id: "" }));

    // Si la liste est vide ou ne contient qu'un élément vide par défaut, on remplace
    const currentValues = getValues("Etude");
    if (currentValues.length === 0 || (currentValues.length === 1 && !currentValues[0].diplome?.value)) {
      setValue("Etude", diplomesWithId);
    } else {
      // Sinon on ajoute à la suite
      append(diplomesWithId);
    }
    toast.success("Parcours généré et ajouté avec succès !");
  };

  const handleRewrite = async (index: number) => {
    setIsRewriting(index);
    const degree = getValues(`Etude.${index}.diplome.value`);
    const rawText = getValues(`Etude.${index}.description.value`);

    if (!rawText) {
      toast.warning("Veuillez d'abord écrire une description.");
      setIsRewriting(null);
      return;
    }

    try {
      const response = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          degree,
          rawText,
          request_type: "Study_Reformulation",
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
          setValue(`Etude.${index}.description.value`, generatedText, {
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
        <h2 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Études & Diplômes
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Valorisez votre parcours académique et vos diplômes.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            console.log("Opening AutoFill Modal");
            setIsAutoFillOpen(true);
          }}
          className="w-fit mt-2 bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100 hover:text-indigo-700 font-bold uppercase tracking-wide text-xs"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Assistant Parcours IA
        </Button>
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
                  <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Diplôme {index + 1}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                        <BookOpen className="w-3.5 h-3.5" /> Diplôme obtenu
                      </Label>
                      <Input
                        {...register(`Etude.${index}.diplome.value`)}
                        placeholder="Ex: Master en Informatique"
                        className="bg-white border-none shadow-inner h-11 px-4 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                        <School className="w-3.5 h-3.5" /> École / Université
                      </Label>
                      <Input
                        {...register(`Etude.${index}.ecole.value`)}
                        placeholder="Ex: Université de Ouagadougou"
                        className="bg-white border-none shadow-inner h-11 px-4 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                        <CalendarIcon className="w-3.5 h-3.5" /> Date de début
                      </Label>
                      <Calandar
                        control={control}
                        name={`Etude.${index}.dateDebut.value`}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                        <CalendarIcon className="w-3.5 h-3.5" /> Date de fin
                      </Label>
                      <Calandar
                        control={control}
                        name={`Etude.${index}.dateFin.value`}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center px-1">
                      <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Description / Spécialité
                      </Label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRewrite(index)}
                        disabled={isRewriting === index}
                        className="bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest flex gap-2 border border-blue-100 transition-all group/ai"
                      >
                        <Wand2 className={`w-3.5 h-3.5 ${isRewriting === index ? "animate-spin" : "group-hover/ai:rotate-12 transition-transform"}`} />
                        {isRewriting === index ? "Reformulation..." : "Améliorer par IA"}
                      </Button>
                    </div>
                    <Textarea
                      {...register(`Etude.${index}.description.value`)}
                      placeholder="Détails sur votre spécialisation, mentions, etc..."
                      className="bg-white border-none shadow-inner rounded-2xl min-h-[100px] p-4 resize-none transition-all focus-visible:ring-1 focus-visible:ring-blue-100"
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
                id: "",
                diplome: { value: "" },
                ecole: { value: "" },
                dateDebut: { value: "" },
                dateFin: { value: "" },
                description: { value: "" },
              })
            }
            variant="outline"
            className="w-full border-dashed border-2 py-8 rounded-2xl bg-slate-50/30 hover:bg-slate-50 hover:border-blue-200 text-gray-500 hover:text-blue-600 transition-all group"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-bold uppercase tracking-widest text-xs">Ajouter un diplôme</span>
          </Button>
        </motion.div>
      </div>

      <Separator />

      <div className="pt-4 pb-2">
        <Button
          className="w-full h-12 text-lg font-bold bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg shadow-blue-100 rounded-xl flex items-center justify-center gap-2 group"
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

      <DiplomeAutoFillModal
        open={isAutoFillOpen}
        onOpenChange={setIsAutoFillOpen}
        onConfirm={handleAutoFillConfirm}
      />
    </motion.div>
  );
}
