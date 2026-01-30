"use client";

import { Button } from "@/components/ui/button";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle
} from "@/components/ui/drawer";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { toast } from "react-toastify";
import { useCVHomeStore } from "../../_Mon_CV/_Core/useCVHomeStore";
import TempleteCarrousel from "./TempleteCarrousel";
import { cvTemplates } from "../../_Mon_CV/_Core/Constant";

interface CVDrawerModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CVDrawerModal({
    open,
    onOpenChange,
}: CVDrawerModalProps) {
    const { carouselselectedTemplate } = useApplicationStore()
    const { handlePreviewTemplate } = useCVHomeStore()

    const TempleteCarouselSelectIs = cvTemplates[carouselselectedTemplate]

    const handleUseTemplate = () => {
        try {
            if (!TempleteCarouselSelectIs) {
                toast.error("Template invalide.");
                return;
            }

            // Déclencher l'aperçu via le store (comme dans TempleteSection)
            handlePreviewTemplate(TempleteCarouselSelectIs);

            // Fermer le drawer pour laisser place au modal d'aperçu
            onOpenChange(false);

        } catch (error) {
            console.error("Erreur lors du changement de template:", error);
            toast.error("Une erreur s'est produite.");
        }
    }





    // // const router = useRouter()
    // const pathname = usePathname()
    // const id = pathname.split('?').pop();

    // const templeteName = cvTemplates[carouselselectedTemplate].name;
    // const handleUseTemplate = () => {
    //     try {
    //         // Validate index
    //         if (carouselselectedTemplate < 0 || carouselselectedTemplate >= cvTemplates.length) {
    //             toast.error("Template invalide. Veuillez réessayer.", {
    //                 position: "top-center",
    //                 autoClose: 3000,
    //             });
    //             return;
    //         }

    //         const selectedName = templeteName;
    //         const currentName = pathname.split('/').pop();

    //         if (selectedName !== currentName) {
    //             // Save template preference
    //             // setLastUsedTemplate(selectedName);

    //             toast.info(`Changement vers "${selectedName}"...`, {
    //                 position: "top-center",
    //                 autoClose: 2000,
    //             });
    //             router.push(`/Candidat/Mon_CV/${id}?${selectedName}`);
    //             onOpenChange(false); // Close drawer after navigation
    //         } else {
    //             toast.info("Vous utilisez déjà ce template", {
    //                 position: "top-center",
    //                 autoClose: 2000,
    //             });
    //             onOpenChange(false);
    //         }
    //     } catch (error) {
    //         console.error("Erreur lors du changement de template:", error);
    //         toast.error("Une erreur s'est produite. Veuillez réessayer.", {
    //             position: "top-center",
    //             autoClose: 3000,
    //         });
    //     }
    // };

    return (
        <Drawer open={open} onOpenChange={onOpenChange} direction="bottom">
            <DrawerContent className="h-screen overflow-y-auto">
                <DrawerHeader className="border-b">
                    <div className="flex items-center justify-between">
                        <div>
                            <DrawerTitle>Choisissez votre template de CV</DrawerTitle>
                            <p className="text-sm text-gray-500 mt-1">
                                {cvTemplates.length} templates professionnels disponibles
                            </p>
                        </div>
                        <div className="text-sm text-gray-600">
                            Template {carouselselectedTemplate + 1} / {cvTemplates.length}
                        </div>
                        {/* Action Button */}
                        <div className="pt-4">
                            <Button
                                onClick={handleUseTemplate}
                                className="w-full py-6 text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                Utiliser ce template
                            </Button>
                        </div>
                    </div>
                </DrawerHeader>

                <div className="w-full h-full overflow-y-auto">
                    <div className="flex items-center justify-center">
                        <TempleteCarrousel templates={cvTemplates} />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full p-6">
                        {/* Carousel Section - Left */}
                        {/* <div className="flex items-center justify-center">
                            <TempleteCarrousel templates={cvTemplates} />
                        </div> */}

                        {/* Details Panel - Right */}
                        {/* <div className="flex flex-col justify-center space-y-6 p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                    {cvTemplates[carouselselectedTemplate]?.name}
                                </h2>
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium bg-${cvTemplates[carouselselectedTemplate]?.color}-100 text-${cvTemplates[carouselselectedTemplate]?.color}-700`}
                                    >
                                        {cvTemplates[carouselselectedTemplate]?.color}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        {cvTemplates[carouselselectedTemplate]?.id}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                                    Description
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {cvTemplates[carouselselectedTemplate]?.description}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                                    Aperçu
                                </h3>
                                <p className="text-gray-600 leading-relaxed italic">
                                    {cvTemplates[carouselselectedTemplate]?.preview}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                                    Caractéristiques
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {cvTemplates[carouselselectedTemplate]?.fields.slice(0, 3).map((field) => (
                                        <span
                                            key={field.id}
                                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                        >
                                            {field.label}
                                        </span>
                                    ))}
                                </div>
                            </div>


                        </div> */}
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}
