import { create } from "zustand"

// le Store pour les Offres ////////////////////////
export type jobType = {
    id?: number,
    title?: string,
    company?: string,
    location?: string,
    type?: string,
    salary?: string,
    logo?: string,
    description?:
    string,
    skills?: string[],
    published?: string,
    applicants?: number,
    deadline?: string,
    experience?: string,
    education?: string,
    verified?: boolean,
    urgent?: boolean,
    sponsored?: boolean,
    compatibility?: number,
    remote?: string,
    positions?: number,
    country?: string,
    visaSponsorship?: boolean,
    secteur?: string
    methode?: string,
    required?: { DocName: string, SizeMax?: string, Type?: string, FormatType?: string }[],

}


type Baara_Store = { Baara: jobType[], changeInfo: (info: jobType[]) => void }

export const useBaaraStore = create<Baara_Store>()(set => ({
    Baara: [],
    changeInfo: (info) => set({ Baara: info })
}
))
