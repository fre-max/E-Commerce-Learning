import { UITabConfig } from "@/app/Candidat/Mon_Email/[id]/Form/PreConfigTypes";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface EmailLockState {
    tabs: UITabConfig[];
    setTabs: (tabs: UITabConfig[]) => void;
    toggleFieldVariable: (tabId: string, fieldId: string) => void;
}

export const useEmailLockStore = create<EmailLockState>()(
    persist(
        (set) => ({
            tabs: [],
            setTabs: (tabs) => set({ tabs }),
            toggleFieldVariable: (tabId, fieldId) => set((state) => {
                const newTabs = state.tabs.map(tab => {
                    if (tab.id === tabId) {
                        return {
                            ...tab,
                            Fields: tab.Fields.map(field => {
                                if (field.id === fieldId) {
                                    return { ...field, isVariable: !field.isVariable };
                                }
                                return field;
                            })
                        };
                    }
                    return tab;
                });
                return { tabs: newTabs };
            }),
        }),
        {
            name: "email-lock-storage",
        }
    )
);
