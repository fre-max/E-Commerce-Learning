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
import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";

import { Projets_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { ArrowDown, ArrowUp, Eye, EyeClosed, FileText, FolderKanban, Link, Plus, RefreshCw, Type, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";


import { Projets_Info_Type } from "@/lib/zustand/CV/CVBuildStore";
import { useCVBuildStore, useProfileStore } from "@/lib/zustand/StoreContext";

export default function ProjetsSection() {

  const { UserProjets } = useProfileStore();
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  const { Projets, changeProjetsInfo } = useCVBuildStore()


  const { Projets: Projets_1, changeProjetsInfo: changeProjetsInfo_1 } = useCVPreConfig_1()
  const { Projets: Projets_2, changeProjetsInfo: changeProjetsInfo_2 } = useCVPreConfig_2()
  const { Projets: Projets_3, changeProjetsInfo: changeProjetsInfo_3 } = useCVPreConfig_3()

  // Détermination du mode et du store
  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const [show, setshow] = useState<boolean>(true);

  // // DEBUG - Console logs pour diagnostiquer le fonctionnement
  // console.log("=== DEBUG Projets.tsx ===");
  // console.log("BuildType:", BuildType);
  // console.log("currentEmplacement:", currentEmplacement);
  // console.log("Projets_1:", Projets_1);
  // console.log("Projets_1.data:", Projets_1?.data);
  // console.log("================================");

  // Référence pour éviter la boucle infinie entre reset et watch
  const isResettingRef = useRef(false);

  // 1. Sélectionner le bon store pré-configuré via useMemo
  const { PreConfigProjets, PreConfigChangeProjetsInfo } = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return { PreConfigProjets: Projets_1, PreConfigChangeProjetsInfo: changeProjetsInfo_1 };
      } else if (currentEmplacement === "2") {
        return { PreConfigProjets: Projets_2, PreConfigChangeProjetsInfo: changeProjetsInfo_2 };
      } else if (currentEmplacement === "3") {
        return { PreConfigProjets: Projets_3, PreConfigChangeProjetsInfo: changeProjetsInfo_3 };
      }
    }
    // Fallback
    return {
      PreConfigProjets: { data: Projets, isVariable: false },
      PreConfigChangeProjetsInfo: (info: Projets_Info) => changeProjetsInfo(info.data as Projets_Info_Type)
    };
  }, [BuildType, currentEmplacement, Projets_1, Projets_2, Projets_3, Projets, changeProjetsInfo_1, changeProjetsInfo_2, changeProjetsInfo_3, changeProjetsInfo]);

  // 2. Déterminer les valeurs par défaut
  const DefaultProjets = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigProjets.data.length > 0 ? PreConfigProjets.data : UserProjets;
    }
    // Mode Complete : Prioriser les données du CV en cours, sinon profil
    return Projets.length > 0 ? Projets : UserProjets;
  }, [BuildType, PreConfigProjets, UserProjets, Projets]);

  // 3. Initialiser les hooks React Hook Form TOUJOURS au niveau racine
  const {
    control,
    register,
    formState: { errors },
    watch,
    reset: formReset,
  } = useForm({
    defaultValues: {
      Projets: DefaultProjets,
    },
  });

  const { remove, append, move, fields } = useFieldArray({
    control,
    name: "Projets",
  });

  // 4. Reset du formulaire si les données par défaut changent
  // On utilise isResettingRef pour éviter que le watch ne déclenche une mise à jour
  useEffect(() => {
    isResettingRef.current = true;
    formReset({ Projets: DefaultProjets });
    // Désactiver le flag après un court délai pour permettre au formulaire de se stabiliser
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultProjets, formReset]);

  // 5. Synchronisation - on ignore les mises à jour pendant un reset
  useEffect(() => {
    const subscription = watch((values) => {
      if (isResettingRef.current) return;

      if (BuildType === "Complete") {
        changeProjetsInfo(values.Projets as Projets_Info_Type);
      } else if (BuildType === "Pré-Configuré" && PreConfigChangeProjetsInfo && values.Projets) {
        PreConfigChangeProjetsInfo({
          data: values.Projets as any,
          isVariable: PreConfigProjets.isVariable
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, BuildType, changeProjetsInfo, PreConfigChangeProjetsInfo, PreConfigProjets]);

  // Fonction pour réinitialiser depuis le profil
  const handleResetFromProfile = () => {
    if (BuildType === "Complete") {
      formReset({ Projets: UserProjets });
      changeProjetsInfo(UserProjets as Projets_Info_Type);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangeProjetsInfo) {
      const initData = {
        data: UserProjets.map((item: any) => ({
          ...item,
          nom: { ...item.nom, isVariable: false },
          description: { ...item.description, isVariable: false },
          date: { ...item.date, isVariable: false },
        })),
        isVariable: false
      };
      formReset({ Projets: initData.data });
      PreConfigChangeProjetsInfo(initData as any);
    }
  };


  // 6. Rendu conditionnel
  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-1 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-blue-500" />
              Projets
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
                  {/* Titre */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Type className="w-3 h-3" />
                      Titre du projet
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Projets.${index}.titre.value`)}
                        placeholder="Ex: Refonte Site E-commerce"
                        className="text-sm font-medium"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Projets.${index}.titre.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Lien */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Link className="w-3 h-3" />
                      Lien du projet (Optionnel)
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Projets.${index}.lien.value`)}
                        placeholder="https://..."
                        className="text-sm"
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Projets.${index}.lien.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Description
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Projets.${index}.description.value`)}
                        placeholder="Expliquez votre rôle, les technologies et l'impact..."
                        className="min-h-[100px] text-sm resize-none"
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Projets.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                titre: { value: "", style: {} },
                description: { value: "", style: {} },
                lien: { value: "", style: {} }
              })}
              variant="outline"
              className="w-full border-dashed border-2 py-8 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 hover:text-blue-600 transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <Plus className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Ajouter un projet</span>
                <span className="text-[10px] text-gray-400 font-medium">Projet perso, académique ou freelance</span>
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
      <div className="flex w-full bg-white rounded-2xl p-1 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-blue-500" />
              Projets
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
              storeData={PreConfigProjets}
              updateStore={PreConfigChangeProjetsInfo}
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
                  {/* Titre */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Type className="w-3 h-3" />
                      Titre du projet
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Projets.${index}.titre.value`)}
                        placeholder="Ex: Refonte Site E-commerce"
                        className="text-sm font-medium"
                        readOnly={!el.titre?.isVariable && !PreConfigProjets.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Projets.${index}.titre.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Lien */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <Link className="w-3 h-3" />
                      Lien du projet (Optionnel)
                    </label>
                    <InputGroup>
                      <InputGroupInput
                        {...register(`Projets.${index}.lien.value`)}
                        placeholder="https://..."
                        className="text-sm"
                        readOnly={!el.lien?.isVariable && !PreConfigProjets.isVariable}
                      />
                      <InputGroupAddon align="inline-end">
                        <StyleEditorDropdown control={control} name={`Projets.${index}.lien.style`} />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 ml-1 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      Description
                    </label>
                    <div className="relative">
                      <Textarea
                        {...register(`Projets.${index}.description.value`)}
                        placeholder="Expliquez votre rôle, les technologies et l'impact..."
                        className="min-h-[100px] text-sm resize-none"
                        readOnly={!el.description?.isVariable && !PreConfigProjets.isVariable}
                      />
                      <div className="absolute top-2 right-2">
                        <StyleEditorDropdown control={control} name={`Projets.${index}.description.style`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={() => append({
                titre: { value: "", style: {}, isVariable: true },
                description: { value: "", style: {}, isVariable: true },
                lien: { value: "", style: {}, isVariable: true }
              })}
              variant="outline"
              className="w-full border-dashed border-2 py-8 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 hover:text-blue-600 transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <Plus className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Ajouter un projet</span>
                <span className="text-[10px] text-gray-400 font-medium">Projet perso, académique ou freelance</span>
              </div>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
