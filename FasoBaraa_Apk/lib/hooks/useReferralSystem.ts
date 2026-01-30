import { useProfileStore } from "@/lib/zustand/StoreContext";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export const useReferralSystem = () => {
    const profileUserId = useProfileStore((state) => state.userId);
    const [referralLink, setReferralLink] = useState("");
    const [userId, setUserId] = useState("");

    useEffect(() => {
        // In a real app, use auth.currentUser.uid or a dedicated referral code from DB
        // Here we use profile ID or emulate it if missing
        if (profileUserId && profileUserId !== 'anon') {
            setUserId(profileUserId);
            // Construct link (adjust domain for prod)
            const origin = window.location.origin;
            setReferralLink(`${origin}/(auth)/register?ref=${profileUserId}`);
        }
    }, [profileUserId]);

    const copyToClipboard = async () => {
        if (!referralLink) return;
        try {
            await navigator.clipboard.writeText(referralLink);
            toast.success("Lien de parrainage copié !");
        } catch (err) {
            toast.error("Erreur lors de la copie du lien.");
        }
    };

    return {
        referralLink,
        userId,
        copyToClipboard
    };
};
