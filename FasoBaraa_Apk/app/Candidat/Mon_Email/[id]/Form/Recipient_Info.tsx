"use client";
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { useEmailLockStore } from "@/lib/zustand/Email/EmailLockStore";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import FieldLockLegend from "./FieldLockLegend";
import { LockToggleButton } from "./Lock_Unlock";
import { getFieldBorderClass, getFieldLockStatus } from "./fieldLockHelpers";
import { initializeRecipientFields } from "./formFieldsInitializers";

export default function Recipient_Info() {
    const { recipient, setRecipient } = useEmailStore();
    const { tabs, setTabs } = useEmailLockStore();
    const { selectedCVtypeBuild } = useApplicationStore();
    const [show, setshow] = useState<boolean>(true);

    const {
        register,
        watch,
    } = useForm({
        defaultValues: recipient,
        mode: "onChange",
    });

    // Initialize fields for pre-configured mode
    useEffect(() => {
        if (selectedCVtypeBuild === 'Pré-Configuré') {
            const recipientTab = tabs.find(tab => tab.id === "Recipient_Info");

            if (!recipientTab) {
                const fields = initializeRecipientFields();
                setTabs([...tabs, { id: "Recipient_Info", Name: "Informations du Destinataire", Fields: fields } as any]);
            }
        }
    }, [selectedCVtypeBuild, tabs, setTabs]);

    useEffect(() => {
        const subscription = watch((values) => {
            setRecipient(values);
        });

        return () => subscription.unsubscribe();
    }, [watch, setRecipient]);

    return (
        <div className="flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
            <div className="flex w-full justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                    Informations du Destinataire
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
                    {/* Nom du destinataire */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Nom du destinataire</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            {...register("nom")}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Recipient_Nom", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Recipient_Nom", isVariable: false }} tabId="Recipient_Info" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Entreprise */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Entreprise</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            {...register("entreprise")}
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Recipient_Entreprise", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Recipient_Entreprise", isVariable: false }} tabId="Recipient_Info" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Email */}
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Email</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            {...register("email")}
                            type="email"
                            className={selectedCVtypeBuild === 'Pré-Configuré'
                                ? getFieldBorderClass(getFieldLockStatus("Recipient_Email", tabs))
                                : ""}
                        />
                        {
                            selectedCVtypeBuild === 'Pré-Configuré' &&
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton> <LockToggleButton field={{ id: "Recipient_Email", isVariable: false }} tabId="Recipient_Info" /></InputGroupButton>
                            </InputGroupAddon>
                        }
                    </InputGroup>

                    {/* Téléphone et Adresse */}
                    <div className="flex gap-3 w-full">
                        <InputGroup>
                            <InputGroupAddon align="inline-start">
                                <InputGroupButton>Téléphone</InputGroupButton>
                            </InputGroupAddon>

                            <InputGroupInput
                                {...register("telephone")}
                                type="tel"
                                className={selectedCVtypeBuild === 'Pré-Configuré'
                                    ? getFieldBorderClass(getFieldLockStatus("Recipient_Telephone", tabs))
                                    : ""}
                            />
                            {
                                selectedCVtypeBuild === 'Pré-Configuré' &&
                                <InputGroupAddon align="inline-end">
                                    <InputGroupButton> <LockToggleButton field={{ id: "Recipient_Telephone", isVariable: false }} tabId="Recipient_Info" /></InputGroupButton>
                                </InputGroupAddon>
                            }
                        </InputGroup>

                        <InputGroup>
                            <InputGroupAddon align="inline-start">
                                <InputGroupButton>Adresse</InputGroupButton>
                            </InputGroupAddon>

                            <InputGroupInput
                                {...register("adresse")}
                                className={selectedCVtypeBuild === 'Pré-Configuré'
                                    ? getFieldBorderClass(getFieldLockStatus("Recipient_Adresse", tabs))
                                    : ""}
                            />
                            {
                                selectedCVtypeBuild === 'Pré-Configuré' &&
                                <InputGroupAddon align="inline-end">
                                    <InputGroupButton> <LockToggleButton field={{ id: "Recipient_Adresse", isVariable: false }} tabId="Recipient_Info" /></InputGroupButton>
                                </InputGroupAddon>
                            }
                        </InputGroup>
                    </div>
                </section>
            )}
        </div>
    );
}
