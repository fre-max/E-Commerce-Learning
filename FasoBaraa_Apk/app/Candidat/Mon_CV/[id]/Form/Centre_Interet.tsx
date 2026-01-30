"use client";
import { Button } from "@/components/ui/button";
import TagInput from "@/components/ui/TagInput";

import { centresInteret, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { useProfileStore } from "@/lib/zustand/StoreContext";
import { Eye, EyeClosed, Heart, Plus, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";

import { centresInteret_Type } from "@/lib/zustand/CV/CVBuildStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";

export default function CentresInteretSection() {

  const { UserCentresInteret } = useProfileStore();
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  const { CentresInteret, changeInteretInfo } = useCVBuildStore()

  const { CentresInteret: CentresInteret_1, changeInteretInfo: changeInteretInfo_1 } = useCVPreConfig_1()
  const { CentresInteret: CentresInteret_2, changeInteretInfo: changeInteretInfo_2 } = useCVPreConfig_2()
  const { CentresInteret: CentresInteret_3, changeInteretInfo: changeInteretInfo_3 } = useCVPreConfig_3()

  // Détermination du mode et du store
  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const [show, setshow] = useState<boolean>(true);



  // Référence pour éviter la boucle infinie entre SetTags et la synchronisation
  const isResettingRef = useRef(false);

  // 1. Sélectionner le bon store pré-configuré via useMemo
  const { PreConfigCentresInteretFull, PreConfigChangeInteretInfo } = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return { PreConfigCentresInteretFull: CentresInteret_1, PreConfigChangeInteretInfo: changeInteretInfo_1 };
      } else if (currentEmplacement === "2") {
        return { PreConfigCentresInteretFull: CentresInteret_2, PreConfigChangeInteretInfo: changeInteretInfo_2 };
      } else if (currentEmplacement === "3") {
        return { PreConfigCentresInteretFull: CentresInteret_3, PreConfigChangeInteretInfo: changeInteretInfo_3 };
      }
    }
    // Fallback
    return {
      PreConfigCentresInteretFull: { data: CentresInteret, isVariable: false },
      PreConfigChangeInteretInfo: (info: centresInteret) => changeInteretInfo(info.data as centresInteret_Type)
    };
  }, [BuildType, currentEmplacement, CentresInteret_1, CentresInteret_2, CentresInteret_3, CentresInteret, changeInteretInfo_1, changeInteretInfo_2, changeInteretInfo_3, changeInteretInfo]);

  const PreConfigCentresInteret = PreConfigCentresInteretFull.data;
  const isSectionLocked = !PreConfigCentresInteretFull.isVariable;

  // 2. Déterminer les valeurs par défaut
  const DefaultInteret = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigCentresInteret.length > 0 ? PreConfigCentresInteret : UserCentresInteret;
    }
    // Mode Complete : Prioriser les données du CV en cours, sinon profil
    return CentresInteret.length > 0 ? CentresInteret : UserCentresInteret;
  }, [BuildType, PreConfigCentresInteret, UserCentresInteret, CentresInteret]);

  // 3. Initialiser l'état TOUJOURS au niveau racine
  //Adatation des données

  const NewTags = DefaultInteret.map((tag) => ({
    id: tag.id,
    text: tag.text.value,
  }));

  const [Tags, SetTags] = useState(DefaultInteret);
  const [Tags2, SetTags2] = useState(NewTags);

  // 4. Mettre à jour l'état si les valeurs par défaut changent
  // On utilise isResettingRef pour éviter que la synchronisation ne déclenche une boucle
  useEffect(() => {
    isResettingRef.current = true;
    SetTags(DefaultInteret);
    SetTags2(NewTags);
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultInteret]);

  // 5. Synchronisation - on ignore les mises à jour pendant un reset
  useEffect(() => {
    // Si on est en train de reset, on ignore la mise à jour
    if (isResettingRef.current) {
      return;
    }

    if (BuildType === "Complete") {
      changeInteretInfo(Tags);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangeInteretInfo) {
      PreConfigChangeInteretInfo({
        data: Tags as any,
        isVariable: PreConfigCentresInteretFull.isVariable
      });
    }
  }, [Tags, BuildType, changeInteretInfo, PreConfigChangeInteretInfo, PreConfigCentresInteret]);

  // Fonction pour réinitialiser depuis le profil
  const handleResetFromProfile = () => {
    SetTags(UserCentresInteret);
    const newTags2 = UserCentresInteret.map((tag) => ({
      id: tag.id,
      text: tag.text.value,
    }));
    SetTags2(newTags2);

    if (BuildType === "Complete") {
      changeInteretInfo(UserCentresInteret);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangeInteretInfo) {
      PreConfigChangeInteretInfo({
        data: UserCentresInteret as any,
        isVariable: PreConfigCentresInteretFull.isVariable
      });
    }
  };




  // 6. Rendu conditionnel
  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Heart className="w-4 h-4 text-blue-500" />
              Centres d'intérêt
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
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-4 bg-blue-50/30 rounded-2xl border border-blue-100">
              <TagInput
                label=""
                setTags={SetTags2}
                tags={Tags2}
                placeholder="Ex: Football, Lecture, Voyage..."
              />
              <p className="mt-2 text-[10px] text-blue-400 flex items-center gap-1">
                <Plus className="w-3 h-3" />
                Appuyez sur Entrée pour ajouter
              </p>
            </div>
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
              <Heart className="w-4 h-4 text-blue-500" />
              Centres d'intérêt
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
              storeData={PreConfigCentresInteretFull}
              updateStore={PreConfigChangeInteretInfo}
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
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            <div className={`p-4 rounded-2xl border ${isSectionLocked ? 'bg-gray-50/50 border-gray-100 opacity-75' : 'bg-blue-50/30 border-blue-100'}`}>
              <TagInput
                label=""
                setTags={SetTags2}
                tags={Tags2}
                placeholder={isSectionLocked ? "Section verrouillée" : "Ex: Football, Lecture, Voyage..."}
                readOnly={isSectionLocked}
              />
              {!isSectionLocked && (
                <p className="mt-2 text-[10px] text-blue-400 flex items-center gap-1">
                  <Plus className="w-3 h-3" />
                  Appuyez sur Entrée pour ajouter
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
