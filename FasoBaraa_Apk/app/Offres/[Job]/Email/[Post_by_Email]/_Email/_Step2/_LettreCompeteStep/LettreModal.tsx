"use client";

import { useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3, useLettre_PreConfig_General_Info } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/LettrePreConfigStore";
import { CVSignatureWizard } from "@/app/Candidat/Mon_CV/_Mon_CV/CVSignatureWizard";
import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import Frame from "@/components/Frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ComponentToHtml } from "@/lib/utils/utils";
import { Lettre_Store } from "@/Template Store/Templete_Import";
import { Check, CheckCircle, FileText, Loader2, Mail, MessageSquare, User, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import Draggable from "react-draggable";
import { toast } from "react-toastify";

// Imports dynamiques des formulaires de lettre
const Personal_Info_Form = dynamic(() => import("@/app/Candidat/Lettre_Motivation/[id]/Form/Personal_Info"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-500" /></div> });
const Recipient_Info_Form = dynamic(() => import("@/app/Candidat/Lettre_Motivation/[id]/Form/Recipient_Info"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-500" /></div> });
const Letter_Content_Form = dynamic(() => import("@/app/Candidat/Lettre_Motivation/[id]/Form/Letter_Content"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-500" /></div> });

interface LettrePreviewModalProps {
    selectedSlotId: string;
    onOpenChange: () => void;
}

function getStoreBySlotId(slotId: string) {
    if (slotId === "1") return useLettrePreConfig_1();
    if (slotId === "2") return useLettrePreConfig_2();
    if (slotId === "3") return useLettrePreConfig_3();
    throw new Error("Invalid slot ID");
}

function getTemplateComponent(templateName: string) {
    const template = Lettre_Store.find((t) => t.nom === templateName);
    if (!template) {
        throw new Error(`Template ${templateName} pas trouvé`);
    }
    return dynamic(template.adress, { ssr: false });
}

export function LettrePreviewModal({
    selectedSlotId,
    onOpenChange,
}: LettrePreviewModalProps) {
    const [StepState, setStepState] = useState<"FormCompletion" | "Signature" | "Position">("FormCompletion");

    const handleToSignature = () => setStepState("Signature");
    const handleToPosition = () => setStepState("Position");
    const handleFinish = () => {
        onOpenChange();
        setTimeout(() => setStepState("FormCompletion"), 500);
    };

    return (
        <div className="w-full h-full flex justify-center absolute z-40 top-0 left-0 bg-black/60 backdrop-blur-sm">
            <div className="w-[95vw] h-[95vh] mt-4 bg-white flex flex-col p-0 relative rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                <Button
                    variant="ghost"
                    onClick={onOpenChange}
                    className="absolute top-4 right-4 z-50 hover:bg-gray-100 rounded-full"
                >
                    <X className="w-5 h-5" />
                </Button>
                <div className="w-full h-full flex flex-col p-0">
                    <div className="px-8 py-5 border-b bg-linear-to-r from-purple-50 to-indigo-50">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                {StepState === "FormCompletion" && (
                                    <h2 className="text-xl font-bold text-gray-800">Étape 1 : Personnaliser votre lettre</h2>
                                )}
                                {StepState === "Signature" && (
                                    <h2 className="text-xl font-bold text-gray-800">Étape 2 : Signer votre lettre</h2>
                                )}
                                {StepState === "Position" && (
                                    <h2 className="text-xl font-bold text-gray-800">Étape 3 : Positionner et générer</h2>
                                )}
                                <p className="text-xs text-gray-500 font-medium">Candidature Premium • Faso Baraa </p>
                            </div>
                        </div>
                    </div>
                    {StepState === "FormCompletion" && (
                        <Lettre_FormCompletion
                            selectedSlotId={selectedSlotId}
                            onContinue={handleToSignature}
                        />
                    )}
                    {StepState === "Signature" && (
                        <Lettre_Signature onContinue={handleToPosition} onBack={() => setStepState("FormCompletion")} />
                    )}
                    {StepState === "Position" && (
                        <Lettre_Signature_Position
                            selectedSlotId={selectedSlotId}
                            onContinue={handleFinish}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

const Lettre_FormCompletion = ({
    selectedSlotId,
    onContinue
}: {
    selectedSlotId: string;
    onContinue: () => void
}) => {
    const { GeneralLettreInfo, GeneralLettreInfoChange } = useLettre_PreConfig_General_Info();
    const store = getStoreBySlotId(selectedSlotId);

    const [zoom, setZoom] = useState(0.8);
    const [activeSection, setActiveSection] = useState<string | null>(null);

    useEffect(() => {
        if (GeneralLettreInfo.CurrentUseEmplacement !== selectedSlotId) {
            GeneralLettreInfoChange({
                CurrentUseEmplacement: selectedSlotId as any
            });
        }
    }, [selectedSlotId, GeneralLettreInfo, GeneralLettreInfoChange]);

    const templateName = store.Lettre?.templateName || 'Lettre_1';
    const TemplateComponent = getTemplateComponent(templateName);

    const variableSections = useMemo(() => {
        const sections = [];

        // Personal Info
        if (store.Lettre?.Lettre_Personal_Info?.isVariable || Object.values(store.Lettre?.Lettre_Personal_Info?.data || {}).some((f: any) => f?.isVariable)) {
            sections.push({ id: 'personal', label: 'Mes Infos', icon: User, Component: Personal_Info_Form });
        }

        // Recipient Info
        if (store.Lettre?.Recipient_Info?.isVariable || Object.values(store.Lettre?.Recipient_Info?.data || {}).some((f: any) => f?.isVariable)) {
            sections.push({ id: 'recipient', label: 'Destinataire', icon: MessageSquare, Component: Recipient_Info_Form });
        }

        // Letter Content
        if (store.Lettre?.Letter_Content?.isVariable || Object.values(store.Lettre?.Letter_Content?.data || {}).some((f: any) => f?.isVariable)) {
            sections.push({ id: 'content', label: 'Corps de la Lettre', icon: FileText, Component: Letter_Content_Form });
        }

        return sections;
    }, [store]);

    useEffect(() => {
        if (variableSections.length > 0 && !activeSection) {
            setActiveSection(variableSections[0].id);
        }

        // Mise à jour du highlight global pour l'aperçu
        if (activeSection) {
            GeneralLettreInfoChange({
                ActiveSectionHighlight: activeSection
            });
        }
    }, [variableSections, activeSection, GeneralLettreInfo, GeneralLettreInfoChange]);

    const ActiveFormComponent = variableSections.find(s => s.id === activeSection)?.Component;

    return (
        <div className="flex flex-col lg:flex-row h-full overflow-hidden bg-white">
            <div className="w-full lg:w-[45%] flex flex-row h-full border-r bg-gray-50/10">
                <div className="w-16 hover:md:w-56 bg-white border-r flex flex-col pt-4 transition-all duration-500 group/sidebar z-10 shrink-0 shadow-sm">
                    <div className="flex-1 space-y-1 px-2">
                        {variableSections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${activeSection === section.id
                                    ? 'bg-purple-50 text-purple-600 shadow-sm'
                                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 group/item'
                                    }`}
                            >
                                <section.icon className={`w-6 h-6 shrink-0 ${activeSection === section.id ? 'text-purple-600' : 'text-gray-400'}`} />
                                <span className="w-0 opacity-0 group-hover/sidebar:w-auto group-hover/sidebar:opacity-100 overflow-hidden transition-all duration-300 whitespace-nowrap text-xs font-bold uppercase tracking-tight">
                                    {section.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="p-4 border-t mt-auto">
                        <Button
                            onClick={onContinue}
                            className="w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg rounded-xl h-12 font-bold"
                        >
                            Suivant
                            <Check className="ml-2 w-4 h-4" />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 flex flex-col min-w-0 bg-white overflow-y-auto custom-scrollbar">
                    <div className="p-8">
                        {variableSections.length === 0 ? (
                            <div className="text-center py-20">
                                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Prêt à l'emploi</h3>
                                <p className="text-gray-500 mb-8">Cette lettre ne nécessite aucune modification.</p>
                                <Button onClick={onContinue} size="lg" className="rounded-full px-8 bg-purple-600 hover:bg-purple-700">Continuer</Button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 pb-4 border-b">
                                    <h2 className="text-lg font-bold text-gray-900">
                                        {variableSections.find(s => s.id === activeSection)?.label}
                                    </h2>
                                </div>
                                <div className="bg-white">
                                    {ActiveFormComponent && <ActiveFormComponent />}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex flex-1 relative bg-slate-900 items-start justify-center p-8 overflow-hidden">
                <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20 z-10">
                    <Button variant="ghost" size="icon" onClick={() => setZoom(prev => Math.max(0.4, prev - 0.1))} className="h-8 w-8 text-white hover:bg-white/20">
                        <X className="w-4 h-4 rotate-45" />
                    </Button>
                    <div className="px-3 text-xs font-bold text-white min-w-10 text-center">{Math.round(zoom * 100)}%</div>
                    <Button variant="ghost" size="icon" onClick={() => setZoom(prev => Math.min(1.2, prev + 0.1))} className="h-8 w-8 text-white hover:bg-white/20">
                        <Check className="w-4 h-4 rotate-45" />
                    </Button>
                </div>

                <div className="mt-12 transition-all duration-300 shadow-2xl">
                    <Frame zoom={zoom}>
                        {TemplateComponent ? <TemplateComponent /> : <div className="w-full h-full bg-white animate-pulse" />}
                    </Frame>
                </div>
            </div>
        </div>
    );
};

const Lettre_Signature = ({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) => {
    const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(true);
    const { Doc } = useBuildDos();

    const handleSignatureDone = () => {
        setIsSignatureModalOpen(false);
        if (Doc.signature) {
            onContinue();
        }
    };

    return (
        <div className="flex flex-col h-full overflow-auto p-12 items-center justify-center bg-gray-50/30">
            <div className="max-w-2xl w-full">
                <CVSignatureWizard
                    isOpen={isSignatureModalOpen}
                    onClose={handleSignatureDone}
                />
                {Doc.signature && (
                    <div className="mt-8 text-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-green-500" />
                        </div>
                        <p className="text-gray-900 font-bold text-xl mb-6">Signature appliquée !</p>
                        <Button onClick={onContinue} size="lg" className="rounded-2xl px-10 h-14 font-bold bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-100">
                            Continuer
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

const Lettre_Signature_Position = ({
    selectedSlotId,
    onContinue,
}: {
    selectedSlotId: string;
    onContinue: () => void;
}) => {
    const store = getStoreBySlotId(selectedSlotId);
    const { Doc, setLetter, setLetterType, setIsProcessing } = useBuildDos();
    const cvRef = useRef<HTMLDivElement>(null);
    const nodeRef = useRef(null);
    const resizeRef = useRef(null);

    const [signatureWidth, setSignatureWidth] = useState(180);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [docName, setDocName] = useState(`Lettre_${new Date().toLocaleDateString().replace(/\//g, '-')}`);

    const templateName = store.Lettre?.templateName || 'Lettre_1';
    const TemplateComponent = getTemplateComponent(templateName);

    const signatureImage = Doc.signature;
    const signatureDate = Doc.dateSignature;
    const signatureColor = Doc.signatureColor || "#000000";

    const handleGeneratePDF = async () => {
        setIsGenerating(true);
        try {
            if (!cvRef?.current) return;
            toast.info("Génération du PDF...");

            // Attendre les images
            const images = cvRef.current.querySelectorAll('img');
            await Promise.all(Array.from(images).map(img => {
                if (img.complete) return Promise.resolve();
                return new Promise(r => { img.onload = r; img.onerror = r; });
            }));

            const HtmlContent = await ComponentToHtml({
                CV_Name: docName,
                Composant: cvRef.current,
            });

            const res = await fetch("/api/Email/Creation", {
                method: "POST",
                body: JSON.stringify({ cv: HtmlContent }),
            });

            if (!res.ok) throw new Error("Erreur génération");

            const blob = await res.blob();
            const pdfFile = new File([blob], `${docName}.pdf`, { type: 'application/pdf' });

            // Trigger global animation
            setIsProcessing(true);

            setLetter(pdfFile);
            setLetterType('generated');

            // Download
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `${docName}.pdf`;
            link.click();
            URL.revokeObjectURL(url);

            toast.success("Lettre générée avec succès !");
            onContinue();
        } catch (error) {
            console.error(error);
            toast.error("Erreur lors de la génération.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex flex-col h-full overflow-hidden bg-slate-50">
            <div className="flex-1 relative flex items-center justify-center p-8 overflow-auto">
                <div className="bg-white shadow-2xl rounded-sm w-full max-w-2xl border min-h-[1056px] relative">
                    <div className="relative w-full h-full" ref={cvRef}>
                        <TemplateComponent />

                        {signatureImage && (
                            <Draggable nodeRef={nodeRef} defaultPosition={{ x: 50, y: 800 }} bounds="parent" disabled={isResizing}>
                                <div ref={nodeRef} className="absolute z-50 group/signature cursor-move">
                                    <div className={`relative p-2 rounded-lg border-2 border-transparent hover:border-purple-400 bg-white/50 backdrop-blur-sm ${isResizing ? 'border-purple-500' : ''}`} style={{ width: signatureWidth }}>
                                        <div className="flex flex-col items-start">
                                            <img src={signatureImage} alt="Signature" className="w-full h-auto pointer-events-none" />
                                            {signatureDate && (
                                                <p className="text-[10px] font-bold mt-1" style={{ color: signatureColor }}>
                                                    Fait le {new Date(signatureDate).toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>
                                        <Draggable nodeRef={resizeRef} position={{ x: 0, y: 0 }} onStart={() => setIsResizing(true)} onDrag={(e, data) => setSignatureWidth(v => Math.max(100, Math.min(350, v + data.deltaX)))} onStop={() => setIsResizing(false)}>
                                            <div ref={resizeRef} className="absolute -bottom-2 -right-2 w-6 h-6 bg-purple-600 rounded-full cursor-se-resize flex items-center justify-center shadow-lg opacity-0 group-hover/signature:opacity-100">
                                                <div className="w-2 h-2 border-r-2 border-b-2 border-white"></div>
                                            </div>
                                        </Draggable>
                                    </div>
                                </div>
                            </Draggable>
                        )}
                    </div>
                </div>
            </div>

            <div className="p-6 bg-white border-t flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4 flex-1 max-w-md">
                    <Label className="text-sm font-bold text-gray-700 whitespace-nowrap">Nom du fichier :</Label>
                    <Input value={docName} onChange={(e) => setDocName(e.target.value)} className="rounded-xl border-gray-200" />
                </div>
                <Button onClick={handleGeneratePDF} disabled={isGenerating} size="lg" className="rounded-xl px-10 bg-purple-600 hover:bg-purple-700 font-bold h-12 shadow-lg shadow-purple-100">
                    {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : "Finaliser & Continuer"}
                </Button>
            </div>
        </div>
    );
};
