"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from "@/components/ui/stepper";
import TagInput from "@/components/ui/TagInput";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Rocket,
  Save,
  Sparkles,
  Target,
  Wallet
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useMutationProfile } from "../_Core/useMutationProfile";
import { useProfileStore } from "../_Core/useProfileStore";

interface PreferenceProps {
  onClose?: () => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 30 : -30,
    opacity: 0,
    filter: "blur(4px)"
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)"
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 30 : -30,
    opacity: 0,
    filter: "blur(4px)"
  })
};

export default function Preference_Info({ onClose }: PreferenceProps) {
  const { UserPreferences, UserchangePreferences } = useProfileStore();
  const mutation = useMutationProfile();
  const [activeStep, setActiveStep] = useState(1);
  const [direction, setDirection] = useState(0);

  const toTags = (arr: string[]) => arr.map((text, i) => ({ id: i.toString(), text }));
  const fromTags = (tags: { id: string; text: string }[]) => tags.map(t => t.text);

  const [positions, setPositions] = useState<{ id: string; text: string }[]>([]);
  const [sectors, setSectors] = useState<{ id: string; text: string }[]>([]);
  const [locations, setLocations] = useState<{ id: string; text: string }[]>([]);

  const [contractTypes, setContractTypes] = useState<string[]>([]);
  const [workModes, setWorkModes] = useState<string[]>([]);

  const { register, handleSubmit, setValue } = useForm({
    defaultValues: {
      salaryMin: UserPreferences?.salaryRange?.min?.toString() || "600000",
      salaryMax: UserPreferences?.salaryRange?.max?.toString() || "1000000",
      availability: UserPreferences?.availability || "",
    },
  });

  useEffect(() => {
    if (UserPreferences) {
      setPositions(toTags(UserPreferences.positions || []));
      setSectors(toTags(UserPreferences.sectors || []));
      setLocations(toTags(UserPreferences.locations || []));
      setContractTypes(UserPreferences.contractTypes || []);
      setWorkModes(UserPreferences.workMode || []);

      setValue("salaryMin", UserPreferences.salaryRange?.min?.toString() || "0");
      setValue("salaryMax", UserPreferences.salaryRange?.max?.toString() || "0");
      setValue("availability", UserPreferences.availability || "");
    }
  }, [UserPreferences, setValue]);

  const contractOptions = ["CDI", "CDD", "Freelance", "Stage", "Alternance"];
  const workModeOptions = ["Présentiel", "Remote", "Hybride"];

  const toggleSelection = (array: string[], setArray: (arr: string[]) => void, value: string) => {
    if (array.includes(value)) {
      setArray(array.filter(item => item !== value));
    } else {
      setArray([...array, value]);
    }
  };

  const handleNext = () => {
    if (activeStep < 3) {
      setDirection(1);
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 1) {
      setDirection(-1);
      setActiveStep(prev => prev - 1);
    }
  };

  const onSubmit = (data: any) => {
    const updatedPreferences = {
      positions: fromTags(positions),
      sectors: fromTags(sectors),
      contractTypes,
      salaryRange: {
        min: parseInt(data.salaryMin) || 0,
        max: parseInt(data.salaryMax) || 0,
      },
      locations: fromTags(locations),
      availability: data.availability,
      workMode: workModes,
    };

    UserchangePreferences(updatedPreferences);
    mutation.mutate(undefined, {
      onSuccess: () => {
        if (onClose) onClose();
      }
    });
  };

  const steps = [
    { title: "Ciblage", icon: <Briefcase className="size-4" />, color: "from-emerald-500 to-green-600" },
    { title: "Conditions", icon: <Compass className="size-4" />, color: "from-orange-500 to-red-600" },
    { title: "Attentes", icon: <Wallet className="size-4" />, color: "from-blue-500 to-indigo-600" }
  ];

  const currentStep = steps[activeStep - 1];

  return (
    <div className="w-full flex flex-col gap-6 p-1 min-h-[500px]">
      {/* En-tête Dynamique */}
      <div className="flex flex-col gap-1 px-1">
        <h2 className={`text-2xl font-bold bg-linear-to-r ${currentStep.color} bg-clip-text text-transparent transition-all duration-500`}>
          {currentStep.title} de carrière
        </h2>
        <p className="text-gray-500 font-medium text-sm">
          Étape {activeStep} sur 3 — Définissez vos critères idéaux.
        </p>
      </div>

      {/* Stepper Premium */}
      <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 shadow-inner">
        <Stepper value={activeStep} className="w-full justify-between">
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <StepperItem step={i + 1} className="flex-1">
                <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => { setDirection(i + 1 > activeStep ? 1 : -1); setActiveStep(i + 1); }}>
                  <StepperIndicator className={`size-10 shadow-md transition-all duration-300 ${activeStep === i + 1 ? `bg-linear-to-br ${step.color} text-white border-none scale-110` : "bg-white text-slate-400 group-hover:bg-slate-100"}`}>
                    {step.icon}
                  </StepperIndicator>
                  <StepperTitle className={`text-[9px] uppercase tracking-widest font-black transition-colors ${activeStep === i + 1 ? "text-slate-800" : "text-slate-400"}`}>
                    {step.title}
                  </StepperTitle>
                </div>
              </StepperItem>
              {i < steps.length - 1 && <StepperSeparator className={`mt-5 transition-colors duration-500 ${activeStep > i + 1 ? "bg-green-500" : "bg-slate-200"}`} />}
            </React.Fragment>
          ))}
        </Stepper>
      </div>

      <Separator />

      {/* Zone de contenu animée */}
      <div className="relative overflow-hidden flex-1 flex flex-col min-h-[300px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="w-full h-full flex flex-col"
          >
            {activeStep === 1 && (
              <div className="space-y-6 flex-1">
                <Card className="border-none shadow-xl shadow-emerald-500/5 bg-linear-to-br from-white to-emerald-50/20 overflow-hidden group">
                  <div className="h-1.5 w-full bg-linear-to-r from-emerald-500 to-green-600 opacity-80" />
                  <CardHeader className="pb-3 flex-row items-center gap-4 space-y-0">
                    <div className="p-3 bg-emerald-100 rounded-2xl shadow-inner group-hover:rotate-6 transition-transform">
                      <Target className="w-5 h-5 text-emerald-600" />
                    </div>
                    <CardTitle className="text-xl font-black text-slate-800 tracking-tight">Postes & Secteurs</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-2">
                    <div className="space-y-3">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                        <Rocket className="w-3 h-3" /> Vos Ambitions
                      </Label>
                      <div className="bg-white/80 p-2 rounded-2xl border border-slate-100 shadow-inner">
                        <TagInput
                          placeholder="Ex: Lead Developer, Product Manager..."
                          setTags={setPositions}
                          tags={positions}
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-amber-400" /> Domaines de Prédilection
                      </Label>
                      <div className="bg-white/80 p-2 rounded-2xl border border-slate-100 shadow-inner">
                        <TagInput
                          placeholder="Ex: Fintech, IA, E-commerce..."
                          setTags={setSectors}
                          tags={sectors}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeStep === 2 && (
              <div className="space-y-6 flex-1">
                <Card className="border-none shadow-xl shadow-orange-500/5 bg-linear-to-br from-white to-orange-50/20 overflow-hidden group">
                  <div className="h-1.5 w-full bg-linear-to-r from-orange-500 to-red-600 opacity-80" />
                  <CardHeader className="pb-3 flex-row items-center gap-4 space-y-0">
                    <div className="p-3 bg-orange-100 rounded-2xl shadow-inner group-hover:rotate-6 transition-transform">
                      <Compass className="w-5 h-5 text-orange-600" />
                    </div>
                    <CardTitle className="text-xl font-black text-slate-800 tracking-tight">Environnement</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8 pt-2">
                    <div className="space-y-4">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1">Modalités de Contrat</Label>
                      <div className="flex flex-wrap gap-2">
                        {contractOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleSelection(contractTypes, setContractTypes, option)}
                            className={`px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all duration-300 border-2 ${contractTypes.includes(option)
                              ? "bg-linear-to-r from-orange-500 to-red-600 text-white border-none shadow-lg shadow-orange-200 scale-105"
                              : "bg-white text-slate-500 border-slate-100 hover:border-orange-200"
                              }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1">Culture de Travail</Label>
                      <div className="flex flex-wrap gap-3">
                        {workModeOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleSelection(workModes, setWorkModes, option)}
                            className={`px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 border-2 ${workModes.includes(option)
                              ? "bg-linear-to-r from-violet-600 to-indigo-600 text-white border-none shadow-lg shadow-indigo-200 scale-105"
                              : "bg-white text-slate-500 border-slate-100 hover:border-violet-200"
                              }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                        <MapPin className="w-3 h-3" /> Mobilité Géographique
                      </Label>
                      <div className="bg-white/80 p-2 rounded-2xl border border-slate-100 shadow-inner">
                        <TagInput
                          placeholder="Ex: Abidjan, Ouagadougou, Europe..."
                          setTags={setLocations}
                          tags={locations}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeStep === 3 && (
              <div className="space-y-6 flex-1">
                <Card className="border-none shadow-xl shadow-blue-500/5 bg-linear-to-br from-white to-blue-50/20 overflow-hidden group">
                  <div className="h-1.5 w-full bg-linear-to-r from-blue-500 to-indigo-600 opacity-80" />
                  <CardHeader className="pb-3 flex-row items-center gap-4 space-y-0">
                    <div className="p-3 bg-blue-100 rounded-2xl shadow-inner group-hover:rotate-6 transition-transform">
                      <Wallet className="w-5 h-5 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl font-black text-slate-800 tracking-tight">Finances & Temps</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8 pt-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1">Rémunération Min (FCFA)</Label>
                        <div className="relative group/field">
                          <Input {...register("salaryMin")} type="number" className="bg-white border-2 border-slate-50 shadow-inner h-14 pl-12 rounded-2xl font-black text-lg text-emerald-600 focus-visible:ring-indigo-200 transition-all" />
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 font-black">€</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1">Rémunération Max (FCFA)</Label>
                        <div className="relative group/field">
                          <Input {...register("salaryMax")} type="number" className="bg-white border-2 border-slate-50 shadow-inner h-14 pl-12 rounded-2xl font-black text-lg text-emerald-600 focus-visible:ring-indigo-200 transition-all" />
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 font-black">€</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1">Disponibilité Immédiate</Label>
                      <div className="relative">
                        <Input {...register("availability")} type="date" className="pl-14 bg-white border-2 border-slate-50 shadow-inner h-14 rounded-2xl font-bold text-slate-700 focus-visible:ring-indigo-200" />
                        <div className="size-10 absolute left-2 top-1/2 -translate-y-1/2 bg-slate-50 rounded-xl flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-indigo-400" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-5 bg-linear-to-br from-emerald-500 to-green-600 rounded-3xl border border-white/20 flex items-start gap-4 shadow-lg shadow-green-100"
                >
                  <div className="size-10 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <h4 className="font-black text-sm uppercase tracking-wider mb-1">Configuration Terminée</h4>
                    <p className="text-[11px] font-medium opacity-90 leading-tight">
                      Vos critères sont optimisés. L'algorithme de match va maintenant prioriser ces nouveaux paramètres.
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Footer Premium */}
      <div className="mt-auto flex items-center justify-between pt-8 pb-2">
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={activeStep === 1}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 h-12 px-6 rounded-2xl transition-all font-black uppercase text-[10px] tracking-widest disabled:opacity-20"
        >
          <ChevronLeft className="w-4 h-4" />
          Précédent
        </Button>

        {activeStep < 3 ? (
          <Button
            onClick={handleNext}
            className={`bg-linear-to-r ${currentStep.color} hover:shadow-xl text-white flex items-center gap-2 h-12 px-10 rounded-2xl shadow-lg transition-all duration-300 active:scale-95 group`}
          >
            <span className="font-black uppercase text-xs tracking-widest">Suivant</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={mutation.isPending}
            className="bg-linear-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600 text-white flex items-center gap-3 h-14 px-12 rounded-3xl shadow-xl shadow-green-100 font-black transition-all hover:scale-105 active:scale-95"
          >
            {mutation.isPending ? (
              <span className="flex items-center gap-2">
                <Save className="w-5 h-5 animate-spin" />
                Validation...
              </span>
            ) : (
              <>
                <span className="uppercase tracking-widest text-sm">Sauvegarder</span>
                <CheckCircle2 className="w-5 h-5" />
              </>
            )}
          </Button>
        )}
      </div>

      <AnimatePresence>
        {activeStep === 1 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="text-center text-slate-300 hover:text-slate-500 text-[10px] font-black tracking-[0.3em] transition-colors py-4 uppercase"
          >
            Abandonner mes changements
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
