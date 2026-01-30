import { useDocumentStore } from '@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore'
import { useProfileStore } from '@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore'
import { useCVBuildStore } from '@/lib/zustand/CV/CVBuildStore'
import { useTokenStore } from '@/lib/zustand/Token/TokenStore'

// interface GlobalStore {
//     useDocumentStore: typeof useDocumentStore
//     useTokenStore: typeof useTokenStore
//     useProfileStore: typeof useProfileStore
//     useCVBuildStore: typeof useCVBuildStore
// }


export const useGlobalStore = () => ({
    useDocumentStore: useDocumentStore.getState(),
    useTokenStore: useTokenStore.getState(),
    useProfileStore: useProfileStore.getState(),
    useCVBuildStore: useCVBuildStore.getState(),
})
