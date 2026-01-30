import { CVSignatureWizard } from "@/app/Candidat/Mon_CV/_Mon_CV/CVSignatureWizard";
import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import Frame from "@/components/Frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ComponentToHtml } from "@/lib/utils/utils";
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { CV_Store } from "@/Template Store/Templete_Import";
import { Briefcase, Check, CheckCircle, Eye, GraduationCap, Heart, Languages, Loader2, MousePointer2, Move, Settings, Sparkles, Trophy, User, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import Draggable from "react-draggable";
import { toast } from "react-toastify";

// Imports dynamiques des composants de formulaire pour l'édition par section
const Personal_Info_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Personal_Info"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Etude_info_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Etude_info"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Experience_Info_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Experience_Info"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Formation_Info_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Formation_Info"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Projets_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Projets"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Skills_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Skills"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Langue_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Langue"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });
const Centre_Interet_Form = dynamic(() => import("@/app/Candidat/Mon_CV/[id]/Form/Centre_Interet"), { ssr: false, loading: () => <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" /></div> });


interface CVPreviewModalProps {
    selectedSlotId: string;
    onOpenChange: () => void;
}

// Fonction pour récupérer le store correspondant au slot sélectionné
function getStoreBySlotId(slotId: string) {
    if (slotId === "1") return useCVPreConfig_1();
    if (slotId === "2") return useCVPreConfig_2();
    if (slotId === "3") return useCVPreConfig_3();
    throw new Error("Invalid slot ID");
}

// Fonction pour récupérer le composant template dynamiquement
function getTemplateComponent(templateName: string) {
    const template = CV_Store.find((t) => t.nom === templateName);
    if (!template) {
        throw new Error(`Template ${templateName} pas trouvé`);
    }
    // Mapping des IDs de templates vers leurs composants
    // const templateMap: Record<string, () => Promise<any>> = {
    //     'cv1': () => import('@/Template Store/Cv_Template/Cv_1/Cv_1'),
    //     'cv2': () => import('@/Template Store/Cv_Template/Cv_2/Cv_2'),
    //     'cv3': () => import('@/Template Store/Cv_Template/Cv_3/Cv_3'),
    //     'cv4': () => import('@/Template Store/Cv_Template/Cv_4/Cv_4'),
    // };

    return dynamic(
        template.adress,
        { ssr: false }
    );
}

export function CVPreviewModal({
    selectedSlotId,
    onOpenChange,
}: CVPreviewModalProps) {
    const [StepState, setStepState] = useState<"FormCompletion" | "Signature" | "Position">("FormCompletion");

    const handleToSignature = () => setStepState("Signature");
    const handleToPosition = () => setStepState("Position");
    const handleFinish = () => {
        onOpenChange();
        setTimeout(() => setStepState("FormCompletion"), 500);
    };

    return (
        <div className="w-full h-full flex justify-center absolute z-20 top-0 left-0 bg-black/50">
            <div className="w-[90vw] h-[90vh] mt-10 bg-white flex flex-col p-0 relative rounded-2xl shadow-2xl">
                <Button
                    variant="ghost"
                    onClick={onOpenChange}
                    className="absolute top-4 right-4 z-10"
                >
                    <X />
                </Button>
                <div className="w-full h-full flex flex-col p-0">
                    <div className="px-6 py-4 border-b bg-linear-to-r from-blue-50 to-cyan-50">
                        {StepState === "FormCompletion" && (
                            <h2 className="text-xl font-semibold">Étape 1 : Compléter les champs variables</h2>
                        )}
                        {StepState === "Signature" && (
                            <h2 className="text-xl font-semibold">Étape 2 : Signer votre CV</h2>
                        )}
                        {StepState === "Position" && (
                            <h2 className="text-xl font-semibold">Étape 3 : Positionner la signature et générer</h2>
                        )}
                    </div>
                    {StepState === "FormCompletion" && (
                        <CV_FormCompletion
                            selectedSlotId={selectedSlotId}
                            onContinue={handleToSignature}
                        />
                    )}
                    {StepState === "Signature" && (
                        <CV_Signature onContinue={handleToPosition} onBack={() => setStepState("FormCompletion")} />
                    )}
                    {StepState === "Position" && (
                        <CV_Signature_Position
                            selectedSlotId={selectedSlotId}
                            onContinue={handleFinish}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

// Composant Step 1 : Complétion des sections variables
const CV_FormCompletion = ({
    selectedSlotId,
    onContinue
}: {
    selectedSlotId: string;
    onContinue: () => void
}) => {
    const { GeneralInfo, GeneralInfoChange } = useCV_PreConfig_General_Info();
    const store = getStoreBySlotId(selectedSlotId);

    const [zoom, setZoom] = useState(0.5);
    const [activeSection, setActiveSection] = useState<string | null>(null);

    // Synchronisation de l'emplacement d'édition global pour que les formulaires pointent vers le bon slot
    useEffect(() => {
        if (GeneralInfo.CurrentUseEmplacement !== selectedSlotId) {
            GeneralInfoChange({
                ...GeneralInfo,
                CurrentUseEmplacement: selectedSlotId as any
            });
        }
    }, [selectedSlotId, GeneralInfo, GeneralInfoChange]);

    const templateName = store.CVInfo?.templeteName || 'ProfessionalBlue';
    const TemplateComponent = getTemplateComponent(templateName);

    // Identifier les sections variables
    const variableSections = useMemo(() => {
        const sections = [];

        // Personal Info
        if (store.Personal_Info?.isVariable || Object.values(store.Personal_Info?.data || {}).some((f: any) => f?.isVariable)) {
            sections.push({ id: 'personal', label: 'Infos Personnelles', icon: User, Component: Personal_Info_Form });
        }

        // Experience
        if (store.Experience?.isVariable || store.Experience?.data?.some((item: any) => Object.values(item).some((f: any) => f?.isVariable))) {
            sections.push({ id: 'experience', label: 'Expériences', icon: Briefcase, Component: Experience_Info_Form });
        }

        // Etude
        if (store.Etude?.isVariable || store.Etude?.data?.some((item: any) => Object.values(item).some((f: any) => f?.isVariable))) {
            sections.push({ id: 'etude', label: 'Études', icon: GraduationCap, Component: Etude_info_Form });
        }

        // Formation
        if (store.Formation?.isVariable || store.Formation?.data?.some((item: any) => Object.values(item).some((f: any) => f?.isVariable))) {
            sections.push({ id: 'formation', label: 'Certifications', icon: Trophy, Component: Formation_Info_Form });
        }

        // Projets
        if (store.Projets?.isVariable || store.Projets?.data?.some((item: any) => Object.values(item).some((f: any) => f?.isVariable))) {
            sections.push({ id: 'projets', label: 'Projets', icon: Settings, Component: Projets_Form });
        }

        // Skills
        if (store.Skills?.isVariable || store.Skills?.data?.some((item: any) => item?.isVariable)) {
            sections.push({ id: 'skills', label: 'Compétences', icon: MousePointer2, Component: Skills_Form });
        }

        // Langues
        if (store.Langues?.isVariable || store.Langues?.data?.some((item: any) => item?.isVariable)) {
            sections.push({ id: 'langues', label: 'Langues', icon: Languages, Component: Langue_Form });
        }

        // Centres d'intérêt
        if (store.CentresInteret?.isVariable || store.CentresInteret?.data?.some((item: any) => item?.isVariable)) {
            sections.push({ id: 'interets', label: 'Centres d\'intérêt', icon: Heart, Component: Centre_Interet_Form });
        }

        return sections;
    }, [store]);

    // Définir la section active par défaut
    useEffect(() => {
        if (variableSections.length > 0 && !activeSection) {
            setActiveSection(variableSections[0].id);
        }

        // Mise à jour du highlight global pour l'aperçu
        if (activeSection) {
            GeneralInfoChange({
                ...GeneralInfo,
                ActiveSectionHighlight: activeSection
            });
        }
    }, [variableSections, activeSection, GeneralInfo, GeneralInfoChange]);

    const ActiveFormComponent = variableSections.find(s => s.id === activeSection)?.Component;

    return (
        <div className="flex flex-col lg:flex-row h-full overflow-hidden bg-white">
            {/* Colonne de gauche : Sidebar + Formulaire */}
            <div className="w-full lg:w-[50%] flex flex-row h-full border-r bg-gray-50/30">

                {/* Sidebar des sections compacte qui se déploie au hover */}
                <div className="w-16 hover:md:w-56 bg-white border-r flex flex-col pt-4 transition-all duration-500 group/sidebar z-10 shrink-0">
                    <div className="px-4 mb-6 h-4 overflow-hidden">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300 whitespace-nowrap">Sections Variables</p>
                    </div>
                    <div className="flex-1 space-y-1 px-2">
                        {variableSections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${activeSection === section.id
                                    ? 'bg-blue-50 text-blue-600 shadow-sm ring-1 ring-blue-100'
                                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 group/item'
                                    }`}
                            >
                                <section.icon className={`w-6 h-6 shrink-0 transition-colors ${activeSection === section.id ? 'text-blue-600' : 'text-gray-400 group-hover/item:text-blue-500'}`} />
                                <span className="w-0 opacity-0 group-hover/sidebar:w-auto group-hover/sidebar:opacity-100 overflow-hidden transition-all duration-300 whitespace-nowrap text-xs font-bold tracking-tight">
                                    {section.label}
                                </span>
                                {activeSection === section.id && (
                                    <div className="ml-auto opacity-0 group-hover/sidebar:opacity-100 w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)] transition-opacity duration-300" />
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="p-4 border-t mt-auto space-y-3">
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 md:flex hidden gap-2 items-start">
                            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-blue-700 leading-tight">Éditez les sections marquées (🔓). L'aperçu se met à jour instantanément.</p>
                        </div>
                        <Button
                            onClick={onContinue}
                            className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-200/50 rounded-xl h-12 font-bold transition-all active:scale-95 group"
                        >
                            Suivant
                            <Check className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                        </Button>
                    </div>
                </div>

                {/* Zone de formulaire */}
                <div className="flex-1 flex flex-col min-w-0 bg-white overflow-y-auto custom-scrollbar">
                    <div className="p-6">
                        {variableSections.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-500" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Tout est prêt !</h3>
                                <p className="text-gray-500 max-w-xs mx-auto text-sm leading-relaxed mb-8">
                                    Ce CV pré-configuré ne nécessite aucune modification supplémentaire pour ce poste.
                                </p>
                                <Button onClick={onContinue} size="lg" className="rounded-full px-8">Continuer</Button>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 pb-4 border-b">
                                    <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                                        {(() => {
                                            const Icon = variableSections.find(s => s.id === activeSection)?.icon;
                                            return Icon ? <Icon className="w-5 h-5" /> : null;
                                        })()}
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-gray-900 leading-none">
                                            {variableSections.find(s => s.id === activeSection)?.label}
                                        </h2>
                                        <p className="text-xs text-gray-500 mt-1">Édition de section complète</p>
                                    </div>
                                </div>

                                {/* Rendu dynamique du composant de formulaire */}
                                <div className="bg-white">
                                    {ActiveFormComponent && <ActiveFormComponent />}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Colonne de droite : Aperçu du CV */}
            <div className="hidden lg:flex flex-1 relative bg-gray-900 items-start justify-center p-8 overflow-hidden pt-20">
                {/* Contrôles de zoom flottants */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20 z-60 group">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setZoom(prev => Math.max(0.3, prev - 0.1))}
                        className="h-8 w-8 text-white hover:bg-white/20 rounded-full"
                    >
                        <X className="w-4 h-4 rotate-45" />
                    </Button>
                    <div className="px-4 text-[11px] font-bold text-white/90 min-w-12 text-center select-none tracking-tighter">
                        {Math.round(zoom * 100)}%
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setZoom(prev => Math.min(1, prev + 0.1))}
                        className="h-8 w-8 text-white hover:bg-white/20 rounded-full"
                    >
                        <Check className="w-4 h-4 rotate-45" />
                    </Button>
                </div>

                <div className="absolute top-6 right-6">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                        <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest leading-none">Aperçu Réel</span>
                    </div>
                </div>

                <div
                    className="transition-all duration-300 ease-out will-change-transform shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] rounded-sm overflow-hidden"
                >
                    <Frame zoom={zoom}>
                        {TemplateComponent ? <TemplateComponent /> : <div className="w-full h-full bg-white animate-pulse" />}
                    </Frame>
                </div>
            </div>
        </div>
    );
};

// Composant Step 2 : Signature
const CV_Signature = ({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) => {
    const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(true);
    const { Doc } = useBuildDos();

    const handleSignatureDone = () => {
        setIsSignatureModalOpen(false);
        // Vérifier qu'une signature a bien été ajoutée
        if (Doc.signature) {
            onContinue();
        }
    };

    return (
        <div className="flex flex-col h-full overflow-auto p-6 items-center justify-center">
            <div className="max-w-2xl w-full">
                <CVSignatureWizard
                    isOpen={isSignatureModalOpen}
                    onClose={handleSignatureDone}
                />
                {Doc.signature && (
                    <div className="mt-6 text-center">
                        <p className="text-green-600 font-medium mb-4">✓ Signature ajoutée avec succès</p>
                        <Button onClick={onContinue} className="gap-2">
                            Continuer vers le positionnement
                            <Check className="w-4 h-4" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

// Composant Step 2 : Positionnement Signature + Génération PDF
const CV_Signature_Position = ({
    selectedSlotId,
    onContinue,
}: {
    selectedSlotId: string;
    onContinue: () => void;
}) => {
    const store = getStoreBySlotId(selectedSlotId);
    const { Doc, setCV, setCVType, setIsProcessing } = useBuildDos();
    const cvRef = useRef<HTMLDivElement>(null);
    const nodeRef = useRef(null);
    const resizeRef = useRef(null);

    const [finalPosition, setFinalPosition] = useState({ x: 50, y: 400 });
    const [signatureWidth, setSignatureWidth] = useState(180);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [cvName, setCvName] = useState(`CV_${new Date().toLocaleDateString().replace(/\//g, '-')}`);

    const templateName = store.CVInfo?.templeteName || 'cv1';
    const TemplateComponent = getTemplateComponent(templateName);

    const signatureImage = Doc.signature;
    const signatureDate = Doc.dateSignature;
    const signatureColor = Doc.signatureColor || "#000000";

    const handleGeneratePDF = async () => {
        setIsGenerating(true);

        try {
            if (!cvRef?.current) {
                toast.error("Le CV n'est pas encore chargé. Veuillez patienter...");
                setIsGenerating(false);
                return;
            }

            if (!cvName || cvName.trim().length === 0) {
                toast.error("Veuillez entrer un nom pour le CV.");
                setIsGenerating(false);
                return;
            }

            toast.info("Génération du PDF en cours...");

            // Attendre que les images soient chargées
            const images = cvRef.current.querySelectorAll('img');
            const imagePromises = Array.from(images).map(img => {
                if (img.complete) return Promise.resolve();
                return new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve;
                    setTimeout(resolve, 3000);
                });
            });

            await Promise.all(imagePromises);
            await new Promise(resolve => setTimeout(resolve, 500));

            const htmlContent = cvRef.current.innerHTML;
            if (!htmlContent || htmlContent.trim().length < 100) {
                toast.error("Le CV semble vide. Veuillez réessayer.");
                setIsGenerating(false);
                return;
            }

            const sanitizedCvName = cvName.trim().replace(/[^a-zA-Z0-9_\-\s]/g, '_');

            const HtmlCv = await ComponentToHtml({
                CV_Name: sanitizedCvName,
                Composant: cvRef.current,
            });

            const res = await fetch("/api/Email/Creation", {
                method: "POST",
                body: JSON.stringify({ cv: HtmlCv }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                toast.error(errorData.details || "Erreur lors de la génération du PDF.");
                setIsGenerating(false);
                return;
            }

            const blob = await res.blob();

            if (blob.size < 1000) {
                toast.error("Le PDF généré semble vide.");
                setIsGenerating(false);
                return;
            }

            const pdfFile = new File([blob], `${sanitizedCvName}.pdf`, { type: 'application/pdf' });

            // Trigger global animation
            setIsProcessing(true);

            setCV(pdfFile);
            setCVType('generated');

            // Télécharger le fichier
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `${sanitizedCvName}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            toast.success(`CV "${sanitizedCvName}" généré avec succès ! 🎉`);

            onContinue();
        } catch (error) {
            console.error("Erreur lors de la génération:", error);
            toast.error("Une erreur s'est produite. Veuillez réessayer.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex flex-col h-full overflow-auto bg-gray-50">
            <div className={`flex-1 relative flex items-center justify-center p-8 transition-all ${isFullScreen ? 'fixed inset-0 z-50 bg-gray-900' : ''}`}>
                <div className="absolute top-4 right-4 z-40 flex gap-2">
                    <Button
                        variant={isFullScreen ? "secondary" : "default"}
                        size="sm"
                        onClick={() => setIsFullScreen(!isFullScreen)}
                    >
                        {isFullScreen ? <X className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        {isFullScreen ? "Quitter" : "Plein écran"}
                    </Button>
                </div>

                <div className="bg-white shadow-2xl rounded-lg w-full max-w-3xl h-full overflow-auto relative text-black border">
                    <div className="relative w-full min-h-full" ref={cvRef}>
                        <TemplateComponent />

                        {signatureImage && (
                            <Draggable
                                nodeRef={nodeRef}
                                defaultPosition={{ x: 50, y: 400 }}
                                onStop={(e, data) => setFinalPosition({ x: data.x, y: data.y })}
                                bounds="parent"
                                disabled={isResizing}
                            >
                                <div
                                    ref={nodeRef}
                                    className="absolute z-50 group/signature"
                                    style={{ width: signatureWidth }}
                                >
                                    <div className={`relative cursor-move hover:ring-2 hover:ring-blue-400 rounded-lg p-2 transition-all bg-white/80 backdrop-blur-sm ${isResizing ? 'ring-2 ring-blue-500' : ''}`}>
                                        <div className="flex flex-col items-start gap-1">
                                            <img
                                                src={signatureImage}
                                                alt="Signature"
                                                className="w-full h-auto pointer-events-none drop-shadow-sm"
                                            />
                                            {signatureDate && (
                                                <p className="text-xs font-medium ml-2" style={{ color: signatureColor }}>
                                                    Fait le {new Date(signatureDate).toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>

                                        <Draggable
                                            nodeRef={resizeRef}
                                            position={{ x: 0, y: 0 }}
                                            onStart={() => setIsResizing(true)}
                                            onDrag={(e, data) => {
                                                const newWidth = Math.max(100, Math.min(400, signatureWidth + data.deltaX));
                                                setSignatureWidth(newWidth);
                                            }}
                                            onStop={() => setIsResizing(false)}
                                        >
                                            <div
                                                ref={resizeRef}
                                                className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full cursor-se-resize opacity-0 group-hover/signature:opacity-100 hover:scale-110 transition-all shadow-lg flex items-center justify-center"
                                            >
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

            {!isFullScreen && (
                <div className="p-4 bg-white border-t flex flex-col gap-3 shrink-0">
                    <div className="flex items-center gap-3">
                        <Label htmlFor="cv-name" className="text-sm font-medium whitespace-nowrap">
                            Nom du CV :
                        </Label>
                        <Input
                            id="cv-name"
                            type="text"
                            value={cvName}
                            onChange={(e) => setCvName(e.target.value)}
                            placeholder="Nom du fichier PDF"
                            className="flex-1"
                            disabled={isGenerating}
                        />
                    </div>
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                            <Move className="w-4 h-4" />
                            Glissez la signature à l'emplacement souhaité
                        </div>
                        <Button
                            className="bg-green-600 hover:bg-green-700 gap-2"
                            onClick={handleGeneratePDF}
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Génération...
                                </>
                            ) : (
                                "Générer le PDF"
                            )}
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};
