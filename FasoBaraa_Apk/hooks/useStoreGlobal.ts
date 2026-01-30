import { useDocumentStore } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useApplicationDocumentStore } from "@/lib/zustand/ApplicationDocumentStore";
import { useCustomJobStore } from "@/lib/zustand/CustomJobStore";
import { useCVBuildStore } from "@/lib/zustand/CV/CVBuildStore";
import { useTokenStore } from "@/lib/zustand/Token/TokenStore";

export const useStoreGlobal = () => {
    const profile = useProfileStore();
    const token = useTokenStore();
    const cv = useCVBuildStore();
    const document = useDocumentStore();
    const customJob = useCustomJobStore();
    const applicationDocument = useApplicationDocumentStore();
    return { profile, token, cv, document, customJob, applicationDocument };
}
