import { StyleConfig } from "@/lib/zustand/CV/CVPréConfigStore";

export interface UIFieldConfig {
    id: string;
    Name: string;
    isVariable: boolean;
    value: string | File | null;
    style?: StyleConfig;
}

export interface UITabConfig {
    id: string;
    Fields: UIFieldConfig[];
}
