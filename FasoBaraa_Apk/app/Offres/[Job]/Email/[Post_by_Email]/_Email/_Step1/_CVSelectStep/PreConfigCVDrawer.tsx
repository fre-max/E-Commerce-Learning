"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle
} from "@/components/ui/drawer";
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { motion } from "framer-motion";
import { CheckCircle, FileText, Plus, Sparkles } from "lucide-react";
import Link from "next/link";

interface PreConfiguredCVDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSelect: (slotId: string) => void;
}

export function PreConfiguredCVDrawer({
    open,
    onOpenChange,
    onSelect,
}: PreConfiguredCVDrawerProps) {
    const { GeneralInfo } = useCV_PreConfig_General_Info();

    // Récupérer les 3 stores de CV pré-configurés
    const { CVInfo: CV1Info, Personal_Info: P1 } = useCVPreConfig_1();
    const { CVInfo: CV2Info, Personal_Info: P2 } = useCVPreConfig_2();
    const { CVInfo: CV3Info, Personal_Info: P3 } = useCVPreConfig_3();

    console.log(CV1Info.isUse);
    console.log(CV2Info.isUse);
    console.log(CV3Info.isUse);
    // Construire les slots de CV
    const cvSlots = [
        {
            id: "1",
            isConfigured: CV1Info.isUse,
            templateName: CV1Info.templeteName || "CV Non Configuré",
            profession: P1?.data?.profession?.value || "Non renseigné",
            templateId: CV1Info.templeteId
        },
        {
            id: "2",
            isConfigured: CV2Info.isUse,
            templateName: CV2Info.templeteName || "CV Non Configuré",
            profession: P2?.data?.profession?.value || "Non renseigné",
            templateId: CV2Info.templeteId
        },
        {
            id: "3",
            isConfigured: CV3Info.isUse,
            templateName: CV3Info.templeteName || "CV Non Configuré",
            profession: P3?.data?.profession?.value || "Non renseigné",
            templateId: CV3Info.templeteId
        }
    ];

    const handleSlotClick = (slot: typeof cvSlots[0]) => {
        if (slot.isConfigured) {
            onSelect(slot.id);
            onOpenChange(false);
        }
    };

    return (
        <Drawer open={open} onOpenChange={onOpenChange}>
            <DrawerContent className="h-[85vh] max-h-[85vh] flex flex-col">
                <DrawerHeader className="border-b shrink-0 bg-linear-to-r from-blue-50 to-cyan-50">
                    <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
                        <div className="flex flex-col gap-2">
                            <DrawerTitle className="text-2xl font-bold flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-blue-600" />
                                Choisissez votre CV Pré-Configuré
                            </DrawerTitle>
                            <p className="text-sm text-gray-600">
                                Sélectionnez un de vos CV pré-configurés pour cette candidature
                            </p>
                        </div>
                        <Link href="/Candidat/Mon_CV">
                            <Button variant="outline" className="gap-2">
                                <Plus className="w-4 h-4" />
                                Créer un nouveau CV
                            </Button>
                        </Link>
                    </div>
                </DrawerHeader>

                <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {cvSlots.map((slot, index) => (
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
                                            ? "cursor-pointer hover:border-blue-500 hover:shadow-xl hover:scale-105 border-2"
                                            : "opacity-60 border-dashed"
                                        }
                                    `}
                                >
                                    {slot.isConfigured ? (
                                        <>
                                            <CardHeader className="pb-3">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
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
                                                    <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                                                        <p className="text-xs text-blue-700 flex items-center gap-1">
                                                            <Sparkles className="w-3 h-3" />
                                                            Prêt à être utilisé pour cette candidature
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
                                            <Link href="/Candidat/Mon_CV">
                                                <Button variant="outline" size="sm" className="gap-2">
                                                    <Plus className="w-4 h-4" />
                                                    Créer un CV
                                                </Button>
                                            </Link>
                                        </CardContent>
                                    )}
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Message informatif si aucun CV configuré */}
                    {!cvSlots.some(slot => slot.isConfigured) && (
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
                                        Aucun CV pré-configuré trouvé
                                    </h4>
                                    <p className="text-sm text-amber-800 mb-3">
                                        Créez vos CV pré-configurés pour gagner du temps lors de vos candidatures.
                                        Vous pouvez créer jusqu'à 3 CV différents adaptés à différents types d'offres.
                                    </p>
                                    <Link href="/Candidat/Mon_CV">
                                        <Button className="bg-amber-600 hover:bg-amber-700 gap-2">
                                            <Plus className="w-4 h-4" />
                                            Créer mon premier CV pré-configuré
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
