"use client";
import { useFieldArray, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { Formation_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { ArrowDown, ArrowUp, Calendar, Eye, EyeClosed, FileText, GraduationCap, Plus, RefreshCw, School, Trophy, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Calandar } from "@/components/Calandar";
import { StyleEditorDropdown } from "@/components/StyleEditorDropdown";
import { Formation_Info_Type } from "@/lib/zustand/CV/CVBuildStore";
import { useCVBuildStore, useProfileStore } from "@/lib/zustand/StoreContext";
import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";

export default function FormationSection() {

  const { UserFormation } = useProfileStore();
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  const { Formation, changeFormationInfo } = useCVBuildStore()


  const { Formation: Formation_1, changeFormationInfo: changeFormationInfo_1 } = useCVPreConfig_1()
  const { Formation: Formation_2, changeFormationInfo: changeFormationInfo_2 } = useCVPreConfig_2()
  const { Formation: Formation_3, changeFormationInfo: changeFormationInfo_3 } = useCVPreConfig_3()

  // Détermination du mode et du store
  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const [show, setshow] = useState<boolean>(true);


  // Référence pour éviter la boucle infinie entre reset et watch
  const isResettingRef = useRef(false);

  // 1. Sélectionner le bon store pré-configuré via useMemo
  const { PreConfigFormation, PreConfigChangeFormationInfo } = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return { PreConfigFormation: Formation_1, PreConfigChangeFormationInfo: changeFormationInfo_1 };
      } else if (currentEmplacement === "2") {
        return { PreConfigFormation: Formation_2, PreConfigChangeFormationInfo: changeFormationInfo_2 };
      } else if (currentEmplacement === "3") {
        return { PreConfigFormation: Formation_3, PreConfigChangeFormationInfo: changeFormationInfo_3 };
      }
    }
    // Fallback pour le type (évite les erreurs si on repasse en Complete)
    return {
      PreConfigFormation: { data: Formation, isVariable: false },
      PreConfigChangeFormationInfo: (info: Formation_Info) => changeFormationInfo(info.data as Formation_Info_Type)
    };
  }, [BuildType, currentEmplacement, Formation_1, Formation_2, Formation_3, Formation, changeFormationInfo_1, changeFormationInfo_2, changeFormationInfo_3, changeFormationInfo]);

  // 2. Déterminer les valeurs par défaut
  const DefaultFormation = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigFormation.data.length > 0 ? PreConfigFormation.data : UserFormation;
    }
    // Mode Complete : Prioriser les données du CV en cours, sinon profil
    return Formation.length > 0 ? Formation : UserFormation;
  }, [BuildType, PreConfigFormation, UserFormation, Formation]);

  // 3. Initialiser les hooks React Hook Form TOUJOURS au niveau racine
  const {
    control,
    register,
    formState: { errors },
    watch,
    reset: formReset,
  } = useForm({
    defaultValues: {
      Formation: DefaultFormation,
    },
  });

  const { remove, append, move, fields } = useFieldArray({
    control,
    name: "Formation",
  });

  // 4. Reset du formulaire si les données par défaut changent (changement de mode)
  // On utilise isResettingRef pour éviter que le watch ne déclenche une mise à jour
  useEffect(() => {
    isResettingRef.current = true;
    formReset({ Formation: DefaultFormation });
    // Désactiver le flag après un court délai pour permettre au formulaire de se stabiliser
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultFormation, formReset]);

  // 5. Synchronisation
  useEffect(() => {
    const subscription = watch((values) => {
      if (isResettingRef.current) return;

      if (BuildType === "Complete") {
        changeFormationInfo(values.Formation as Formation_Info_Type);
      } else if (BuildType === "Pré-Configuré" && PreConfigChangeFormationInfo && values.Formation) {
        PreConfigChangeFormationInfo({
          data: values.Formation as any,
          isVariable: PreConfigFormation.isVariable
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, BuildType, changeFormationInfo, PreConfigChangeFormationInfo, PreConfigFormation]);

  // Fonction pour réinitialiser depuis le profil
  const handleResetFromProfile = () => {
    if (BuildType === "Complete") {
      formReset({ Formation: UserFormation });
      changeFormationInfo(UserFormation as Formation_Info_Type);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangeFormationInfo) {
      const initData = {
        data: UserFormation.map((item: any) => ({
          ...item,
          // On s'assure que chaque champ est marqué fixe (false)
          nom: { ...item.nom, isVariable: false },
          structure: { ...item.structure, isVariable: false },
          dateDebut: { ...item.dateDebut, isVariable: false },
          dateFin: { ...item.dateFin, isVariable: false },
          description: { ...item.description, isVariable: false },
        })),
        isVariable: false
      };
      formReset({ Formation: initData.data });
      PreConfigChangeFormationInfo(initData as any);
    }
  };


  // 6. Rendu conditionnel
  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              Formations & Certifications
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
                  {/* Nom de la formation */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <GraduationCap className="w-3 h-3" />
                      Formation ou Diplôme
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Formation.${index}.nom.value`)}
                        placeholder="Ex: Master en Intelligence Artificielle"
                        className="text-sm font-medium"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Formation.${index}.nom.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Structure */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <School className="w-3 h-3" />
                      Établissement
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Formation.${index}.structure.value`)}
                        placeholder="Ex: Université de Ouagadougou"
                        className="text-sm"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Formation.${index}.structure.style`} />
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
                      <Calandar control={control} name={`Formation.${index}.dateDebut.value`} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Fin
                      </label>
                      <Calandar control={control} name={`Formation.${index}.dateFin.value`} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Détails de la formation
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Formation.${index}.description.value`)}
                        placeholder="Mention, matières principales, projets..."
                        className="min-h-[100px] text-sm resize-none"
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Formation.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                nom: { value: "", style: {} },
                structure: { value: "", style: {} },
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
                <span className="text-[10px] text-gray-400 font-medium">Diplôme, Certification ou Stage</span>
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
              <Trophy className="w-4 h-4 text-amber-500" />
              Formations & Certifications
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
              storeData={PreConfigFormation}
              updateStore={PreConfigChangeFormationInfo}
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
                  {/* Nom de la formation */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <GraduationCap className="w-3 h-3" />
                      Formation ou Diplôme
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Formation.${index}.nom.value`)}
                        placeholder="Ex: Master en Intelligence Artificielle"
                        className="text-sm font-medium"
                        readOnly={!el.nom?.isVariable && !PreConfigFormation.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Formation.${index}.nom.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Structure */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <School className="w-3 h-3" />
                      Établissement
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Formation.${index}.structure.value`)}
                        placeholder="Ex: Université de Ouagadougou"
                        className="text-sm"
                        readOnly={!el.structure?.isVariable && !PreConfigFormation.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Formation.${index}.structure.style`} />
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
                      <Calandar control={control} name={`Formation.${index}.dateDebut.value`} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        Fin
                      </label>
                      <Calandar control={control} name={`Formation.${index}.dateFin.value`} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Détails de la formation
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Formation.${index}.description.value`)}
                        placeholder="Mention, matières principales, projets..."
                        className="min-h-[100px] text-sm resize-none"
                        readOnly={!el.description?.isVariable && !PreConfigFormation.isVariable}
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Formation.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                nom: { value: "", style: {}, isVariable: true },
                structure: { value: "", style: {}, isVariable: true },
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
                <span className="text-[10px] text-gray-400 font-medium">Diplôme, Certification ou Stage</span>
              </div>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
