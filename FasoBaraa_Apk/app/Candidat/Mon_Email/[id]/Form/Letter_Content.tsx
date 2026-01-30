"use client";
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { useEmailLockStore } from "@/lib/zustand/Email/EmailLockStore";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import FieldLockLegend from "./FieldLockLegend";
import { LockToggleButton } from "./Lock_Unlock";
import { getFieldBorderClass, getFieldLockStatus } from "./fieldLockHelpers";
import { initializeLetterContentFields } from "./formFieldsInitializers";

export default function Letter_Content() {
    const { content, setContent } = useEmailStore();
    const { tabs, setTabs } = useEmailLockStore();
    const { selectedCVtypeBuild } = useApplicationStore();
    const [show, setshow] = useState<boolean>(true);

    const {
        register,
        watch,
    } = useForm({
        defaultValues: content,
        mode: "onChange",
    });

    // Initialize fields for pre-configured mode
    useEffect(() => {
        if (selectedCVtypeBuild === 'Pré-Configuré') {
            const letterTab = tabs.find(tab => tab.id === "Letter_Content");

            if (!letterTab) {
                const fields = initializeLetterContentFields();
                setTabs([...tabs, { id: "Letter_Content", Name: "Contenu de la Lettre", Fields: fields } as any]);
            }
        }
    }, [selectedCVtypeBuild, tabs, setTabs]);

    useEffect(() => {
        const subscription = watch((values) => {
            setContent(values);
        });

        return () => subscription.unsubscribe();
    }, [watch, setContent]);

    return (
        <div className="flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
            <div className="flex w-full justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                    Contenu de la Lettre
                </h2>

                <div className="flex gap-1.5">
                    <Button
                        size={"icon"}
                        variant={"outline"}
                        onClick={() => setshow(!show)}
                    >
                        {show ? <Eye /> : <EyeClosed />}
                    </Button>
                </div>
            </div>

            {selectedCVtypeBuild === 'Pré-Configuré' && <FieldLockLegend />}
            {show && (
                <section className="flex flex-col gap-3">
                    {/* Objet */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Objet</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            {...register("objet")}
                            placeholder="Candidature pour le poste de..."
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Objet", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Objet", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Salutation */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Salutation</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            {...register("salutation")}
                            placeholder="Madame, Monsieur,"
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Salutation", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Salutation", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Introduction */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Introduction</InputGroupButton>
                        </InputGroupAddon>

                        <Textarea
                            {...register("introduction")}
                            placeholder="Présentez-vous et expliquez pourquoi vous écrivez cette lettre..."
                            rows={3}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Introduction", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Introduction", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Motivation */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Motivation</InputGroupButton>
                        </InputGroupAddon>

                        <Textarea
                            {...register("motivation")}
                            placeholder="Expliquez pourquoi cette entreprise et ce poste vous intéressent..."
                            rows={4}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Motivation", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Motivation", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Compétences */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Compétences & Expériences</InputGroupButton>
                        </InputGroupAddon>

                        <Textarea
                            {...register("competences")}
                            placeholder="Décrivez vos compétences et expériences pertinentes pour ce poste..."
                            rows={4}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Competences", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Competences", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Valeur Ajoutée */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Valeur Ajoutée</InputGroupButton>
                        </InputGroupAddon>

                        <Textarea
                            {...register("valeurAjoutee")}
                            placeholder="Expliquez ce que vous pouvez apporter à l'entreprise..."
                            rows={4}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_ValeurAjoutee", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_ValeurAjoutee", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Conclusion */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Conclusion</InputGroupButton>
                        </InputGroupAddon>

                        <Textarea
                            {...register("conclusion")}
                            placeholder="Concluez votre lettre et indiquez votre disponibilité..."
                            rows={3}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Conclusion", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Conclusion", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Signature */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Formule de politesse</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            {...register("signature")}
                            placeholder="Cordialement,"
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Letter_Signature", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Letter_Signature", isVariable: false }} tabId="Letter_Content" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>
                </section>
            )}
        </div>
    );
}
