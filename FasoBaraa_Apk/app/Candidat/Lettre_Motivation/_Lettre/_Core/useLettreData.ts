"use client";

import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useMemo } from "react";
import { useLettre_PreConfig_General_Info, useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "./LettrePreConfigStore";
import { useLettreStore } from "./useLettreStore";

export function useLettreData() {
    const { GeneralLettreInfo } = useLettre_PreConfig_General_Info();
    const l1 = useLettrePreConfig_1();
    const l2 = useLettrePreConfig_2();
    const l3 = useLettrePreConfig_3();

    // Stores locaux
    const { UserPersonal_Info: ProfilePerso } = useProfileStore();
    const { Recipient_Info: LocalRecipient, Letter_Content: LocalContent } = useLettreStore();

    // Détermination du mode
    const isPreConfigMode = GeneralLettreInfo.PreConfigUse && GeneralLettreInfo.CurrentUseEmplacement !== "null";
    const currentEmplacement = GeneralLettreInfo.CurrentUseEmplacement;

    const { sectionsModifiability, dataSources } = useMemo(() => {
        if (isPreConfigMode) {
            // Sélection du store actif
            const activeStore = currentEmplacement === "1" ? l1 : currentEmplacement === "2" ? l2 : l3;

            // Helper pour aplatir les données PreConfig ({ data: { key: { value: "..." } } } -> { key: "..." })
            const flattenPreConfig = (sectionData: any) => {
                const flatData: any = {};
                if (sectionData?.data) {
                    Object.entries(sectionData.data).forEach(([key, field]: [string, any]) => {
                        flatData[key] = field?.value || "";
                    });
                }
                return flatData;
            };

            return {
                dataSources: {
                    Lettre_Personal_Info: flattenPreConfig(activeStore.Lettre.Lettre_Personal_Info),
                    Recipient_Info: flattenPreConfig(activeStore.Lettre.Recipient_Info),
                    Letter_Content: flattenPreConfig(activeStore.Lettre.Letter_Content)
                },
                sectionsModifiability: {
                    personal: activeStore.Lettre.Lettre_Personal_Info.isVariable || false,
                    recipient: activeStore.Lettre.Recipient_Info.isVariable || false,
                    content: activeStore.Lettre.Letter_Content.isVariable || false
                } as Record<string, boolean>
            };
        } else {
            // Mode Local : On combine ProfileStore et LettreStore
            return {
                dataSources: {
                    Lettre_Personal_Info: ProfilePerso,
                    Recipient_Info: LocalRecipient,
                    Letter_Content: LocalContent
                },
                sectionsModifiability: {} as Record<string, boolean>
            };
        }
    }, [isPreConfigMode, currentEmplacement, l1, l2, l3, ProfilePerso, LocalRecipient, LocalContent]);

    return {
        ...dataSources,
        sectionsModifiability,
        isPreConfigMode,
        ActiveSectionHighlight: GeneralLettreInfo.ActiveSectionHighlight || ""
    };
}
