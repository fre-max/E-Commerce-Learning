"use client";
import { Button } from "@/components/ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function EmailContentForm() {
    const { content, setContent } = useEmailStore();
    const [show, setShow] = useState<boolean>(true);

    const { register, watch } = useForm({
        defaultValues: content,
        mode: "onChange",
    });

    useEffect(() => {
        const subscription = watch((values) => {
            setContent(values);
        });
        return () => subscription.unsubscribe();
    }, [watch, setContent]);

    return (
        <div className="flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
            <div className="flex w-full justify-between">
                <h2 className="text-lg font-bold text-gray-900">Contenu</h2>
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
                            <InputGroupButton>Objet</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("objet")}
                            placeholder="Candidature pour le poste de..."
                        />
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Salutation</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("salutation")}
                            placeholder="Madame, Monsieur,"
                        />
                    </InputGroup>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Introduction</label>
                        <Textarea
                            {...register("introduction")}
                            placeholder="Je me permets de vous contacter..."
                            rows={3}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Motivation</label>
                        <Textarea
                            {...register("motivation")}
                            placeholder="Votre entreprise m'intéresse car..."
                            rows={4}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Compétences</label>
                        <Textarea
                            {...register("competences")}
                            placeholder="Mes expériences précédentes..."
                            rows={4}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Conclusion</label>
                        <Textarea
                            {...register("conclusion")}
                            placeholder="Je reste à votre disposition..."
                            rows={2}
                        />
                    </div>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Signature</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("signature")}
                            placeholder="Cordialement,"
                        />
                    </InputGroup>
                </section>
            )}
        </div>
    );
}
