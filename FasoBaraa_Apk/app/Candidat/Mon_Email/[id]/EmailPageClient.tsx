"use client";
import Frame from "@/components/Frame";
import { Button } from "@/components/ui/button";
import { emailTemplates } from "@/lib/constants";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Eye } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import EmailContentForm from "./Form/EmailContentForm";
import EmailRecipientForm from "./Form/EmailRecipientForm";
import EmailSenderForm from "./Form/EmailSenderForm";
import Header from "./_Component/Header";

const DrawerItem = dynamic(() => import("./_Component/Drawer").then((mod) => mod.CVDrawerModal), { ssr: false });

export default function EmailPageClient({ children }: { children: React.ReactNode }) {
    const [zoom, Setzoom] = useState(0.8);
    const [showPreview, setShowPreview] = useState(true); // For mobile toggle
    const cvRef = useRef<HTMLDivElement>(null);

    // Get application store for template management
    const { lastUsedTemplate, setSelectedTemplate } = useApplicationStore();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // Restore last used template on mount
    useEffect(() => {
        if (lastUsedTemplate) {
            const templateIndex = emailTemplates.findIndex(t => t.name === lastUsedTemplate);
            if (templateIndex !== -1) {
                setSelectedTemplate(templateIndex);
                toast.info(`Template "${lastUsedTemplate}" restauré`, {
                    position: "bottom-right",
                    autoClose: 2000,
                });
            }
        }
    }, [lastUsedTemplate, setSelectedTemplate]);

    return (
        <section className="w-full justify-center p-2 flex flex-col h-fit">
            {/* Header */}
            <Header cvRef={cvRef} setDrawer={setIsDrawerOpen} isSaving={false} />

            {/* Section Principal */}
            <section className="w-full max-w-7xl mx-auto p-4 md:p-6 justify-center flex min-h-screen bg-white">
                <div className="flex flex-col lg:flex-row justify-center gap-3 w-full">

                    {/* Section Form */}
                    <ScrollArea className="flex-col gap-2.5 py-2 px-4 lg:sticky lg:top-3 border h-fit border-gray-200 bg-white rounded-2xl shadow-lg p-6 space-y-3 whitespace-nowrap w-full lg:w-auto overflow-x-clip lg:max-w-md">
                        <EmailSenderForm />
                        <EmailRecipientForm />
                        <EmailContentForm />
                    </ScrollArea>

                    {/* Section Rendue */}
                    <div className={`lg:sticky lg:top-20 flex flex-col w-full ${!showPreview && 'hidden lg:flex'}`}>
                        {/* Toggle button for mobile */}
                        <button
                            onClick={() => setShowPreview(!showPreview)}
                            className="lg:hidden mb-3 px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center justify-center gap-2"
                        >
                            <Eye className="w-4 h-4" />
                            {showPreview ? 'Masquer l\'aperçu' : 'Afficher l\'aperçu'}
                        </button>

                        <Frame zoom={zoom}>
                            <div ref={cvRef}>
                                {children}
                            </div>
                        </Frame>
                        <div className="w-full gap-3 flex justify-center items-center mt-3">
                            <Button
                                variant={"outline"}
                                onClick={() => Setzoom((e) => Math.max(0.5, e - 0.1))}
                            >
                                -
                            </Button>
                            <span className="text-sm text-gray-600">{Math.round(zoom * 100)}%</span>
                            <Button
                                variant={"outline"}
                                onClick={() => Setzoom((e) => Math.min(2.0, e + 0.1))}
                            >
                                +
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <DrawerItem
                open={isDrawerOpen}
                onOpenChange={setIsDrawerOpen}
            />
        </section>
    );
}
