import { create } from "zustand";

export type StyleConfig = {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    fontFamily?: string;
};

export type StyleStoreType = {
    fieldStyles: Record<string, StyleConfig>;
    updateFieldStyle: (fieldId: string, style: Partial<StyleConfig>) => void;
    resetFieldStyle: (fieldId: string) => void;
};

export const useStyleStore = create<StyleStoreType>(set => ({
    fieldStyles: {},
    updateFieldStyle: (fieldId, style) =>
        set((state) => ({
            fieldStyles: {
                ...state.fieldStyles,
                [fieldId]: {
                    ...state.fieldStyles[fieldId],
                    ...style,
                },
            },
        })),
    resetFieldStyle: (fieldId) =>
        set((state) => {
            const newStyles = { ...state.fieldStyles };
            delete newStyles[fieldId];
            return { fieldStyles: newStyles };
        }),
}));
