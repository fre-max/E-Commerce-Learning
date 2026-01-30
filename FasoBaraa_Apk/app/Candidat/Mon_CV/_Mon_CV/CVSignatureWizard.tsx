"use client";

import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Fingerprint, PenTool, UserCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { CVSignaturePad } from "./HandleSignature";

interface CVSignatureWizardProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Assistant de sélection de signature.
 * Permet de choisir entre signer manuellement ou utiliser la signature du profil.
 */
export function CVSignatureWizard({ isOpen, onClose }: CVSignatureWizardProps) {
    const [mode, setMode] = useState<"choice" | "pad">("choice");
    const { UserPersonal_Info } = useProfileStore();
    const { setSignature } = useBuildDos();

    const profileSignature = UserPersonal_Info?.signature?.value;

    const handleUseProfileSignature = () => {
        if (profileSignature) {
            setSignature(profileSignature, new Date(), "#000000");
            toast.success("Signature du profil appliquée ! ✨");
            onClose();
        }
    };

    const handleSignatureDone = () => {
        onClose();
        setTimeout(() => setMode("choice"), 300);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[90vw] md:max-w-7xl h-auto max-h-[95vh] overflow-y-auto bg-white/95 backdrop-blur-xl border-white/20 shadow-2xl rounded-3xl p-0">
                <DialogHeader className="p-6 border-b bg-gray-50/50">
                    <DialogTitle className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent flex items-center gap-2">
                        <Fingerprint className="text-indigo-600" />
                        Signature du document
                    </DialogTitle>
                </DialogHeader>

                <div className="p-8">
                    <AnimatePresence mode="wait">
                        {mode === "choice" ? (
                            <motion.div
                                key="choice"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="grid md:grid-cols-2 gap-6"
                            >
                                {/* Option 1 : Profil */}
                                <button
                                    onClick={handleUseProfileSignature}
                                    disabled={!profileSignature}
                                    className={`flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all duration-300 group ${profileSignature
                                        ? "border-gray-100 hover:border-indigo-500 hover:bg-indigo-50/30 hover:shadow-xl"
                                        : "opacity-50 cursor-not-allowed border-gray-50 bg-gray-50"
                                        }`}
                                >
                                    <div className={`p-4 rounded-2xl mb-4 transition-colors ${profileSignature ? "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white" : "bg-gray-200 text-gray-400"}`}>
                                        <UserCircle className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">Utiliser mon profil</h3>
                                    <p className="text-sm text-center text-gray-500">
                                        {profileSignature
                                            ? "Utilisez la signature enregistrée dans vos paramètres."
                                            : "Aucune signature trouvée dans votre profil."}
                                    </p>
                                    {profileSignature && (
                                        <div className="mt-4 p-2 bg-white rounded-lg border border-gray-100 shadow-sm opacity-60 group-hover:opacity-100 transition-opacity">
                                            <img src={profileSignature} alt="Profil signature" className="h-12 w-auto grayscale-100 group-hover:grayscale-0 transition-all" />
                                        </div>
                                    )}
                                </button>

                                {/* Option 2 : Nouveau Pad */}
                                <button
                                    onClick={() => setMode("pad")}
                                    className="flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-gray-100 hover:border-cyan-500 hover:bg-cyan-50/30 hover:shadow-xl transition-all duration-300 group"
                                >
                                    <div className="p-4 bg-cyan-100 text-cyan-600 rounded-2xl mb-4 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                                        <PenTool className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">Signer maintenant</h3>
                                    <p className="text-sm text-center text-gray-500">
                                        Dessinez une nouvelle signature manuellement sur l'écran.
                                    </p>
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="pad"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="h-full"
                            >
                                <CVSignaturePad
                                    onContinue={handleSignatureDone}
                                    onBack={() => setMode("choice")}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    );
}
