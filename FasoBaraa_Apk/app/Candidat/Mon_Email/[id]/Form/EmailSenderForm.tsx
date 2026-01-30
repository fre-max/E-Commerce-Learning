"use client";
import Add_photo from "@/components/Add_photo";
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

export default function EmailSenderForm() {
    const { sender, setSender } = useEmailStore();
    const [show, setShow] = useState<boolean>(true);

    const {
        register,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: sender,
        mode: "onChange",
    });

    useEffect(() => {
        const subscription = watch((values) => {
            setSender(values);
        });
        return () => subscription.unsubscribe();
    }, [watch, setSender]);

    return (
        <div className="flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
            <div className="flex w-full justify-between">
                <h2 className="text-lg font-bold text-gray-900">Vos Informations</h2>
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
                    <div className="flex gap-3 w-full">
                        <Add_photo className="w-24 h-24" />
                        <div className="flex flex-col justify-center gap-3 w-full">
                            <InputGroup>
                                <InputGroupAddon align="inline-start">
                                    <InputGroupButton>Nom</InputGroupButton>
                                </InputGroupAddon>
                                <InputGroupInput
                                    {...register("nom", { required: "Requis" })}
                                    className={errors.nom ? "border-red-500" : ""}
                                />
                            </InputGroup>

                            <InputGroup>
                                <InputGroupAddon align="inline-start">
                                    <InputGroupButton>Prénom</InputGroupButton>
                                </InputGroupAddon>
                                <InputGroupInput
                                    {...register("prenom", { required: "Requis" })}
                                    className={errors.prenom ? "border-red-500" : ""}
                                />
                            </InputGroup>
                        </div>
                    </div>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Profession</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput {...register("profession")} />
                    </InputGroup>

                    <InputGroup>
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton>Email</InputGroupButton>
                        </InputGroupAddon>
                        <InputGroupInput
                            {...register("email", { required: "Requis" })}
                            type="email"
                            className={errors.email ? "border-red-500" : ""}
                        />
                    </InputGroup>

                    <div className="flex gap-3 w-full">
                        <InputGroup>
                            <InputGroupAddon align="inline-start">
                                <InputGroupButton>Tél</InputGroupButton>
                            </InputGroupAddon>
                            <InputGroupInput {...register("telephone")} type="tel" />
                        </InputGroup>

                        <InputGroup>
                            <InputGroupAddon align="inline-start">
                                <InputGroupButton>Adresse</InputGroupButton>
                            </InputGroupAddon>
                            <InputGroupInput {...register("adresse")} />
                        </InputGroup>
                    </div>
                </section>
            )}
        </div>
    );
}
