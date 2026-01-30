"use client";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import Add_photo from "@/components/Add_photo";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
// import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useLettre_PreConfig_General_Info, useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/LettrePreConfigStore";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import FieldLockLegend from "./FieldLockLegend";
import { PreConfigBulkLockToggleButton, PreConfigLockToggleButton, PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";
import { getPreConfigFieldBorderClass, getPreConfigFieldLockStatus } from "./preConfigLockHelpers";

export default function Personal_Info() {
  const { GeneralLettreInfo } = useLettre_PreConfig_General_Info();

  // Détermination du mode
  const isPreConfigMode = GeneralLettreInfo.PreConfigUse && GeneralLettreInfo.CurrentUseEmplacement !== "null";
  const currentEmplacement = GeneralLettreInfo.CurrentUseEmplacement;

  // Stores
  const l1 = useLettrePreConfig_1();
  const l2 = useLettrePreConfig_2();
  const l3 = useLettrePreConfig_3();
  // const globalStore = useProfileStore();
  const { UserPersonal_Info: ProfilePerso, UserchangePersoInfo } = useProfileStore();

  const [show, setshow] = useState<boolean>(true);
  const isResettingRef = useRef(false);

  // Sélection du store actif
  const { activeData, activeStoreData, changeData } = useMemo(() => {
    if (isPreConfigMode) {
      const store = currentEmplacement === "1" ? l1 : currentEmplacement === "2" ? l2 : l3;
      return {
        activeData: store.Lettre.Lettre_Personal_Info,
        activeStoreData: store.Lettre.Lettre_Personal_Info, // Pour le lock button de section
        changeData: store.changePersonalInfo
      };
    }
    return {
      activeData: ProfilePerso,
      activeStoreData: null,
      changeData: UserchangePersoInfo as any
    };
  }, [isPreConfigMode, currentEmplacement, l1, l2, l3, ProfilePerso]);

  // Valeurs par défaut pour le formulaire
  const DefaultValues = useMemo(() => {
    if (isPreConfigMode) {
      // Si on a des données dans le slot, on les utilise, sinon on peut utiliser le profil
      const data = (activeData as any).data || {};
      const hasData = Object.keys(data).length > 0;

      if (hasData) {
        // Extraction des valeurs pour React Hook Form
        const values: any = {};
        Object.entries(data).forEach(([key, val]: [string, any]) => {
          values[key] = val?.value ?? "";
        });
        return values;
      }
    }
    // Mode classique ou Slot vide -> Utiliser les données globales si présentes ou le profil
    return (activeData && Object.keys(activeData).length > 0) ? activeData : ProfilePerso;
  }, [isPreConfigMode, activeData, ProfilePerso]);

  const {
    register,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    defaultValues: DefaultValues,
    mode: "onChange"
  });

  // Mise à jour du store lors des changements du formulaire
  useEffect(() => {
    const subscription = watch((values) => {
      if (isResettingRef.current) return;

      if (isPreConfigMode) {
        // En mode pré-configuré, on structure les données avec value/isVariable/style
        const structuredData: any = {};
        const currentData = (activeData as any).data || {};
        Object.entries(values).forEach(([key, val]) => {
          const currentField = currentData[key];
          structuredData[key] = {
            ...currentField,
            value: val ?? "",
            isVariable: currentField?.isVariable ?? true
          };
        });
        changeData(structuredData);
      } else {
        // Mode classique
        changeData(values);
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, changeData, isPreConfigMode, activeData]);

  // Reset du formulaire quand le store actif change
  useEffect(() => {
    isResettingRef.current = true;
    reset(DefaultValues);
    const timeout = setTimeout(() => {
      isResettingRef.current = false;
    }, 100);
    return () => clearTimeout(timeout);
  }, [DefaultValues, reset]);

  const handlePhotoChange = (url: string) => {
    if (isPreConfigMode) {
      changeData({
        photoProfil: { value: url, isVariable: false }
      });
    } else {
      changeData({ photoProfil: url });
    }
  };

  return (
    <div className=" flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
      <div className=" flex w-full justify-between">
        <h2 className="text-lg font-bold text-gray-900">
          Informations personnelles
        </h2>

        <div className="flex gap-1.5 items-center">
          {isPreConfigMode && (
            <div className="flex gap-2 items-center">
              <PreConfigBulkLockToggleButton
                storeData={activeStoreData}
                updateStore={changeData}
              />
              <PreConfigSectionLockToggleButton
                storeData={activeStoreData}
                updateStore={(data) => {
                  // Pour la section, on s'assure de passer l'objet complet { data, isVariable }
                  if (currentEmplacement === "1") l1.ChangeLettreState({ Lettre_Personal_Info: data });
                  else if (currentEmplacement === "2") l2.ChangeLettreState({ Lettre_Personal_Info: data });
                  else l3.ChangeLettreState({ Lettre_Personal_Info: data });
                }}
              />
            </div>
          )}
          <Button
            size={"icon"}
            variant={"outline"}
            onClick={() => setshow(!show)}
          >
            {show ? <Eye className="w-4 h-4" /> : <EyeClosed className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {isPreConfigMode && <FieldLockLegend />}

      {show && (
        <section className=" flex flex-col gap-3">
          <div className=" flex gap-3 w-full">
            <Add_photo className=" w-24 h-24" onUrlChange={handlePhotoChange} />
            <div className=" flex flex-col justify-center gap-3 w-full">
              <InputGroup>
                <InputGroupAddon align="inline-start">
                  <InputGroupButton>Nom</InputGroupButton>
                </InputGroupAddon>
                <InputGroupInput
                  {...register("nom", { required: "Le nom est obligatoire" })}
                  className={`${errors.nom ? "border-red-500" : ""} ${isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("nom", activeStoreData)) : ""
                    }`}
                />
                {isPreConfigMode && (
                  <InputGroupAddon align="inline-end">
                    <PreConfigLockToggleButton
                      fieldPath="nom"
                      storeData={activeStoreData}
                      updateStore={changeData}
                      isLocked={getPreConfigFieldLockStatus("nom", activeStoreData)}
                    />
                  </InputGroupAddon>
                )}
              </InputGroup>

              <InputGroup>
                <InputGroupAddon align="inline-start">
                  <InputGroupButton>Prenom</InputGroupButton>
                </InputGroupAddon>
                <InputGroupInput
                  {...register("prenom", { required: "Le prénom est obligatoire" })}
                  className={`${errors.prenom ? "border-red-500" : ""} ${isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("prenom", activeStoreData)) : ""
                    }`}
                />
                {isPreConfigMode && (
                  <InputGroupAddon align="inline-end">
                    <PreConfigLockToggleButton
                      fieldPath="prenom"
                      storeData={activeStoreData}
                      updateStore={changeData}
                      isLocked={getPreConfigFieldLockStatus("prenom", activeStoreData)}
                    />
                  </InputGroupAddon>
                )}
              </InputGroup>
            </div>
          </div>

          <InputGroup>
            <InputGroupAddon align="inline-start">
              <InputGroupButton>Profession</InputGroupButton>
            </InputGroupAddon>
            <InputGroupInput
              {...register("profession")}
              className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("profession", activeStoreData)) : ""}
            />
            {isPreConfigMode && (
              <InputGroupAddon align="inline-end">
                <PreConfigLockToggleButton
                  fieldPath="profession"
                  storeData={activeStoreData}
                  updateStore={changeData}
                  isLocked={getPreConfigFieldLockStatus("profession", activeStoreData)}
                />
              </InputGroupAddon>
            )}
          </InputGroup>

          <InputGroup>
            <InputGroupAddon align="inline-start">
              <InputGroupButton>Email</InputGroupButton>
            </InputGroupAddon>
            <InputGroupInput
              {...register("email")}
              type="email"
              className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("email", activeStoreData)) : ""}
            />
            {isPreConfigMode && (
              <InputGroupAddon align="inline-end">
                <PreConfigLockToggleButton
                  fieldPath="email"
                  storeData={activeStoreData}
                  updateStore={changeData}
                  isLocked={getPreConfigFieldLockStatus("email", activeStoreData)}
                />
              </InputGroupAddon>
            )}
          </InputGroup>

          <InputGroup>
            <InputGroupAddon align="inline-start">
              <InputGroupButton>Description</InputGroupButton>
            </InputGroupAddon>
            <Textarea
              {...register("description")}
              className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("description", activeStoreData)) : ""}
            />
            {isPreConfigMode && (
              <InputGroupAddon align="inline-end">
                <PreConfigLockToggleButton
                  fieldPath="description"
                  storeData={activeStoreData}
                  updateStore={changeData}
                  isLocked={getPreConfigFieldLockStatus("description", activeStoreData)}
                />
              </InputGroupAddon>
            )}
          </InputGroup>

          <div className=" flex gap-3 w-full">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Telephone</InputGroupButton>
              </InputGroupAddon>
              <InputGroupInput
                {...register("telephone")}
                type="tel"
                className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("telephone", activeStoreData)) : ""}
              />
              {isPreConfigMode && (
                <InputGroupAddon align="inline-end">
                  <PreConfigLockToggleButton
                    fieldPath="telephone"
                    storeData={activeStoreData}
                    updateStore={changeData}
                    isLocked={getPreConfigFieldLockStatus("telephone", activeStoreData)}
                  />
                </InputGroupAddon>
              )}
            </InputGroup>

            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Adresse</InputGroupButton>
              </InputGroupAddon>
              <InputGroupInput
                {...register("adresse")}
                className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("adresse", activeStoreData)) : ""}
              />
              {isPreConfigMode && (
                <InputGroupAddon align="inline-end">
                  <PreConfigLockToggleButton
                    fieldPath="adresse"
                    storeData={activeStoreData}
                    updateStore={changeData}
                    isLocked={getPreConfigFieldLockStatus("adresse", activeStoreData)}
                  />
                </InputGroupAddon>
              )}
            </InputGroup>
          </div>

          <div className=" flex gap-3 w-full">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Age</InputGroupButton>
              </InputGroupAddon>
              <InputGroupInput
                {...register("age")}
                className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("age", activeStoreData)) : ""}
              />
              {isPreConfigMode && (
                <InputGroupAddon align="inline-end">
                  <PreConfigLockToggleButton
                    fieldPath="age"
                    storeData={activeStoreData}
                    updateStore={changeData}
                    isLocked={getPreConfigFieldLockStatus("age", activeStoreData)}
                  />
                </InputGroupAddon>
              )}
            </InputGroup>

            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Nationnalité</InputGroupButton>
              </InputGroupAddon>
              <InputGroupInput
                {...register("nationalité")}
                className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("nationalité", activeStoreData)) : ""}
              />
              {isPreConfigMode && (
                <InputGroupAddon align="inline-end">
                  <PreConfigLockToggleButton
                    fieldPath="nationalité"
                    storeData={activeStoreData}
                    updateStore={changeData}
                    isLocked={getPreConfigFieldLockStatus("nationalité", activeStoreData)}
                  />
                </InputGroupAddon>
              )}
            </InputGroup>
          </div>
        </section>
      )}
    </div>
  );
}
