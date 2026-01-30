"use client";
import Add_photo from "@/components/Add_photo";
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
import { useProfileStore } from "@/lib/zustand/StoreContext";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import FieldLockLegend from "./FieldLockLegend";
import { LockToggleButton } from "./Lock_Unlock";
import { getFieldBorderClass, getFieldLockStatus } from "./fieldLockHelpers";
import { initializePersonalInfoFields } from "./formFieldsInitializers";

type form_Type = {
  prenom?: string;
  nom?: string;
  age?: string;
  nationalité?: string;
  email?: string;
  profession?: string;
  description?: string;
  telephone?: string;
  adresse?: string;
  photoProfil?: File;
};


export default function Personal_Info() {
  // const show_State = useFormToShow((store) => store.FormShow);
  // const show_Setter = useFormToShow((store) => store.changeShow);

  const { sender, setSender } = useEmailStore();
  const { UserPersonal_Info } = useProfileStore();
  const { tabs, setTabs } = useEmailLockStore();

  const { selectedCVtypeBuild, setSelectedCVtypeBuild } = useApplicationStore();

  const [CVshow, CVsetshow] = useState<boolean>(true);
  const [show, setshow] = useState<boolean>(true);

  // Use sender data as default, falling back to UserPersonal_Info if empty (optional logic)
  const defaultValues = sender;
  const {
    control,
    register,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: defaultValues,
    mode: "onChange" // Validation en temps réel
  });

  // Initialiser les champs pour les CVs pré-configurés
  useEffect(() => {
    if (selectedCVtypeBuild === 'Pré-Configuré') {
      const personalInfoTab = tabs.find(tab => tab.id === "Personal_Info");

      if (!personalInfoTab) {
        const fields = initializePersonalInfoFields();
        setTabs([...tabs, { id: "Personal_Info", Name: "Informations Personnelles", Fields: fields } as any]);
      }
    }
  }, [selectedCVtypeBuild, tabs, setTabs]);

  useEffect(() => {
    const subscription = watch((values) => {
      setSender(values);
    });

    return () => subscription.unsubscribe();
  }, [watch, setSender]);

  return (
    <div className=" flex w-full rounded-xl p-2 border-gray-200 border flex-col gap-3">
      <div className=" flex w-full justify-between">
        <h2 className="text-lg font-bold text-gray-900">
          Informations personnelles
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

      {/* Légende pour les CVs pré-configurés */}
      {selectedCVtypeBuild === 'Pré-Configuré' && <FieldLockLegend />}
      {show && (
        <section className=" flex flex-col gap-3">
          <div className=" flex gap-3 w-full">

            <Add_photo className=" w-24 h-24" />
            {/*Nom prenom section */}
            <div className=" flex flex-col justify-center gap-3 w-full">
              <InputGroup>
                <InputGroupAddon align="inline-start">
                  <InputGroupButton>Nom</InputGroupButton>
                </InputGroupAddon>
                {
                  selectedCVtypeBuild === 'Pré-Configuré' &&

                  <InputGroupAddon align="inline-end">
                    <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Nom", isVariable: false }} /></InputGroupButton>
                  </InputGroupAddon>

                }

                <InputGroupInput
                  {...register("nom", {
                    required: "Le nom est obligatoire",
                    minLength: {
                      value: 2,
                      message: "Le nom doit contenir au moins 2 caractères"
                    }
                  })}
                  className={`${errors.nom ? "border-red-500" : ""
                    } ${selectedCVtypeBuild === 'Pré-Configuré'
                      ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Nom", tabs))
                      : ""
                    }`}
                />
              </InputGroup>
              {errors.nom && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.nom.message}
                </span>
              )}

              <InputGroup>
                <InputGroupAddon align="inline-start">
                  <InputGroupButton>Prenom</InputGroupButton>
                </InputGroupAddon>

                <InputGroupInput
                  {...register("prenom", {
                    required: "Le prénom est obligatoire",
                    minLength: {
                      value: 2,
                      message: "Le prénom doit contenir au moins 2 caractères"
                    }
                  })}
                  className={`${errors.prenom ? "border-red-500" : ""
                    } ${selectedCVtypeBuild === 'Pré-Configuré'
                      ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Prenom", tabs))
                      : ""
                    }`}
                />
                {
                  selectedCVtypeBuild === 'Pré-Configuré' &&

                  <InputGroupAddon align="inline-end">
                    <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Prenom", isVariable: false }} /></InputGroupButton>
                  </InputGroupAddon>

                }
              </InputGroup>
              {errors.prenom && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.prenom.message}
                </span>
              )}
            </div>
          </div>
          {/* Profession */}
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <InputGroupButton>Profession</InputGroupButton>
            </InputGroupAddon>

            <InputGroupInput
              {...register("profession", {
                required: "La profession est obligatoire"
              })}
              className={`${errors.profession ? "border-red-500" : ""
                } ${selectedCVtypeBuild === 'Pré-Configuré'
                  ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Profession", tabs))
                  : ""
                }`}
            />
            {
              selectedCVtypeBuild === 'Pré-Configuré' &&
              <InputGroupAddon align="inline-end">
                <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Profession", isVariable: false }} /></InputGroupButton>
              </InputGroupAddon>
            }
          </InputGroup>
          {errors.profession && (
            <span className="text-xs text-red-500 mt-1">
              {errors.profession.message}
            </span>
          )}
          {/* Email */}
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <InputGroupButton>Email</InputGroupButton>
            </InputGroupAddon>

            <InputGroupInput
              {...register("email", {
                required: "L'email est obligatoire",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Format d'email invalide"
                }
              })}
              type="email"
              className={`${errors.email ? "border-red-500" : ""
                } ${selectedCVtypeBuild === 'Pré-Configuré'
                  ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Email", tabs))
                  : ""
                }`}
            />
            {
              selectedCVtypeBuild === 'Pré-Configuré' &&
              <InputGroupAddon align="inline-end">
                <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Email", isVariable: false }} /></InputGroupButton>
              </InputGroupAddon>
            }
          </InputGroup>
          {errors.email && (
            <span className="text-xs text-red-500 mt-1">
              {errors.email.message}
            </span>
          )}

          {/*Description*/}
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <InputGroupButton>Description</InputGroupButton>
            </InputGroupAddon>
            <Textarea
              {...register(`description`)}
              className={selectedCVtypeBuild === 'Pré-Configuré'
                ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Description", tabs))
                : ""}
            />
            {
              selectedCVtypeBuild === 'Pré-Configuré' &&
              <InputGroupAddon align="inline-end">
                <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Description", isVariable: false }} /></InputGroupButton>
              </InputGroupAddon>
            }
          </InputGroup>
          {/*  Tel et Adress */}
          <div className=" flex gap-3 w-full">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Telephone</InputGroupButton>
              </InputGroupAddon>

              <InputGroupInput
                {...register("telephone", {
                  required: "Le téléphone est obligatoire",
                  pattern: {
                    value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/,
                    message: "Format de téléphone invalide"
                  }
                })}
                type="tel"
                className={`${errors.telephone ? "border-red-500" : ""
                  } ${selectedCVtypeBuild === 'Pré-Configuré'
                    ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Telephone", tabs))
                    : ""
                  }`}
              />
              {
                selectedCVtypeBuild === 'Pré-Configuré' &&
                <InputGroupAddon align="inline-end">
                  <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Telephone", isVariable: false }} /></InputGroupButton>
                </InputGroupAddon>
              }
            </InputGroup>
            {errors.telephone && (
              <span className="text-xs text-red-500 mt-1">
                {errors.telephone.message}
              </span>
            )}

            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Adresse</InputGroupButton>
              </InputGroupAddon>

              <InputGroupInput
                {...register("adresse", {
                  required: "L'adresse est obligatoire"
                })}
                className={`${errors.adresse ? "border-red-500" : ""
                  } ${selectedCVtypeBuild === 'Pré-Configuré'
                    ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Adresse", tabs))
                    : ""
                  }`}
              />
              {
                selectedCVtypeBuild === 'Pré-Configuré' &&
                <InputGroupAddon align="inline-end">
                  <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Adresse", isVariable: false }} /></InputGroupButton>
                </InputGroupAddon>
              }
            </InputGroup>
            {errors.adresse && (
              <span className="text-xs text-red-500 mt-1">
                {errors.adresse.message}
              </span>
            )}
          </div>

          {/*  Age et Nationnalité */}
          <div className=" flex gap-3 w-full">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Age</InputGroupButton>
              </InputGroupAddon>

              <InputGroupInput
                {...register(`age`)}
                className={selectedCVtypeBuild === 'Pré-Configuré'
                  ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Age", tabs))
                  : ""}
              />
              {
                selectedCVtypeBuild === 'Pré-Configuré' &&
                <InputGroupAddon align="inline-end">
                  <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Age", isVariable: false }} /></InputGroupButton>
                </InputGroupAddon>
              }
            </InputGroup>

            <InputGroup>
              <InputGroupAddon align="inline-start">
                <InputGroupButton>Nationnalité</InputGroupButton>
              </InputGroupAddon>

              <InputGroupInput
                {...register(`nationalite`)}
                className={selectedCVtypeBuild === 'Pré-Configuré'
                  ? getFieldBorderClass(getFieldLockStatus("Personal_Info_Nationalite", tabs))
                  : ""}
              />
              {
                selectedCVtypeBuild === 'Pré-Configuré' &&
                <InputGroupAddon align="inline-end">
                  <InputGroupButton> <LockToggleButton field={{ id: "Personal_Info_Nationalite", isVariable: false }} /></InputGroupButton>
                </InputGroupAddon>
              }
            </InputGroup>
          </div>
        </section>
      )}
    </div>
  );
}
