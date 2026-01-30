"use client";
import { useFieldArray, useForm } from "react-hook-form";

import { Calandar } from "@/components/Calandar";
import { StyleEditorDropdown } from "@/components/StyleEditorDropdown";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { experiences, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { ArrowDown, ArrowUp, Briefcase, Building2, Calendar, Eye, EyeClosed, FileText, Plus, RefreshCw, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";


import { experiences_Type } from "@/lib/zustand/CV/CVBuildStore";
import { useCVBuildStore, useProfileStore } from "@/lib/zustand/StoreContext";

export default function ExperienceSection() {

  const { UserExperience } = useProfileStore();
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  const { Experience, changeExpInfo } = useCVBuildStore()


  const { Experience: Experience_1, changeExpInfo: changeExpInfo_1 } = useCVPreConfig_1()
  const { Experience: Experience_2, changeExpInfo: changeExpInfo_2 } = useCVPreConfig_2()
  const { Experience: Experience_3, changeExpInfo: changeExpInfo_3 } = useCVPreConfig_3()

  // Détermination du mode et du store
  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const [show, setshow] = useState<boolean>(true);

  // // DEBUG - Console logs pour diagnostiquer le fonctionnement
  // console.log("=== DEBUG Experience_Info.tsx ===");
  // console.log("BuildType:", BuildType);
  // console.log("currentEmplacement:", currentEmplacement);
  // console.log("Experience_1:", Experience_1);
  // console.log("Experience_1.data:", Experience_1?.data);
  // console.log("================================");

  // Référence pour éviter la boucle infinie entre reset et watch
  const isResettingRef = useRef(false);

  // 1. Sélectionner le bon store pré-configuré via useMemo
  const { PreConfigExperience, PreConfigChangeExpInfo } = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return { PreConfigExperience: Experience_1, PreConfigChangeExpInfo: changeExpInfo_1 };
      } else if (currentEmplacement === "2") {
        return { PreConfigExperience: Experience_2, PreConfigChangeExpInfo: changeExpInfo_2 };
      } else if (currentEmplacement === "3") {
        return { PreConfigExperience: Experience_3, PreConfigChangeExpInfo: changeExpInfo_3 };
      }
    }
    // Fallback
    return {
      PreConfigExperience: { data: Experience, isVariable: false },
      PreConfigChangeExpInfo: (info: experiences) => changeExpInfo(info.data as experiences_Type)
    };
  }, [BuildType, currentEmplacement, Experience_1, Experience_2, Experience_3, Experience, changeExpInfo_1, changeExpInfo_2, changeExpInfo_3, changeExpInfo]);

  // 2. Déterminer les valeurs par défaut
  // 2. Déterminer les valeurs par défaut
  const DefaultExperience = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigExperience.data.length > 0 ? PreConfigExperience.data : UserExperience;
    }
    // Mode Complete : Prioriser les données du CV en cours, sinon profil
    return Experience.length > 0 ? Experience : UserExperience;
  }, [BuildType, PreConfigExperience, UserExperience, Experience]);

  // 3. Initialiser les hooks React Hook Form TOUJOURS au niveau racine
  const {
    control,
    register,
    formState: { errors },
    watch,
    reset: formReset,
  } = useForm({
    defaultValues: {
      Experiences: DefaultExperience,
    },
  });

  const { remove, append, move, fields } = useFieldArray({
    control,
    name: "Experiences",
  });

  // 4. Reset du formulaire si les données par défaut changent
  // On utilise isResettingRef pour éviter que le watch ne déclenche une mise à jour
  useEffect(() => {
    isResettingRef.current = true;
    formReset({ Experiences: DefaultExperience });
    // Désactiver le flag après un court délai pour permettre au formulaire de se stabiliser
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultExperience, formReset]);

  // 5. Synchronisation - on ignore les mises à jour pendant un reset
  useEffect(() => {
    const subscription = watch((values: any) => {
      if (isResettingRef.current) return;

      if (BuildType === "Complete") {
        changeExpInfo(values.Experiences as experiences_Type);
      } else if (BuildType === "Pré-Configuré" && PreConfigChangeExpInfo && values.Experiences) {
        PreConfigChangeExpInfo({
          data: values.Experiences as any,
          isVariable: PreConfigExperience.isVariable
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, BuildType, changeExpInfo, PreConfigChangeExpInfo, PreConfigExperience]);

  // Fonction pour réinitialiser depuis le profil
  const handleResetFromProfile = () => {
    if (BuildType === "Complete") {
      formReset({ Experiences: UserExperience });
      changeExpInfo(UserExperience as experiences_Type);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangeExpInfo) {
      const initData = {
        data: UserExperience.map((item: any) => ({
          ...item,
          poste: { ...item.poste, isVariable: false },
          entreprise: { ...item.entreprise, isVariable: false },
          dateDebut: { ...item.dateDebut, isVariable: false },
          dateFin: { ...item.dateFin, isVariable: false },
          description: { ...item.description, isVariable: false },
        })),
        isVariable: false
      };
      formReset({ Experiences: initData.data });
      PreConfigChangeExpInfo(initData as any);
    }
  };


  // 6. Rendu conditionnel
  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-500" />
              Expériences Professionnelles
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Mode Edition Complète</p>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={handleResetFromProfile}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline ml-2 text-xs">Profil</span>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setshow(!show)}
              className="text-gray-400 hover:text-gray-600"
            >
              {show ? <Eye size={18} /> : <EyeClosed size={18} />}
            </Button>
          </div>
        </div>

        {show && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
            {fields.map((el, index) => (
              <div key={el.id} className="relative group bg-gray-50/30 rounded-2xl p-4 border border-gray-100 hover:border-blue-100 transition-all">
                {/* Contrôles de l'élément */}
                <div className="absolute -top-3 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 rounded-lg border shadow-sm z-10">
                  {index !== 0 && (
                    <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => move(index, index - 1)}>
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {index !== fields.length - 1 && (
                    <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => move(index, index + 1)}>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => remove(index)}>
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Poste */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Briefcase className="w-3 h-3" />
                      Intitulé du poste
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Experiences.${index}.poste.value`)}
                        placeholder="Ex: Développeur Fullstack"
                        className="text-sm font-medium"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Experiences.${index}.poste.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Entreprise */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Building2 className="w-3 h-3" />
                      Entreprise
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Experiences.${index}.entreprise.value`)}
                        placeholder="Ex: Google"
                        className="text-sm"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Experiences.${index}.entreprise.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Début
                      </label>
                      <Calandar control={control} name={`Experiences.${index}.dateDebut.value`} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Fin
                      </label>
                      <Calandar control={control} name={`Experiences.${index}.dateFin.value`} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Missions & Réalisations
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Experiences.${index}.description.value`)}
                        placeholder="Détaillez vos responsabilités, technologies utilisées..."
                        className="min-h-[100px] text-sm resize-none"
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Experiences.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                poste: { value: "", style: {} },
                entreprise: { value: "", style: {} },
                dateDebut: { value: "", style: {} },
                dateFin: { value: "", style: {} },
                description: { value: "", style: {} }
              })}
              variant="outline"
              className="w-full border-dashed border-2 py-8 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 hover:text-blue-600 transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <Plus className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Ajouter une expérience</span>
                <span className="text-[10px] text-gray-400 font-medium">CDI, CDD, Stage ou Freelance</span>
              </div>
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Pré-Configuré
  if (BuildType === "Pré-Configuré") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-500" />
              Expériences Professionnelles
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Mode Pré-Configuré {currentEmplacement}</p>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={handleResetFromProfile}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline ml-2 text-xs">Profil</span>
            </Button>
            <PreConfigSectionLockToggleButton
              storeData={PreConfigExperience}
              updateStore={PreConfigChangeExpInfo}
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setshow(!show)}
              className="text-gray-400 hover:text-gray-600"
            >
              {show ? <Eye size={18} /> : <EyeClosed size={18} />}
            </Button>
          </div>
        </div>

        {show && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
            {fields.map((el: any, index) => (
              <div key={el.id} className="relative group bg-gray-50/30 rounded-2xl p-4 border border-gray-100 hover:border-blue-100 transition-all">
                {/* Contrôles de l'élément */}
                <div className="absolute -top-3 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 rounded-lg border shadow-sm z-10">
                  {index !== 0 && (
                    <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => move(index, index - 1)}>
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {index !== fields.length - 1 && (
                    <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => move(index, index + 1)}>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => remove(index)}>
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Poste */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Briefcase className="w-3 h-3" />
                      Intitulé du poste
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Experiences.${index}.poste.value`)}
                        placeholder="Ex: Développeur Fullstack"
                        className="text-sm font-medium"
                        readOnly={!el.poste?.isVariable && !PreConfigExperience.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Experiences.${index}.poste.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Entreprise */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Building2 className="w-3 h-3" />
                      Entreprise
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Experiences.${index}.entreprise.value`)}
                        placeholder="Ex: Google"
                        className="text-sm"
                        readOnly={!el.entreprise?.isVariable && !PreConfigExperience.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Experiences.${index}.entreprise.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Début
                      </label>
                      <Calandar control={control} name={`Experiences.${index}.dateDebut.value`} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Fin
                      </label>
                      <Calandar control={control} name={`Experiences.${index}.dateFin.value`} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Missions & Réalisations
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Experiences.${index}.description.value`)}
                        placeholder="Détaillez vos responsabilités, technologies utilisées..."
                        className="min-h-[100px] text-sm resize-none"
                        readOnly={!el.description?.isVariable && !PreConfigExperience.isVariable}
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Experiences.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                poste: { value: "", style: {}, isVariable: true },
                entreprise: { value: "", style: {}, isVariable: true },
                dateDebut: { value: "", style: {}, isVariable: true },
                dateFin: { value: "", style: {}, isVariable: true },
                description: { value: "", style: {}, isVariable: true }
              })}
              variant="outline"
              className="w-full border-dashed border-2 py-8 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 hover:text-blue-600 transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <Plus className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Ajouter une expérience</span>
                <span className="text-[10px] text-gray-400 font-medium">CDI, CDD, Stage ou Freelance</span>
              </div>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
