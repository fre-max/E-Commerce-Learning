"use client";
import { Button } from "@/components/ui/button";
import { RateStar } from "@/components/ui/RateStar";
import TagInput from "@/components/ui/TagInput";
import { useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3, useCV_PreConfig_General_Info } from "@/lib/zustand/CV/CVPréConfigStore";
import { Eye, EyeClosed, Languages, Plus, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { v4 } from "uuid";

import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";

import { useCVBuildStore, useProfileStore } from "@/lib/zustand/StoreContext";

interface Tag {
  index?: number;
  id: string;
  text: string;
  rate?: number;
}

export default function LangueSection() {

  const { UserLangues } = useProfileStore();
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  const { Langues, changeLangueInfo } = useCVBuildStore()

  const { Langues: Langues_1, changeLangueInfo: changeLangueInfo_1 } = useCVPreConfig_1()
  const { Langues: Langues_2, changeLangueInfo: changeLangueInfo_2 } = useCVPreConfig_2()
  const { Langues: Langues_3, changeLangueInfo: changeLangueInfo_3 } = useCVPreConfig_3()

  // Détermination du mode et du store
  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const [show, setshow] = useState<boolean>(false);

  // // DEBUG - Console logs pour diagnostiquer le fonctionnement
  // console.log("=== DEBUG Langue.tsx ===");
  // console.log("BuildType:", BuildType);
  // console.log("currentEmplacement:", currentEmplacement);
  // console.log("Langues_1:", Langues_1);
  // console.log("Langues_1.data:", Langues_1?.data);
  // console.log("================================");

  // Référence pour éviter la boucle infinie entre setTags et la synchronisation
  const isResettingRef = useRef(false);

  // 1. Sélectionner le bon store pré-configuré via useMemo
  const PreConfigLanguesFull = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return Langues_1;
      } else if (currentEmplacement === "2") {
        return Langues_2;
      } else if (currentEmplacement === "3") {
        return Langues_3;
      }
    }
    // Fallback
    return { data: Langues, isVariable: false };
  }, [BuildType, currentEmplacement, Langues_1, Langues_2, Langues_3, Langues]);

  const PreConfigLanguesCount = PreConfigLanguesFull.data.length;
  const isSectionLocked = !PreConfigLanguesFull.isVariable;

  // Sélectionner la fonction de mise à jour du store
  const PreConfigChangeLangueInfo = useMemo(() => {
    if (currentEmplacement === "1") return changeLangueInfo_1;
    if (currentEmplacement === "2") return changeLangueInfo_2;
    if (currentEmplacement === "3") return changeLangueInfo_3;
    return (info: any) => changeLangueInfo(info.data);
  }, [currentEmplacement, changeLangueInfo_1, changeLangueInfo_2, changeLangueInfo_3, changeLangueInfo]);

  // 2. Déterminer les valeurs par défaut
  const DefaultLangues = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigLanguesCount > 0 ? PreConfigLanguesFull.data : UserLangues;
    }
    // Mode Complete : Prioriser les données du CV en cours, sinon profil
    return Langues.length > 0 ? Langues : UserLangues;
  }, [BuildType, PreConfigLanguesFull, PreConfigLanguesCount, UserLangues, Langues]);

  // 3. Initialiser l'état TOUJOURS au niveau racine
  //Adatation des données

  const NewTags = DefaultLangues.map((tag: any) => ({
    id: tag.id,
    text: tag.text.value,
    rate: tag.rate,
  }));

  const [Tags, setTags] = useState(DefaultLangues);
  const [Tags2, setTags2] = useState<Tag[]>(NewTags);

  // 4. Mettre à jour l'état si les valeurs par défaut changent
  // On utilise isResettingRef pour éviter que la synchronisation ne déclenche une boucle
  useEffect(() => {
    isResettingRef.current = true;
    setTags(DefaultLangues);
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultLangues]);

  // 5. Synchronisation - on ignore les mises à jour pendant un reset
  useEffect(() => {
    // Si on est en train de reset, on ignore la mise à jour
    if (isResettingRef.current) {
      return;
    }

    if (BuildType === "Complete") {
      changeLangueInfo(Tags);
    } else if (BuildType === "Pré-Configuré") {
      if (PreConfigChangeLangueInfo) {
        PreConfigChangeLangueInfo({
          data: Tags as any,
          isVariable: PreConfigLanguesFull.isVariable
        });
      }
    }
  }, [Tags, BuildType, changeLangueInfo, changeLangueInfo_1, changeLangueInfo_2, changeLangueInfo_3, currentEmplacement, PreConfigLanguesFull]);

  // Fonction pour réinitialiser depuis le profil
  const handleResetFromProfile = () => {
    const newTags2 = UserLangues.map((tag: any) => ({
      id: tag.id,
      text: tag.text.value,
      rate: tag.rate,
    }));
    setTags2(newTags2);

    if (BuildType === "Complete") {
      changeLangueInfo(UserLangues);
      setTags(UserLangues);
    } else if (BuildType === "Pré-Configuré") {
      if (PreConfigChangeLangueInfo) {
        const initData = {
          data: UserLangues.map((item: any) => ({
            ...item,
            text: { ...item.text, isVariable: false },
            rate: item.rate,
          })),
          isVariable: false
        };
        setTags(initData.data);
        PreConfigChangeLangueInfo(initData as any);
      }
    }
  };

  const handleUpdate = (id: string, newRate: number) => {
    const newTags = Tags.map((item) =>
      item.id === id ? { ...item, rate: newRate } : item
    );
    setTags(newTags);
  };

  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Languages className="w-4 h-4 text-blue-500" />
              Langues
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

        <div className="flex flex-col gap-3">
          {Tags.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {Tags.map((tab) => (
                <div key={v4()} className="flex justify-between items-center p-3 bg-gray-50/50 rounded-xl border border-gray-100 group hover:border-blue-100 transition-all">
                  <span className="text-sm font-medium text-gray-700">{tab.text.value}</span>
                  <div className="flex items-center gap-2">
                    <RateStar
                      value={tab.rate}
                      onRate={(rate) => handleUpdate(tab.id, rate)}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-gray-50/30 rounded-2xl border border-dashed border-gray-200">
              <p className="text-xs text-gray-400">Aucune langue ajoutée</p>
            </div>
          )}
        </div>

        {show && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-4 bg-blue-50/30 rounded-2xl border border-blue-100">
              <TagInput
                setTags={setTags2}
                tags={Tags2}
                placeholder="Ex: Français, Anglais..."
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
  return (
    <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
      <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
        <div className="flex flex-col">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            <Languages className="w-4 h-4 text-blue-500" />
            Langues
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
            storeData={PreConfigLanguesFull}
            updateStore={PreConfigChangeLangueInfo}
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

      <div className="flex flex-col gap-3">
        {Tags.map((tab) => (
          <div key={v4()} className={`flex justify-between items-center p-3 bg-gray-50/50 rounded-xl border border-gray-100 group transition-all ${isSectionLocked ? 'opacity-75' : 'hover:border-blue-100'}`}>
            <span className="text-sm font-medium text-gray-700">{tab.text.value}</span>
            <div className="flex items-center gap-2">
              <RateStar
                value={tab.rate}
                onRate={(rate) => !isSectionLocked && handleUpdate(tab.id, rate)}
                disabled={isSectionLocked}
              />
            </div>
          </div>
        ))}
      </div>

      {show && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-200">
          <div className={`p-4 rounded-2xl border ${isSectionLocked ? 'bg-gray-50/50 border-gray-100 opacity-75' : 'bg-blue-50/30 border-blue-100'}`}>
            <TagInput
              setTags={setTags2}
              tags={Tags2}
              placeholder={isSectionLocked ? "Section verrouillée" : "Ex: Français, Anglais..."}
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
