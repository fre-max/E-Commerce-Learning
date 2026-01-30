"use client";

import { useMemo } from "react";
import { useCVBuildStore } from "../StoreContext";
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "./CVPréConfigStore";

/**
 * Hook unifié pour accéder aux données du CV (Mode Complet ou Pré-configuré)
 * avec support du highlight pour l'aperçu.
 */
export function useCVData() {
    const { GeneralInfo } = useCV_PreConfig_General_Info();
    const CVBuild = useCVBuildStore();
    const CVPreConfig1 = useCVPreConfig_1();
    const CVPreConfig2 = useCVPreConfig_2();
    const CVPreConfig3 = useCVPreConfig_3();

    const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré";
    const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

    const { sectionsModifiability, dataSources } = useMemo(() => {
        if (BuildType === "Pré-Configuré") {
            let store;
            if (currentEmplacement === "1") store = CVPreConfig1;
            else if (currentEmplacement === "2") store = CVPreConfig2;
            else if (currentEmplacement === "3") store = CVPreConfig3;
            else store = CVPreConfig1;

            return {
                dataSources: {
                    Personal_Info: store.Personal_Info.data,
                    Etude: store.Etude.data,
                    Experience: store.Experience.data,
                    Formation: store.Formation.data,
                    Projets: store.Projets.data,
                    Skills: store.Skills.data,
                    Langues: store.Langues.data,
                    CentresInteret: store.CentresInteret.data,
                },
                sectionsModifiability: {
                    personal: store.Personal_Info.isVariable || false,
                    etude: store.Etude.isVariable || false,
                    experience: store.Experience.isVariable || false,
                    formation: store.Formation.isVariable || false,
                    projets: store.Projets.isVariable || false,
                    skills: store.Skills.isVariable || false,
                    languages: store.Langues.isVariable || false,
                    interests: store.CentresInteret.isVariable || false,
                } as Record<string, boolean>
            };
        } else {
            return {
                dataSources: {
                    Personal_Info: CVBuild.Personal_Info,
                    Etude: CVBuild.Etude,
                    Experience: CVBuild.Experience,
                    Formation: CVBuild.Formation,
                    Projets: CVBuild.Projets,
                    Skills: CVBuild.Skills,
                    Langues: CVBuild.Langues,
                    CentresInteret: CVBuild.CentresInteret,
                },
                sectionsModifiability: {} as Record<string, boolean>
            };
        }
    }, [BuildType, currentEmplacement, CVPreConfig1, CVPreConfig2, CVPreConfig3, CVBuild]);

    return {
        ...dataSources,
        sectionsModifiability,
        activeHighlight: GeneralInfo.ActiveSectionHighlight || "",
        isPreConfigMode: BuildType === "Pré-Configuré"
    };
}
