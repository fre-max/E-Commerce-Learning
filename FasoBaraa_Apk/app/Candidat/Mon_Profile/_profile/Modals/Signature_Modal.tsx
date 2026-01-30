"use client";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Eraser, Palette, PenTool, Save, Sparkles, Wand2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import { useMutationProfile } from "../_Core/useMutationProfile";

const SIGNATURE_COLORS = [
    { name: "Noir", value: "#000000" },
    { name: "Bleu", value: "#1e40af" },
    { name: "Bleu Marine", value: "#1e3a8a" },
    { name: "Vert Foncé", value: "#166534" },
    { name: "Marron", value: "#78350f" },
    { name: "Gris Foncé", value: "#374151" },
];

// Animation des conteneurs
const containerVariants = {
    hidden: { opacity: 0, y: 10 },
    show: {
        opacity: 1,
        y: 0,
        transition: { staggerChildren: 0.1 }
    }
};

// Animation des éléments
const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

interface SignatureProps {
    onClose?: () => void;
}

export default function Signature_Modal({ onClose }: SignatureProps) {
    const { UserPersonal_Info, UserchangePersoInfo } = useProfileStore();
    const mutation = useMutationProfile();
    const signatureRef = useRef<SignatureCanvas>(null);
    const [signatureColor, setSignatureColor] = useState("#000000");
    const [isEmpty, setIsEmpty] = useState(true);

    // Initialisation du canvas avec la signature existante
    useEffect(() => {
        if (signatureRef.current && UserPersonal_Info.signature?.value) {
            signatureRef.current.fromDataURL(UserPersonal_Info.signature.value);
            setIsEmpty(false);
        }
    }, []);

    const handleClear = () => {
        signatureRef.current?.clear();
        setIsEmpty(true);
    };

    const handleEnd = () => {
        if (signatureRef.current && !signatureRef.current.isEmpty()) {
            setIsEmpty(false);
        }
    };

    const handleSave = () => {
        const signatureData = (signatureRef.current && !signatureRef.current.isEmpty())
            ? signatureRef.current.toDataURL()
            : "";

        UserchangePersoInfo({
            ...UserPersonal_Info,
            signature: {
                ...UserPersonal_Info.signature,
                value: signatureData,
            },
        });

        mutation.mutate(undefined, {
            onSuccess: () => {
                if (onClose) onClose();
            }
        });
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="w-full flex flex-col gap-6 py-2"
        >
            {/* En-tête de section */}
            <div className="flex flex-col gap-1 px-1">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-violet-100 rounded-lg shrink-0">
                        <PenTool className="w-5 h-5 text-violet-600" />
                    </div>
                    <h2 className="text-2xl font-bold bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                        Signature Numérique
                    </h2>
                </div>
                <p className="text-gray-500 font-medium text-sm mt-2">
                    Apposez votre signature pour authentifier vos documents et candidatures.
                </p>
            </div>

            <Separator />

            <div className="flex flex-col gap-8">
                {/* Palette de couleurs */}
                <motion.div variants={itemVariants} className="flex flex-col gap-4">
                    <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 ml-1">
                        <Palette className="w-4 h-4 text-violet-400" />
                        Teinte de la plume
                    </Label>
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 w-fit">
                        {SIGNATURE_COLORS.map((color) => (
                            <button
                                key={color.value}
                                onClick={() => setSignatureColor(color.value)}
                                className={cn(
                                    "w-8 h-8 rounded-full border-2 transition-all duration-300 hover:scale-125 hover:shadow-lg",
                                    signatureColor === color.value
                                        ? "ring-2 ring-violet-400 ring-offset-2 scale-110 shadow-sm"
                                        : "border-white"
                                )}
                                style={{ backgroundColor: color.value }}
                                title={color.name}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Zone de dessin */}
                <motion.div variants={itemVariants} className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <Wand2 className="w-4 h-4 text-violet-400" /> Zone de tracé
                        </Label>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleClear}
                            className="bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 h-8 rounded-full text-[10px] font-bold uppercase tracking-widest px-4 transition-all"
                        >
                            <Eraser className="w-3.5 h-3.5 mr-1.5" />
                            Effacer tout
                        </Button>
                    </div>

                    <div className="relative border-2 border-dashed border-slate-200 rounded-3xl overflow-hidden bg-white hover:border-violet-300 transition-all duration-500 h-64 shadow-inner group">
                        <AnimatePresence>
                            {(isEmpty && (!UserPersonal_Info.signature?.value || isEmpty)) && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center text-slate-300 pointer-events-none gap-3"
                                >
                                    <Sparkles className="w-12 h-12 opacity-10" />
                                    <p className="text-sm font-medium italic">Signez manuellement ici</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <SignatureCanvas
                            ref={signatureRef}
                            canvasProps={{
                                className: 'w-full h-full cursor-crosshair active:cursor-grabbing',
                            }}
                            onEnd={handleEnd}
                            penColor={signatureColor}
                            minWidth={1.5}
                            maxWidth={3.5}
                        />
                    </div>
                    <p className="text-[10px] text-slate-400 text-center italic">
                        Votre signature sera enregistrée tel quel sur votre profil
                    </p>
                </motion.div>
            </div>

            <Separator />

            <div className="pt-4 pb-2">
                <Button
                    className="w-full h-12 text-lg font-bold bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-100 rounded-xl flex items-center justify-center gap-2 group"
                    onClick={handleSave}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? (
                        <span className="flex items-center gap-2">
                            <Save className="w-5 h-5 animate-pulse" />
                            Synchronisation...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                            <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            Valider ma signature
                        </span>
                    )}
                </Button>

                <button
                    type="button"
                    onClick={onClose}
                    className="w-full mt-4 text-gray-400 hover:text-gray-600 text-sm font-bold transition-all uppercase tracking-widest"
                >
                    Plus tard
                </button>
            </div>
        </motion.div>
    );
}
