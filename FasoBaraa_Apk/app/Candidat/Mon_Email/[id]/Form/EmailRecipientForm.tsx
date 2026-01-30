"use client";
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function EmailRecipientForm() {
    const { recipient, setRecipient } = useEmailStore();
    const [show, setShow] = useState<boolean>(true);

    const { register, watch } = useForm({
        defaultValues: recipient,
        mode: "onChange",
    });

    useEffect(() => {
        const subscription = watch((values) => {
            setRecipient(values);
        });
        return () => subscription.unsubscribe();
    }, [watch, setRecipient]);

    return (
        <div className="flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
            <div className="flex w-full justify-between">
                <h2 className="text-lg font-bold text-gray-900">Destinataire</h2>
                <Button
                    size={"icon"}
                    variant={"outline"}
                    onClick={() => setShow(!show)}
                >
                    {show ? <Eye /> : <EyeClosed />}
                </Button>
            </div>

            {show && (
                <section className="flex flex-col gap-3">
                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Nom</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput {...register("nom")} placeholder="Nom du recruteur" />
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Entreprise</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput {...register("entreprise")} placeholder="Nom de l'entreprise" />
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Email</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput {...register("email")} type="email" placeholder="recruteur@entreprise.com" />
                    </InputGroup>
                </section>
            )}
        </div>
    );
}
