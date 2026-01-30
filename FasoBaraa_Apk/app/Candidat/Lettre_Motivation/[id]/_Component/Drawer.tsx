"use client";

import { Button } from "@/components/ui/button";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle
} from "@/components/ui/drawer";
import { letterTemplates } from "@/lib/constants";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { usePathname, useRouter } from 'next/navigation';
import { toast } from "react-toastify";
import TempleteCarrousel from "./TempleteCarrousel";

interface CVDrawerModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CVDrawerModal({
    open,
    onOpenChange,
}: CVDrawerModalProps) {
    const { selectedTemplate, setLastUsedTemplate } = useApplicationStore()

    const router = useRouter()
    const pathname = usePathname()

    const handleUseTemplate = () => {
        try {
            // Validate index
            if (selectedTemplate < 0 || selectedTemplate >= letterTemplates.length) {
                toast.error("Template invalide. Veuillez réessayer.", {
                    position: "top-center",
                    autoClose: 3000,
                });
                return;
            }

            const selectedName = letterTemplates[selectedTemplate].name;
            const currentName = pathname.split('/').pop();

            if (selectedName !== currentName) {
                // Save template preference
                setLastUsedTemplate(selectedName);

                toast.info(`Changement vers "${selectedName}"...`, {
                    position: "top-center",
                    autoClose: 2000,
                });
                router.push(`/Candidat/Lettre_Motivation/${selectedName}`);
                onOpenChange(false); // Close drawer after navigation
            } else {
                toast.info("Vous utilisez déjà ce template", {
                    position: "top-center",
                    autoClose: 2000,
                });
                onOpenChange(false);
            }
        } catch (error) {
            console.error("Erreur lors du changement de template:", error);
            toast.error("Une erreur s'est produite. Veuillez réessayer.", {
                position: "top-center",
                autoClose: 3000,
            });
        }
    };

    return (
        <Drawer open={open} onOpenChange={onOpenChange} direction="bottom">
            <DrawerContent className="h-screen overflow-y-auto">
                <DrawerHeader className="border-b">
                    <div className="flex items-center justify-between">
                        <div>
                            <DrawerTitle>Choisissez votre template de CV</DrawerTitle>
                            <p className="text-sm text-gray-500 mt-1">
                                {letterTemplates.length} templates professionnels disponibles
                            </p>
                        </div>
                        <div className="text-sm text-gray-600">
                            Template {selectedTemplate + 1} / {letterTemplates.length}
                        </div>
                        {/* Action Button */}
                        <div className="pt-4">
                            <Button
                                onClick={handleUseTemplate}
                                className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                Utiliser ce template
                            </Button>
                        </div>
                    </div>
                </DrawerHeader>

                <div className="w-full h-full overflow-y-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full p-6">
                        {/* Carousel Section - Left */}
                        <div className="flex items-center justify-center">
                            <TempleteCarrousel templates={letterTemplates} />
                        </div>

                        {/* Details Panel - Right */}
                        <div className="flex flex-col justify-center space-y-6 p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200">
                            {/* Template Name */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                    {letterTemplates[selectedTemplate]?.name}
                                </h2>
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium bg-${letterTemplates[selectedTemplate]?.color}-100 text-${letterTemplates[selectedTemplate]?.color}-700`}
                                    >
                                        {letterTemplates[selectedTemplate]?.color}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        {letterTemplates[selectedTemplate]?.id}
                                    </span>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                                    Description
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {letterTemplates[selectedTemplate]?.description}
                                </p>
                            </div>

                            {/* Preview */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                                    Aperçu
                                </h3>
                                <p className="text-gray-600 leading-relaxed italic">
                                    {letterTemplates[selectedTemplate]?.preview}
                                </p>
                            </div>

                            {/* Features */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                                    Caractéristiques
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {letterTemplates[selectedTemplate]?.fields.slice(0, 3).map((field) => (
                                        <span
                                            key={field.id}
                                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                        >
                                            {field.label}
                                        </span>
                                    ))}
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}
