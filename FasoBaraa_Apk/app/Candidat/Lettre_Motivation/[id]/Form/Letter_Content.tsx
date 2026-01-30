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
import { Textarea } from "@/components/ui/textarea";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import FieldLockLegend from "./FieldLockLegend";
import { PreConfigBulkLockToggleButton, PreConfigLockToggleButton, PreConfigSectionLockToggleButton } from "./PreConfigLockToggle";
import { getPreConfigFieldBorderClass, getPreConfigFieldLockStatus } from "./preConfigLockHelpers";

export default function Letter_Content() {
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
                activeData: store.Lettre.Letter_Content,
                activeStoreData: store.Lettre.Letter_Content,
                changeData: store.changeLetterContent
            };
        }
        return {
            activeData: lettreStore.Letter_Content,
            activeStoreData: null,
            changeData: lettreStore.changeLetterContent as any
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
                    Contenu de la Lettre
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
                                    if (currentEmplacement === "1") l1.ChangeLettreState({ Letter_Content: data });
                                    else if (currentEmplacement === "2") l2.ChangeLettreState({ Letter_Content: data });
                                    else l3.ChangeLettreState({ Letter_Content: data });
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
                <section className="flex flex-col gap-3">
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Objet</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("objet")}
                            placeholder="Candidature pour le poste de..."
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("objet", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="objet"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("objet", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Salutation</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("salutation")}
                            placeholder="Madame, Monsieur,"
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("salutation", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="salutation"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("salutation", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Introduction</InputGroupButton>
                        </InputGroupAddon>
                        <Textarea
                            {...register("introduction")}
                            placeholder="Présentez-vous et expliquez pourquoi vous écrivez cette lettre..."
                            rows={3}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("introduction", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="introduction"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("introduction", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Motivation</InputGroupButton>
                        </InputGroupAddon>
                        <Textarea
                            {...register("motivation")}
                            placeholder="Expliquez pourquoi cette entreprise et ce poste vous intéressent..."
                            rows={4}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("motivation", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="motivation"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("motivation", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Compétences & Expériences</InputGroupButton>
                        </InputGroupAddon>
                        <Textarea
                            {...register("competences")}
                            placeholder="Décrivez vos compétences et expériences pertinentes pour ce poste..."
                            rows={4}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("competences", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="competences"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("competences", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Valeur Ajoutée</InputGroupButton>
                        </InputGroupAddon>
                        <Textarea
                            {...register("valeurAjoutee")}
                            placeholder="Expliquez ce que vous pouvez apporter à l'entreprise..."
                            rows={4}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("valeurAjoutee", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="valeurAjoutee"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("valeurAjoutee", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Conclusion</InputGroupButton>
                        </InputGroupAddon>
                        <Textarea
                            {...register("conclusion")}
                            placeholder="Concluez votre lettre et indiquez votre disponibilité..."
                            rows={3}
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("conclusion", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="conclusion"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("conclusion", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Formule de politesse</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("signature")}
                            placeholder="Cordialement,"
                            className={isPreConfigMode ? getPreConfigFieldBorderClass(getPreConfigFieldLockStatus("signature", activeStoreData)) : ""}
                        />
                        {isPreConfigMode && (
                            <InputGroupAddon align="inline-end">
                                <PreConfigLockToggleButton
                                    fieldPath="signature"
                                    storeData={activeStoreData}
                                    updateStore={changeData}
                                    isLocked={getPreConfigFieldLockStatus("signature", activeStoreData)}
                                />
                            </InputGroupAddon>
                        )}
                    </InputGroup>
                </section>
            )}
        </div>
    );
}
