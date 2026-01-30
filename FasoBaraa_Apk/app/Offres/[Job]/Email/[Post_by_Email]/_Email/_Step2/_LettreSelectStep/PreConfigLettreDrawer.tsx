"use client";

import { useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/LettrePreConfigStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle
} from "@/components/ui/drawer";
import { motion } from "framer-motion";
import { CheckCircle, FileText, Plus, Sparkles } from "lucide-react";
import Link from "next/link";

interface PreConfiguredLettreDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSelect: (slotId: string) => void;
}

export function PreConfiguredLettreDrawer({
    open,
    onOpenChange,
    onSelect,
}: PreConfiguredLettreDrawerProps) {
    // Stores de lettres pré-configurées
    const { Lettre: L1 } = useLettrePreConfig_1();
    const { Lettre: L2 } = useLettrePreConfig_2();
    const { Lettre: L3 } = useLettrePreConfig_3();

    const P1 = L1.Lettre_Personal_Info;
    const P2 = L2.Lettre_Personal_Info;
    const P3 = L3.Lettre_Personal_Info;

    // Construire les slots de Lettres
    const lettreSlots = [
        {
            id: "1",
            isConfigured: !!L1.templateId,
            templateName: L1.templateName || "Lettre Non Configurée",
            profession: P1?.data?.profession?.value || "Non renseigné",
            templateId: L1.templateId
        },
        {
            id: "2",
            isConfigured: !!L2.templateId,
            templateName: L2.templateName || "Lettre Non Configurée",
            profession: P2?.data?.profession?.value || "Non renseigné",
            templateId: L2.templateId
        },
        {
            id: "3",
            isConfigured: !!L3.templateId,
            templateName: L3.templateName || "Lettre Non Configurée",
            profession: P3?.data?.profession?.value || "Non renseigné",
            templateId: L3.templateId
        }
    ];

    const handleSlotClick = (slot: typeof lettreSlots[0]) => {
        if (slot.isConfigured) {
            onSelect(slot.id);
            onOpenChange(false);
        }
    };

    return (
        <Drawer open={open} onOpenChange={onOpenChange}>
            <DrawerContent className="h-[85vh] max-h-[85vh] flex flex-col">
                <DrawerHeader className="border-b shrink-0 bg-linear-to-r from-purple-50 to-indigo-50">
                    <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
                        <div className="flex flex-col gap-2">
                            <DrawerTitle className="text-2xl font-bold flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-purple-600" />
                                Choisissez votre Lettre Pré-Configurée
                            </DrawerTitle>
                            <p className="text-sm text-gray-600">
                                Sélectionnez une de vos lettres de motivation pré-configurées pour cette candidature
                            </p>
                        </div>
                        <Link href="/Candidat/Lettre_Motivation">
                            <Button variant="outline" className="gap-2">
                                <Plus className="w-4 h-4" />
                                Créer une nouvelle Lettre
                            </Button>
                        </Link>
                    </div>
                </DrawerHeader>

                <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {lettreSlots.map((slot, index) => (
                            <motion.div
                                key={slot.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card
                                    onClick={() => handleSlotClick(slot)}
                                    className={`
                                        transition-all duration-300 h-full
                                        ${slot.isConfigured
                                            ? "cursor-pointer hover:border-purple-500 hover:shadow-xl hover:scale-105 border-2"
                                            : "opacity-60 border-dashed"
                                        }
                                    `}
                                >
                                    {slot.isConfigured ? (
                                        <>
                                            <CardHeader className="pb-3">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                                                            <FileText className="w-6 h-6 text-white" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-bold text-lg">{slot.templateName}</h3>
                                                            <Badge variant="secondary" className="mt-1">
                                                                Emplacement {slot.id}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                                </div>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <span className="font-medium text-gray-600">Profession:</span>
                                                        <span className="text-gray-900">{slot.profession}</span>
                                                    </div>
                                                    <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-100">
                                                        <p className="text-xs text-purple-700 flex items-center gap-1">
                                                            <Sparkles className="w-3 h-3" />
                                                            Prête à être utilisée pour cette candidature
                                                        </p>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </>
                                    ) : (
                                        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                                <Plus className="w-8 h-8 text-gray-400" />
                                            </div>
                                            <p className="text-gray-500 mb-4 font-medium">Emplacement {slot.id} vide</p>
                                            <Link href="/Candidat/Lettre_Motivation">
                                                <Button variant="outline" size="sm" className="gap-2">
                                                    <Plus className="w-4 h-4" />
                                                    Créer une Lettre
                                                </Button>
                                            </Link>
                                        </CardContent>
                                    )}
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {!lettreSlots.some(slot => slot.isConfigured) && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-8 max-w-2xl mx-auto p-6 bg-amber-50 border-2 border-amber-200 rounded-xl"
                        >
                            <div className="flex gap-4">
                                <div className="shrink-0">
                                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                                        <Sparkles className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-amber-900 mb-2">
                                        Aucune Lettre pré-configurée trouvée
                                    </h4>
                                    <p className="text-sm text-amber-800 mb-3">
                                        Créez vos lettres de motivation pré-configurées pour gagner du temps.
                                        Vous pouvez adapter chaque lettre au type de poste visé.
                                    </p>
                                    <Link href="/Candidat/Lettre_Motivation">
                                        <Button className="bg-amber-600 hover:bg-amber-700 gap-2">
                                            <Plus className="w-4 h-4" />
                                            Créer ma première Lettre pré-configurée
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </DrawerContent>
        </Drawer>
    );
}
