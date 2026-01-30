"use client";
import { Personal_Info, useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import Add_photo from "@/components/Add_photo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils/utils";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Camera,
  Flag,
  Mail,
  MapPin,
  Phone,
  Save,
  Target,
  User,
  Wand2
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutationProfile } from "../_Core/useMutationProfile";

// Animation des conteneurs
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Animation des éléments individuels
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

interface PersonalProps {
  onClose?: () => void;
}

export default function Personal({ onClose }: PersonalProps) {
  const { UserPersonal_Info, UserchangePersoInfo } = useProfileStore();
  const mutation = useMutationProfile();
  const [isRewriting, setIsRewriting] = useState(false);

  const {
    getValues,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Personal_Info>({
    defaultValues: UserPersonal_Info,
  });

  // Sauvegarde des données
  const onSubmit = (data: Personal_Info) => {
    // Met à jour Zustand puis synchronise avec Firestore
    UserchangePersoInfo(data);
    mutation.mutate(undefined, {
      onSuccess: () => {
        if (onClose) onClose();
      }
    });
  };

  // Reformulation par IA
  const handleRewrite = async () => {
    setIsRewriting(true);
    const rawText = getValues("description.value");

    if (!rawText) {
      toast.warning("Veuillez d'abord écrire une courte biographie.");
      setIsRewriting(false);
      return;
    }

    try {
      const response = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText,
          request_type: "Bio_Reformulation",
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
          setValue("description.value", generatedText, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }
      }
      toast.success("Biographie améliorée !");
    } catch (error) {
      console.error(error);
      toast.error("Impossible d'améliorer la biographie.");
    } finally {
      setIsRewriting(false);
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
        <h2 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Informations Personnelles
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Complétez votre identité pour attirer les recruteurs.
        </p>
      </div>

      <Separator />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Section Photo & Identité */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-slate-50/50">
            <CardHeader className="pb-4 flex-row items-center gap-3 space-y-0">
              <div className="p-2 bg-blue-100 rounded-lg">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Identité</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="relative group mx-auto md:mx-0">
                  <Add_photo
                    initialUrl={typeof UserPersonal_Info?.photoProfil?.value === 'string' ? UserPersonal_Info.photoProfil.value : undefined}
                    onUrlChange={(url) => {
                      setValue("photoProfil.value", url, { shouldDirty: true, shouldTouch: true });
                    }}
                  />
                  <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-full shadow-lg border border-slate-100 text-blue-600">
                    <Camera className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label className={`text-xs font-bold uppercase tracking-widest ml-1 ${errors.nom?.value ? "text-red-500" : "text-gray-400"}`}>Nom *</Label>
                    <Input
                      {...register("nom.value", { required: true })}
                      placeholder="Ouédraogo"
                      className={cn(
                        "bg-white border-none shadow-inner h-11 px-4 rounded-xl focus-visible:ring-1",
                        errors.nom?.value && "ring-1 ring-red-500"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className={`text-xs font-bold uppercase tracking-widest ml-1 ${errors.prenom?.value ? "text-red-500" : "text-gray-400"}`}>Prénom *</Label>
                    <Input
                      {...register("prenom.value", { required: true })}
                      placeholder="Abdoul Karim"
                      className={cn(
                        "bg-white border-none shadow-inner h-11 px-4 rounded-xl focus-visible:ring-1",
                        errors.prenom?.value && "ring-1 ring-red-500"
                      )}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label className={`text-xs font-bold uppercase tracking-widest ml-1 flex items-center gap-2 ${errors.profession?.value ? "text-red-500" : "text-gray-400"}`}>
                      <Briefcase className="w-3 h-3" /> Profession actuelle *
                    </Label>
                    <Input
                      {...register("profession.value", { required: true })}
                      placeholder="Développeur Full Stack"
                      className={cn(
                        "bg-white border-none shadow-inner h-11 px-4 rounded-xl focus-visible:ring-1",
                        errors.profession?.value && "ring-1 ring-red-500"
                      )}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Section Coordonnées */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-slate-50/50">
            <CardHeader className="pb-4 flex-row items-center gap-3 space-y-0">
              <div className="p-2 bg-green-100 rounded-lg">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <CardTitle className="text-lg">Contact & Localisation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Mail className="w-3 h-3" /> Email
                  </Label>
                  <Input {...register("email.value")} type="email" placeholder="exemple@mail.com" className="bg-white border-none shadow-inner h-11 px-4 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Phone className="w-3 h-3" /> Téléphone
                  </Label>
                  <Input {...register("telephone.value")} type="tel" placeholder="+226 70 00 00 00" className="bg-white border-none shadow-inner h-11 px-4 rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Adresse de résidence
                </Label>
                <Input {...register("adresse.value")} placeholder="Ouagadougou, Burkina Faso" className="bg-white border-none shadow-inner h-11 px-4 rounded-xl" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Section Informations Complémentaires */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-slate-50/50">
            <CardHeader className="pb-4 flex-row items-center gap-3 space-y-0">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Target className="w-5 h-5 text-amber-600" />
              </div>
              <CardTitle className="text-lg">Informations Complémentaires</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> Âge
                  </Label>
                  <Input {...register("age.value")} type="number" placeholder="25" className="bg-white border-none shadow-inner h-11 px-4 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Flag className="w-3 h-3" /> Nationalité
                  </Label>
                  <Input {...register("nationalité.value")} placeholder="Burkinabè" className="bg-white border-none shadow-inner h-11 px-4 rounded-xl" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Biographie mini</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleRewrite}
                    disabled={isRewriting}
                    className="bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest flex gap-2 border border-blue-100 transition-all group/ai"
                  >
                    <Wand2 className={`w-3.5 h-3.5 ${isRewriting ? "animate-spin" : "group-hover/ai:rotate-12 transition-transform"}`} />
                    {isRewriting ? "Reformulation..." : "Améliorer par IA"}
                  </Button>
                </div>
                <Textarea
                  {...register("description.value")}
                  placeholder="Apprenez-en plus aux recruteurs sur vous..."
                  className="bg-white border-none shadow-inner rounded-2xl min-h-[120px] p-4 resize-none focus-visible:ring-1 focus-visible:ring-blue-100"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer Actions */}
        <div className="pt-6 pb-2">
          <Button
            type="submit"
            className="w-full h-12 text-lg font-bold bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-blue-100 rounded-xl flex items-center justify-center gap-2 group"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <span className="flex items-center gap-2">
                <Save className="w-5 h-5 animate-pulse" />
                Enregistrement...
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
      </form>
    </motion.div>
  );
}
