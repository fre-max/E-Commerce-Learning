"use client";
import Add_photo from "@/components/Add_photo";
import { StyleEditorDropdown } from "@/components/StyleEditorDropdown";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { StyleConfig, useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore, useProfileStore } from "@/lib/zustand/StoreContext";
import { AlignLeft, Briefcase, Calendar, Eye, EyeClosed, Globe, Mail, MapPin, Phone, RefreshCw, User } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";

type Personal_Info_Field = {
  value: string;
  style?: StyleConfig;
};

// Modifié pour correspondre à la structure réelle du store
type Personal_Info_Type = {
  data: {
    prenom?: Personal_Info_Field;
    nom?: Personal_Info_Field;
    profession?: Personal_Info_Field;
    description?: Personal_Info_Field;
    age?: Personal_Info_Field;
    nationalité?: Personal_Info_Field;
    email?: Personal_Info_Field;
    telephone?: Personal_Info_Field;
    adresse?: Personal_Info_Field;
    photoProfil?: { value: string | File | null; isVariable?: boolean; style?: StyleConfig };
  };
  isVariable?: boolean;
};


export default function Personal_Info() {
  const { GeneralInfo } = useCV_PreConfig_General_Info();
  // Détermination du mode et du store
  const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré"
  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  // Stores

  /*const { Personal_Info: PreConfigPerso2, changePersoInfo: PreConfigChangePerso2 } = useCVPreConfig_2();
  const { Personal_Info: PreConfigPerso3, changePersoInfo: PreConfigChangePerso3 } = useCVPreConfig_3();*/

  const { Personal_Info: PreConfigPerso1, changePersoInfo: PreConfigChangePerso1 } = useCVPreConfig_1();
  const { Personal_Info: PreConfigPerso2, changePersoInfo: PreConfigChangePerso2 } = useCVPreConfig_2();
  const { Personal_Info: PreConfigPerso3, changePersoInfo: PreConfigChangePerso3 } = useCVPreConfig_3();

  const { Personal_Info: CVBuildPerso, changePersoInfo: CVBuildChangePerso } = useCVBuildStore();
  const { UserPersonal_Info: ProfilePerso } = useProfileStore();

  // // DEBUG - Console logs pour diagnostiquer le problème
  // console.log("=== DEBUG Personal_Info.tsx ===");
  // console.log("BuildType:", BuildType);
  // console.log("currentEmplacement:", currentEmplacement);
  // console.log("PreConfigPerso1:", PreConfigPerso1);
  // console.log("PreConfigPerso1.data:", PreConfigPerso1?.data);
  // console.log("================================");

  const [show, setshow] = useState<boolean>(true);

  // Helper pour obtenir la valeur d'un champ (string ou {value: string})
  const getValue = (field: any): string => {
    if (!field) return "";
    if (typeof field === "string") return field;
    if (field.value !== undefined && field.value !== null) return String(field.value);
    return "";
  };

  // Référence pour éviter la boucle infinie entre reset et watch
  const isResettingRef = useRef(false);

  // // Determine BuildType
  // const BuildType = useMemo(() => {
  //   if (selectedCVtypeBuild === "Pré-Configuré") return "Pré-Configuré";
  //   return "Complete";
  // }, [selectedCVtypeBuild]);


  // 1. Sélectionner le bon store pré-configuré via useMemo
  // PreConfigPersonalInfo = les données pour les champs (directement l'objet du store)
  // PreConfigPersonalInfoFull = l'objet complet pour le bouton de section
  const { PreConfigPersonalInfo, PreConfigPersonalInfoFull, PreConfigChangePersoInfo } = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      if (currentEmplacement === "1") {
        return {
          // La structure réelle du store n'a pas de .data, les champs sont directement au niveau racine
          PreConfigPersonalInfo: PreConfigPerso1,
          PreConfigPersonalInfoFull: PreConfigPerso1,
          PreConfigChangePersoInfo: PreConfigChangePerso1
        };
      } else if (currentEmplacement === "2") {
        return {
          PreConfigPersonalInfo: PreConfigPerso2,
          PreConfigPersonalInfoFull: PreConfigPerso2,
          PreConfigChangePersoInfo: PreConfigChangePerso2
        };
      } else if (currentEmplacement === "3") {
        return {
          PreConfigPersonalInfo: PreConfigPerso3,
          PreConfigPersonalInfoFull: PreConfigPerso3,
          PreConfigChangePersoInfo: PreConfigChangePerso3
        };
      }
    }
    // Fallback
    return {
      PreConfigPersonalInfo: CVBuildPerso as any,
      PreConfigPersonalInfoFull: CVBuildPerso as any,
      PreConfigChangePersoInfo: CVBuildChangePerso as any
    };
  }, [BuildType, currentEmplacement, PreConfigPerso1, PreConfigPerso2, PreConfigPerso3, CVBuildPerso, CVBuildChangePerso, PreConfigChangePerso1, PreConfigChangePerso2, PreConfigChangePerso3]);


  // Select appropriate store data
  // const { Personal_Info, changePersoInfo, PreConfigPersonalInfo, PreConfigChangePersoInfo } = useMemo(() => {
  //   let selectedPersoInfo = CVBuildPerso; // Default to Build Store
  //   let selectedChangeInfo = CVBuildChangePerso;
  //   let selectedPreConfigPerso = null;
  //   let selectedPreConfigChange = null;

  //   if (BuildType === "Complete") {
  //     // If we want to sync with Profile store initially or separately, handled here. 
  //     // Assuming CVBuild is the main valid source for "Complete" mode in this context.
  //     // If the requirement is to use ProfileStore when making a new CV from profile:
  //     selectedPersoInfo = CVBuildPerso;
  //     selectedChangeInfo = CVBuildChangePerso;
  //   } else {
  //     // Pre-Configured Mode
  //     if (currentEmplacement === "1") {
  //       selectedPreConfigPerso = PreConfigPerso1;
  //       selectedPreConfigChange = PreConfigChangePerso1;
  //       selectedPersoInfo = PreConfigPerso1; // For form default values
  //     } else if (currentEmplacement === "2") {
  //       selectedPreConfigPerso = PreConfigPerso2;
  //       selectedPreConfigChange = PreConfigChangePerso2;
  //       selectedPersoInfo = PreConfigPerso2;
  //     } else if (currentEmplacement === "3") {
  //       selectedPreConfigPerso = PreConfigPerso3;
  //       selectedPreConfigChange = PreConfigChangePerso3;
  //       selectedPersoInfo = PreConfigPerso3;
  //     }
  //   }

  //   return {
  //     Personal_Info: selectedPersoInfo,
  //     changePersoInfo: selectedChangeInfo,
  //     PreConfigPersonalInfo: selectedPreConfigPerso,
  //     PreConfigChangePersoInfo: selectedPreConfigChange
  //   };
  // }, [BuildType, currentEmplacement, CVBuildPerso, CVBuildChangePerso, PreConfigPerso1, PreConfigChangePerso1, PreConfigPerso2, PreConfigChangePerso2, PreConfigPerso3, PreConfigChangePerso3]);


  // 2. Déterminer les valeurs par défaut
  // 2. Déterminer les valeurs par défaut
  const DefaultPersonalInfo = useMemo(() => {
    if (BuildType === "Pré-Configuré") {
      return PreConfigPersonalInfo || { data: ProfilePerso };
    }
    // Mode Complete : On utilise CVBuildPerso s'il existe (données du CV en cours)
    // Sinon on utilise ProfilePerso (données du compte)
    // IMPORTANT : On ne wrappe pas dans .data en mode Complete
    return Object.keys(CVBuildPerso || {}).length > 2 ? CVBuildPerso : ProfilePerso;
  }, [BuildType, PreConfigPersonalInfo, ProfilePerso, CVBuildPerso]);


  const {
    control,
    register,
    formState: { errors },
    watch,
    reset,
    setValue,
    getValues,
  } = useForm({
    defaultValues: { Info: DefaultPersonalInfo as any },
    mode: "onChange"
  });



  // Watch pour les changements et mise à jour des stores
  // On ignore les mises à jour pendant un reset pour éviter la boucle infinie
  useEffect(() => {
    const subscription = watch((values: any) => {
      // Si on est en train de reset, on ignore la mise à jour
      if (isResettingRef.current) {
        return;
      }

      if (BuildType === "Complete") {
        // En mode Complete, on met à jour CVBuildStore directement
        CVBuildChangePerso(values.Info);
      } else if (PreConfigChangePersoInfo) {
        // En mode Pré-Configuré, on met à jour le store spécifique via PreConfigChangePersoInfo
        PreConfigChangePersoInfo(values.Info);
      }
    });

    return () => subscription?.unsubscribe?.();
  }, [watch, PreConfigChangePersoInfo, BuildType, CVBuildChangePerso]);

  // Synchroniser le formulaire quand le store change (ex: changement de template)
  // On utilise isResettingRef pour éviter que le watch ne déclenche une mise à jour
  useEffect(() => {
    isResettingRef.current = true;
    reset({ Info: DefaultPersonalInfo });
    // Désactiver le flag après un court délai pour permettre au formulaire de se stabiliser
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultPersonalInfo, reset]);

  // Fonction pour gérer le changement de photo de profil
  const handlePhotoChange = (url: string) => {
    if (BuildType === "Complete") {
      setValue("Info.photoProfil.value", url, { shouldDirty: true, shouldTouch: true });
    } else if (BuildType === "Pré-Configuré") {
      setValue("Info.data.photoProfil.value", url, { shouldDirty: true, shouldTouch: true });
      setValue("Info.data.photoProfil.isVariable", false);
    }
  };

  // Fonction pour réinitialiser les données depuis le profil
  const handleResetFromProfile = () => {
    if (BuildType === "Complete") {
      // Mode CV complet : copier tout le profil (structure à plat)
      reset({ Info: ProfilePerso });
      CVBuildChangePerso(ProfilePerso as any);
    } else if (BuildType === "Pré-Configuré" && PreConfigChangePersoInfo) {
      // Mode pré-configuré : initialiser avec la structure { data, isVariable }
      const initData = {
        data: Object.keys(ProfilePerso || {}).reduce((acc, key) => {
          const value = (ProfilePerso as any)[key];
          acc[key] = {
            value: value?.value || value || "",
            isVariable: false  // Désactiver la variabilité individuelle
          };
          return acc;
        }, {} as any),
        isVariable: false
      };
      reset({ Info: initData });
      PreConfigChangePersoInfo(initData);
    }
  };


  // 6. Rendu conditionnel
  if (BuildType === "Complete") {
    return (
      <div className="flex w-full bg-white rounded-2xl p-1 border border-gray-100 flex-col gap-6 shadow-sm">
        <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-gray-900">Infos Personnelles</h3>
            <p className="text-[10px] text-gray-400 font-medium">Mode Edition Complète</p>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={handleResetFromProfile}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
              title="Remplir depuis mon profil"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline ml-2">Profil</span>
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
          <section className="flex flex-col gap-8 animate-in fade-in slide-in-from-top-2 duration-500">
            {/* Groupe Identité & Photo */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <User size={12} className="text-blue-500" />
                <span>Identité</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <Add_photo
                  className="w-28 h-28 shrink-0 shadow-lg ring-4 ring-gray-50 rounded-2xl"
                  onUrlChange={handlePhotoChange}
                  initialUrl={getValue(watch("Info.photoProfil"))}
                />

                <div className="flex flex-col gap-4 w-full">
                  <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                    <InputGroupAddon align="inline-start">
                      <User size={16} className="text-gray-400" />
                    </InputGroupAddon>
                    <InputGroupInput
                      placeholder="Votre nom"
                      {...register("Info.nom.value")}
                      className="text-sm font-medium"
                    />
                    <InputGroupAddon align="inline-end">
                      <StyleEditorDropdown control={control} name="Info.nom.style" />
                    </InputGroupAddon>
                  </InputGroup>

                  <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                    <InputGroupAddon align="inline-start">
                      <User size={16} className="text-gray-400 opacity-50" />
                    </InputGroupAddon>
                    <InputGroupInput
                      placeholder="Votre prénom"
                      {...register("Info.prenom.value")}
                      className="text-sm font-medium"
                    />
                    <InputGroupAddon align="inline-end">
                      <StyleEditorDropdown control={control} name="Info.prenom.style" />
                    </InputGroupAddon>
                  </InputGroup>
                </div>
              </div>
            </div>

            {/* Groupe Professionnel */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <Briefcase size={12} className="text-blue-500" />
                <span>Profession</span>
              </div>

              <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                <InputGroupAddon align="inline-start">
                  <Briefcase size={16} className="text-gray-400" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Intitulé du poste (ex: Développeur Fullstack)"
                  {...register("Info.profession.value")}
                  className="text-sm font-medium"
                />
                <InputGroupAddon align="inline-end">
                  <StyleEditorDropdown control={control} name="Info.profession.style" />
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Groupe Contact */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <Mail size={12} className="text-blue-500" />
                <span>Contact & Localisation</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                  <InputGroupAddon align="inline-start">
                    <Mail size={16} className="text-gray-400" />
                  </InputGroupAddon>
                  <InputGroupInput
                    placeholder="Email"
                    {...register("Info.email.value")}
                    type="email"
                    className="text-sm font-medium"
                  />
                  <InputGroupAddon align="inline-end">
                    <StyleEditorDropdown control={control} name="Info.email.style" />
                  </InputGroupAddon>
                </InputGroup>

                <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                  <InputGroupAddon align="inline-start">
                    <Phone size={16} className="text-gray-400" />
                  </InputGroupAddon>
                  <InputGroupInput
                    placeholder="Téléphone"
                    {...register("Info.telephone.value")}
                    type="tel"
                    className="text-sm font-medium"
                  />
                  <InputGroupAddon align="inline-end">
                    <StyleEditorDropdown control={control} name="Info.telephone.style" />
                  </InputGroupAddon>
                </InputGroup>
              </div>

              <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                <InputGroupAddon align="inline-start">
                  <MapPin size={16} className="text-gray-400" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Adresse (ex: Ouagadougou, Burkina Faso)"
                  {...register("Info.adresse.value")}
                  className="text-sm font-medium"
                />
                <InputGroupAddon align="inline-end">
                  <StyleEditorDropdown control={control} name="Info.adresse.style" />
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Groupe Compléments */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <Calendar size={12} className="text-blue-500" />
                <span>Informations complémentaires</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                  <InputGroupAddon align="inline-start">
                    <Calendar size={16} className="text-gray-400" />
                  </InputGroupAddon>
                  <InputGroupInput
                    placeholder="Âge"
                    {...register("Info.age.value")}
                    className="text-sm font-medium"
                  />
                  <InputGroupAddon align="inline-end">
                    <StyleEditorDropdown control={control} name="Info.age.style" />
                  </InputGroupAddon>
                </InputGroup>

                <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl">
                  <InputGroupAddon align="inline-start">
                    <Globe size={16} className="text-gray-400" />
                  </InputGroupAddon>
                  <InputGroupInput
                    placeholder="Nationalité"
                    {...register("Info.nationalité.value")}
                    className="text-sm font-medium"
                  />
                  <InputGroupAddon align="inline-end">
                    <StyleEditorDropdown control={control} name="Info.nationalité.style" />
                  </InputGroupAddon>
                </InputGroup>
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <AlignLeft size={12} className="text-blue-500" />
                <span>Profil / Description</span>
              </div>

              <InputGroup className="bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-2xl px-1">
                <Textarea
                  placeholder="Présentez-vous en quelques lignes..."
                  {...register("Info.description.value")}
                  className="text-sm font-medium min-h-[120px] bg-transparent border-0 focus-visible:ring-0 py-4"
                />
                <InputGroupAddon align="inline-end" className="items-start pt-4">
                  <StyleEditorDropdown control={control} name="Info.description.style" />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </section>
        )}
      </div>
    );
  }

  // PRE-CONFIG MODE
  return (
    <div className="flex w-full bg-white rounded-2xl p-4 border border-gray-100 flex-col gap-6 shadow-sm">
      <div className="flex w-full justify-between items-center border-b border-gray-50 pb-4">
        <div className="flex flex-col">
          <h3 className="text-sm font-bold text-gray-900">Infos Personnelles</h3>
          <p className="text-[10px] text-gray-400 font-medium">Mode Pré-Configuré {currentEmplacement}</p>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleResetFromProfile}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            title="Remplir depuis mon profil"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline ml-2">Profil</span>
          </Button>

          <PreConfigSectionLockToggleButton
            storeData={PreConfigPersonalInfoFull}
            updateStore={PreConfigChangePersoInfo}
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
        <section className="flex flex-col gap-8 animate-in fade-in slide-in-from-top-2 duration-500">
          {/* Groupe Identité & Photo */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <User size={12} className="text-blue-500" />
              <span>Identité</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <Add_photo
                className="w-28 h-28 shrink-0 shadow-lg ring-4 ring-gray-50 rounded-2xl"
                onUrlChange={handlePhotoChange}
                initialUrl={getValue(watch("Info.data.photoProfil"))}
              />

              <div className="flex flex-col gap-4 w-full">
                <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
                  <InputGroupAddon align="inline-start">
                    <User size={16} className="text-gray-400" />
                  </InputGroupAddon>
                  <InputGroupInput
                    placeholder="Votre nom"
                    {...register("Info.data.nom.value")}
                    readOnly={!PreConfigPersonalInfoFull?.isVariable}
                    className="text-sm font-medium"
                  />
                  <InputGroupAddon align="inline-end">
                    <StyleEditorDropdown control={control} name="Info.data.nom.style" />
                  </InputGroupAddon>
                </InputGroup>

                <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
                  <InputGroupAddon align="inline-start">
                    <User size={16} className="text-gray-400 opacity-50" />
                  </InputGroupAddon>
                  <InputGroupInput
                    placeholder="Votre prénom"
                    {...register("Info.data.prenom.value")}
                    readOnly={!PreConfigPersonalInfoFull?.isVariable}
                    className="text-sm font-medium"
                  />
                  <InputGroupAddon align="inline-end">
                    <StyleEditorDropdown control={control} name="Info.data.prenom.style" />
                  </InputGroupAddon>
                </InputGroup>
              </div>
            </div>
          </div>

          {/* Groupe Professionnel */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <Briefcase size={12} className="text-blue-500" />
              <span>Profession</span>
            </div>

            <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
              <InputGroupAddon align="inline-start">
                <Briefcase size={16} className="text-gray-400" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Intitulé du poste"
                {...register("Info.data.profession.value")}
                readOnly={!PreConfigPersonalInfoFull?.isVariable}
                className="text-sm font-medium"
              />
              <InputGroupAddon align="inline-end">
                <StyleEditorDropdown control={control} name="Info.data.profession.style" />
              </InputGroupAddon>
            </InputGroup>
          </div>

          {/* Groupe Contact */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <Mail size={12} className="text-blue-500" />
              <span>Contact & Localisation</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
                <InputGroupAddon align="inline-start">
                  <Mail size={16} className="text-gray-400" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Email"
                  {...register("Info.data.email.value")}
                  type="email"
                  readOnly={!PreConfigPersonalInfoFull?.isVariable}
                  className="text-sm font-medium"
                />
                <InputGroupAddon align="inline-end">
                  <StyleEditorDropdown control={control} name="Info.data.email.style" />
                </InputGroupAddon>
              </InputGroup>

              <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
                <InputGroupAddon align="inline-start">
                  <Phone size={16} className="text-gray-400" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Téléphone"
                  {...register("Info.data.telephone.value")}
                  type="tel"
                  readOnly={!PreConfigPersonalInfoFull?.isVariable}
                  className="text-sm font-medium"
                />
                <InputGroupAddon align="inline-end">
                  <StyleEditorDropdown control={control} name="Info.data.telephone.style" />
                </InputGroupAddon>
              </InputGroup>
            </div>

            <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
              <InputGroupAddon align="inline-start">
                <MapPin size={16} className="text-gray-400" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Adresse"
                {...register("Info.data.adresse.value")}
                readOnly={!PreConfigPersonalInfoFull?.isVariable}
                className="text-sm font-medium"
              />
              <InputGroupAddon align="inline-end">
                <StyleEditorDropdown control={control} name="Info.data.adresse.style" />
              </InputGroupAddon>
            </InputGroup>
          </div>

          {/* Groupe Compléments */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <Calendar size={12} className="text-blue-500" />
              <span>Informations complémentaires</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
                <InputGroupAddon align="inline-start">
                  <Calendar size={16} className="text-gray-400" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Âge"
                  {...register("Info.data.age.value")}
                  readOnly={!PreConfigPersonalInfoFull?.isVariable}
                  className="text-sm font-medium"
                />
                <InputGroupAddon align="inline-end">
                  <StyleEditorDropdown control={control} name="Info.data.age.style" />
                </InputGroupAddon>
              </InputGroup>

              <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-xl ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
                <InputGroupAddon align="inline-start">
                  <Globe size={16} className="text-gray-400" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Nationalité"
                  {...register("Info.data.nationalité.value")}
                  readOnly={!PreConfigPersonalInfoFull?.isVariable}
                  className="text-sm font-medium"
                />
                <InputGroupAddon align="inline-end">
                  <StyleEditorDropdown control={control} name="Info.data.nationalité.style" />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <AlignLeft size={12} className="text-blue-500" />
              <span>Profil / Description</span>
            </div>

            <InputGroup className={`bg-gray-50/50 border-gray-100 hover:border-blue-200 transition-colors rounded-2xl px-1 ${!PreConfigPersonalInfoFull?.isVariable && 'opacity-75'}`}>
              <Textarea
                placeholder="Présentez-vous..."
                {...register("Info.data.description.value")}
                readOnly={!PreConfigPersonalInfoFull?.isVariable}
                className="text-sm font-medium min-h-[100px] bg-transparent border-0 focus-visible:ring-0 py-4"
              />
              <InputGroupAddon align="inline-end" className="items-start pt-4">
                <StyleEditorDropdown control={control} name="Info.data.description.style" />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </section>
      )}
    </div>
  );
}
