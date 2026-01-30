"use client";
import { useLettre_PreConfig_General_Info, useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/LettrePreConfigStore";
import { useLettreStore } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/useLettreStore";
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import FieldLockLegend from "./FieldLockLegend";
import { PreConfigLockToggleButton, PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";
import { getPreConfigFieldBorderClass, getPreConfigFieldLockStatus } from "./preConfigLockHelpers";

export default function Recipient_Info() {
    const { GeneralLettreInfo } = useLettre_PreConfig_General_Info();

    // Détermination du mode
    const isPreConfigMode = GeneralLettreInfo.PreConfigUse && GeneralLettreInfo.CurrentUseEmplacement !== "null";
    const currentEmplacement = GeneralLettreInfo.CurrentUseEmplacement;

    // Stores
    const l1 = useLettrePreConfig_1();
    const l2 = useLettrePreConfig_2();
    const l3 = useLettrePreConfig_3();
    const lettreStore = useLettreStore();

    const [show, setshow] = useState<boolean>(true);
    const isResettingRef = useRef(false);

    // Sélection du store actif
    const { activeData, activeStoreData, changeData } = useMemo(() => {
        if (isPreConfigMode) {
            const store = currentEmplacement === "1" ? l1 : currentEmplacement === "2" ? l2 : l3;
            return {
                activeData: store.Lettre.Recipient_Info,
                activeStoreData: store.Lettre.Recipient_Info,
                changeData: store.changeRecipientInfo
            };
        }
        return {
            activeData: lettreStore.Recipient_Info,
            activeStoreData: null,
            changeData: lettreStore.changeRecipientInfo as any
        };
    }, [isPreConfigMode, currentEmplacement, l1, l2, l3, lettreStore]);

    // Valeurs par défaut
    const DefaultValues = useMemo(() => {
        if (isPreConfigMode) {
            const data = (activeData as any).data || {};
            const values: any = {};
            Object.entries(data).forEach(([key, val]: [string, any]) => {
                values[key] = val?.value ?? "";
            });
            return values;
        }
        return activeData;
    }, [isPreConfigMode, activeData]);

    const {
        register,
        formState: { errors },
        watch,
        reset,
    } = useForm({
        defaultValues: DefaultValues,
        mode: "onChange",
    });

    // Mise à jour du store
    useEffect(() => {
        const subscription = watch((values) => {
            if (isResettingRef.current) return;

            if (isPreConfigMode) {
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
                changeData(values);
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, changeData, isPreConfigMode, activeData]);

    // Reset du formulaire
    useEffect(() => {
        isResettingRef.current = true;
        reset(DefaultValues);
        const timeout = setTimeout(() => {
            isResettingRef.current = false;
        }, 100);
        return () => clearTimeout(timeout);
    }, [DefaultValues, reset]);

    return (
        <div className="flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
            <div className="flex w-full justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                    Informations du Destinataire
                </h2>

                <div className="flex gap-1.5 items-center">
                    {isPreConfigMode && (
                        <PreConfigSectionLockToggleButton
                            storeData={activeStoreData}
                            updateStore={(data) => {
                                if (currentEmplacement === "1") l1.ChangeLettreState({ Recipient_Info: data });
                                else if (currentEmplacement === "2") l2.ChangeLettreState({ Recipient_Info: data });
                                else l3.ChangeLettreState({ Recipient_Info: data });
                            }}
                        />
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
                <section className="flex flex-col gap-3">
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Nom du destinataire</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("nom")}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("nom", activeStoreData)) : ""}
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
                            <InputGroupButton>Entreprise</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("entreprise")}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("entreprise", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="entreprise"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("entreprise", activeStoreData)}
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

                    <div className="flex gap-3 w-full">
                        <InputGroup>
                            <InputGroupAddon align="inline-start">
                                <InputGroupButton>Téléphone</InputGroupButton>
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
                </section>
            )}
        </div>
    );
}
