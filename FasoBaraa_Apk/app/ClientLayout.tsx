"use client";

import Navbar from "@/components/Navbar";
import Tanstack_provide from "@/lib/Tanstack_query/Tanstack_provide";
import { StoreProvider } from "@/lib/zustand/StoreContext";
// import { useStoreSync } from "@/lib/zustand/UserDBStoreOptimized";
import { usePathname } from "next/navigation";
import { ToastContainer } from "react-toastify";

export default function ClientLayout({
    children,
    initialUserId,
}: {
    children: React.ReactNode;
    initialUserId?: string;
}) {
    const path = usePathname();

    // // ✅ 1. Restaurer les données depuis Firestore à la connexion (localStorage + Firestore)
    // const { isRestoring } = useRestoreOnLogin(initialUserId, {
    //     enabled: true, // Activer la restauration automatique
    //     strategy: 'newest-first', // Garder la version la plus récente
    // });

    // // ✅ 2. Charger les données des stores depuis Firestore (fetch API)
    // useLoadStoresOnLogin(initialUserId);

    // ✅ 3. Activer la synchronisation automatique Firestore
    // useStoreSync();

    return (
        <StoreProvider userId={initialUserId}>
            {!path.includes("Offres/") && <Navbar />}
            <ToastContainer />
            <Tanstack_provide>
                {/* Afficher un loader pendant la restauration (optionnel) */}
                {/* {isRestoring ? (
                    <div className="flex items-center justify-center min-h-screen">
                        <p className="text-gray-500">Chargement de vos données...</p>
                    </div>
                ) : ( */}
                {children}
                {/* )} */}
            </Tanstack_provide>
        </StoreProvider>
    );
}
