"use client";
import { useFieldArray, useForm } from "react-hook-form";

import { StyleEditorDropdown } from "@/components/StyleEditorDropdown";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { Etude_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { ArrowDown, ArrowUp, Calendar, Eye, EyeClosed, FileText, GraduationCap, Plus, RefreshCw, School, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";


import { Calandar } from "@/components/Calandar";
import { Etude_Info_Type } from "@/lib/zustand/CV/CVBuildStore";
import { useCVBuildStore, useProfileStore } from "@/lib/zustand/StoreContext";

export default function EtudeSection() {

  const { UserEtude } = useProfileStore();
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  const { Etude: EtudeData, changeEtudeInfo } = useCVBuildStore()

  const { Etude: Etude_1, changeEtudeInfo: changeEtudeInfo_1 } = useCVPreConfig_1()
  const { Etude: Etude_2, changeEtudeInfo: changeEtudeInfo_2 } = useCVPreConfig_2()
  const { Etude: Etude_3, changeEtudeInfo: changeEtudeInfo_3 } = useCVPreConfig_3()

  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const [show, setshow] = useState<boolean>(true);

  // // DEBUG - Console logs pour diagnostiquer le fonctionnement
  // console.log("=== DEBUG Etude_info.tsx ===");
  // console.log("BuildType:", BuildType);
  // console.log("currentEmplacement:", currentEmplacement);
  // console.log("Etude_1:", Etude_1);
  // console.log("Etude_1.data:", Etude_1?.data);
  // console.log("================================");

  // Référence pour éviter la boucle infinie entre reset et watch
  const isResettingRef = useRef(false);

  // Sélectionner le bon store en fonction de l'emplacement
  const { PreConfigEtude, PreConfigChangeEtudeInfo } = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return { PreConfigEtude: Etude_1, PreConfigChangeEtudeInfo: changeEtudeInfo_1 };
      } else if (currentEmplacement === "2") {
        return { PreConfigEtude: Etude_2, PreConfigChangeEtudeInfo: changeEtudeInfo_2 };
      } else if (currentEmplacement === "3") {
        return { PreConfigEtude: Etude_3, PreConfigChangeEtudeInfo: changeEtudeInfo_3 };
      }
    }
    // Fallback
    return {
      PreConfigEtude: { data: EtudeData as any, isVariable: false },
      PreConfigChangeEtudeInfo: (info: Etude_Info) => changeEtudeInfo(info.data as Etude_Info_Type)
    };
  }, [BuildType, currentEmplacement, Etude_1, Etude_2, Etude_3, EtudeData, changeEtudeInfo_1, changeEtudeInfo_2, changeEtudeInfo_3, changeEtudeInfo]);

  // Déterminer les valeurs par défaut
  const DefaultEtude = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigEtude.data.length > 0 ? PreConfigEtude.data : UserEtude;
    }
    // Mode Complete : Prioriser les données du CV en cours, sinon profil
    return EtudeData.length > 0 ? EtudeData : UserEtude;
  }, [BuildType, PreConfigEtude, UserEtude, EtudeData]);

  // Initialiser le formulaire (TOUJOURS au niveau racine)
  const {
    control,
    register,
    formState: { errors },
    watch,
    reset: formReset,
  } = useForm({
    defaultValues: {
      Etude: DefaultEtude,
    },
  });

  const { remove, append, move, fields } = useFieldArray({
    control,
    name: "Etude",
  });

  // Reset du formulaire si les données par défaut changent
  // On utilise isResettingRef pour éviter que le watch ne déclenche une mise à jour
  useEffect(() => {
    isResettingRef.current = true;
    formReset({ Etude: DefaultEtude });
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultEtude, formReset]);

  // Synchronisation avec le store - on ignore les mises à jour pendant un reset
  useEffect(() => {
    const subscription = watch((values) => {
      if (isResettingRef.current) return;

      if (BuildType === "Complete") {
        changeEtudeInfo(values.Etude as Etude_Info_Type);
      } else if (BuildType === "Pré-Configuré" && PreConfigChangeEtudeInfo && values.Etude) {
        PreConfigChangeEtudeInfo({
          data: values.Etude as any,
          isVariable: PreConfigEtude.isVariable
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, BuildType, changeEtudeInfo, PreConfigChangeEtudeInfo, PreConfigEtude]);

  // Fonction pour réinitialiser depuis le profil
  const handleResetFromProfile = () => {
    if (BuildType === "Complete") {
      formReset({ Etude: UserEtude });
      changeEtudeInfo(UserEtude as Etude_Info_Type);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangeEtudeInfo) {
      const initData = {
        data: UserEtude.map((item: any) => ({
          ...item,
          diplome: { ...item.diplome, isVariable: false },
          ecole: { ...item.ecole, isVariable: false },
          dateDebut: { ...item.dateDebut, isVariable: false },
          dateFin: { ...item.dateFin, isVariable: false },
          description: { ...item.description, isVariable: false },
        })),
        isVariable: false
      };
      formReset({ Etude: initData.data });
      PreConfigChangeEtudeInfo(initData as any);
    }
  };

  // Rendu conditionnel basé sur BuildType
  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-500" />
              Études & Diplômes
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
                  {/* Diplôme */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <GraduationCap className="w-3 h-3" />
                      Diplôme / Formation
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Etude.${index}.diplome.value`)}
                        placeholder="Ex: Master en Marketing Digital"
                        className="text-sm font-medium"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Etude.${index}.diplome.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* École */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <School className="w-3 h-3" />
                      Établissement
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Etude.${index}.ecole.value`)}
                        placeholder="Ex: Université de Ouagadougou"
                        className="text-sm"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Etude.${index}.ecole.style`} />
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
                      <Calandar control={control} name={`Etude.${index}.dateDebut.value`} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Fin
                      </label>
                      <Calandar control={control} name={`Etude.${index}.dateFin.value`} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Description / Réalisations
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Etude.${index}.description.value`)}
                        placeholder="Détaillez votre formation, mentions, projets..."
                        className="min-h-[100px] text-sm resize-none"
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Etude.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                diplome: { value: "", style: {} },
                ecole: { value: "", style: {} },
                dateDebut: { value: "", style: {} },
                dateFin: { value: "", style: {} },
                description: { value: "", style: {} }
              })}
              variant="outline"
              className="w-full border-dashed border-2 py-8 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 hover:text-blue-600 transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <Plus className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Ajouter une formation</span>
                <span className="text-[10px] text-gray-400 font-medium">Diplôme, certificat ou cursus</span>
              </div>
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (BuildType === "Pré-Configuré") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-500" />
              Études & Diplômes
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
              storeData={PreConfigEtude}
              updateStore={PreConfigChangeEtudeInfo}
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
                  {/* Diplôme */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <GraduationCap className="w-3 h-3" />
                      Diplôme / Formation
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Etude.${index}.diplome.value`)}
                        placeholder="Ex: Master en Marketing Digital"
                        className="text-sm font-medium"
                        readOnly={!el.diplome?.isVariable && !PreConfigEtude.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Etude.${index}.diplome.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* École */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <School className="w-3 h-3" />
                      Établissement
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Etude.${index}.ecole.value`)}
                        placeholder="Ex: Université de Ouagadougou"
                        className="text-sm"
                        readOnly={!el.ecole?.isVariable && !PreConfigEtude.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Etude.${index}.ecole.style`} />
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
                      <Calandar control={control} name={`Etude.${index}.dateDebut.value`} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Fin
                      </label>
                      <Calandar control={control} name={`Etude.${index}.dateFin.value`} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Description / Réalisations
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Etude.${index}.description.value`)}
                        placeholder="Détaillez votre formation, mentions, projets..."
                        className="min-h-[100px] text-sm resize-none"
                        readOnly={!el.description?.isVariable && !PreConfigEtude.isVariable}
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Etude.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                diplome: { value: "", style: {}, isVariable: true },
                ecole: { value: "", style: {}, isVariable: true },
                dateDebut: { value: "", style: {}, isVariable: true },
                dateFin: { value: "", style: {}, isVariable: true },
                description: { value: "", style: {}, isVariable: true }
              })}
              variant="outline"
              className="w-full border-dashed border-2 py-8 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 hover:text-blue-600 transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <Plus className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Ajouter une formation</span>
                <span className="text-[10px] text-gray-400 font-medium">Diplôme, certificat ou cursus</span>
              </div>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
