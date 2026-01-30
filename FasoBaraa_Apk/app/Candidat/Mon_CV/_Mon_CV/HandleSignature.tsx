import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import { CVSignature } from "@/app/Offres/[Job]/Email/[Post_by_Email]/_Email/Signature";

/**
 * Composant pour capturer la signature de l'utilisateur.
 */
export const CVSignaturePad = ({ onContinue, onBack }: { onContinue: () => void, onBack: () => void }) => {
    const { setSignature } = useBuildDos();

    const handleSignatureComplete = (data: string, date: Date, color: string) => {
        setSignature(data, date, color);
        onContinue();
    };

    return (
        <div className="flex flex-col h-full bg-gray-50/50 p-4 md:p-8">
            <div className="max-w-3xl mx-auto w-full flex flex-col items-center">
                <div className="w-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                    <div className="p-1">
                        <CVSignature
                            onSignatureComplete={handleSignatureComplete}
                            onBack={onBack}
                        />
                    </div>
                </div>

                <p className="mt-6 text-sm text-gray-400 text-center max-w-md">
                    Votre signature sera enregistrée localement pour personnaliser ce document.
                    Vous pourrez ajuster sa position à l'étape suivante.
                </p>
            </div>
        </div>
    )
}

/**
 * Composant pour positionner et redimensionner la signature sur le CV.
 */
// export const CVSignaturePositioner = ({ onContinue, onBack }: { onContinue: () => void, onBack: () => void }) => {
//     const { carouselselectedTemplate } = useApplicationStore();
//     const { Doc, setCV, setCVType } = useBuildDos();
//     const [signatureWidth, setSignatureWidth] = useState(180);
//     const [isGenerating, setIsGenerating] = useState(false);
//     const [cvName, setCvName] = useState(`CV_${new Date().toLocaleDateString().replace(/\//g, '-')}`);

//     const selectedTab = carouselselectedTemplate;
//     const templateConfig = CV_Store.find(template => template.nom === selectedTab?.CVName);

//     // Chargement dynamique du template de CV sélectionné
//     const Templete = dynamic(
//         () => templateConfig?.adress() || import("@/Template Store/Cv_Template/ErrorTemplate"),
//         { ssr: false, loading: () => <div className="h-full w-full flex items-center justify-center italic text-gray-400">Chargement du template...</div> }
//     );

//     const nodeRef = useRef(null);
//     const resizeRef = useRef(null);
//     const cvRef = useRef<HTMLDivElement>(null);
//     const [isResizing, setIsResizing] = useState(false);

//     const signatureImage = Doc.signature;
//     const signatureDate = Doc.dateSignature;
//     const signatureColor = Doc.signatureColor || "#000000";

//     /**
//      * Gère la génération finale du PDF via l'API.
//      */
//     const handleGeneratePDF = async () => {
//         setIsGenerating(true);

//         try {
//             if (!cvRef?.current) {
//                 toast.error("Le CV n'est pas encore prêt.");
//                 setIsGenerating(false);
//                 return;
//             }

//             if (!cvName || cvName.trim().length === 0) {
//                 toast.error("Veuillez entrer un nom pour votre CV.");
//                 setIsGenerating(false);
//                 return;
//             }

//             toast.info("Génération de votre document Premium... ✨");

//             // On s'assure que les images (dont la signature) sont bien chargées
//             const images = cvRef.current.querySelectorAll('img');
//             await Promise.all(Array.from(images).map(img => {
//                 if (img.complete) return Promise.resolve();
//                 return new Promise(resolve => { img.onload = resolve; img.onerror = resolve; });
//             }));

//             const sanitizedCvName = cvName.trim().replace(/[^a-zA-Z0-9_\-\s]/g, '_');
//             const htmlContent = cvRef.current.innerHTML;

//             // Conversion du composant en HTML propre pour l'API
//             const HtmlCv = await ComponentToHtml({
//                 CV_Name: sanitizedCvName,
//                 Composant: cvRef.current,
//             });

//             const res = await fetch("/api/Email/Creation", {
//                 method: "POST",
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ cv: HtmlCv }),
//             });

//             if (!res.ok) throw new Error("Erreur serveur lors de la génération");

//             const blob = await res.blob();
//             const pdfFile = new File([blob], `${sanitizedCvName}.pdf`, { type: 'application/pdf' });

//             // Mise à jour du store et téléchargement
//             setCV(pdfFile);
//             setCVType('generated');

//             const url = URL.createObjectURL(blob);
//             const link = document.createElement("a");
//             link.href = url;
//             link.download = `${sanitizedCvName}.pdf`;
//             link.click();
//             URL.revokeObjectURL(url);

//             toast.success("Votre CV est prêt ! 🎉");
//             onContinue();
//         } catch (error) {
//             console.error("Erreur génération PDF:", error);
//             toast.error("Erreur de génération. Veuillez réessayer.");
//         } finally {
//             setIsGenerating(false);
//         }
//     };

//     return (
//         <div className="flex flex-col h-full bg-gray-100/50">
//             {/* Zone de prévisualisation avec le CV */}
//             <div className="flex-1 overflow-auto p-4 md:p-8 flex justify-center items-start">
//                 <div className="relative group/cv translate-z-0">
//                     {/* Effet d'ombre porté Premium */}
//                     <div className="absolute -inset-1 bg-linear-to-r from-indigo-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover/cv:opacity-100 transition duration-1000"></div>

//                     {/* Le CV lui-même */}
//                     <div className="bg-white shadow-2xl rounded-sm w-full max-w-[800px] relative aspect-210/297 text-black border border-gray-100 ring-1 ring-black/5 overflow-hidden origin-top scale-[0.85] md:scale-100">
//                         <div className="relative w-full h-full" ref={cvRef}>
//                             <Templete />

//                             {signatureImage && (
//                                 <Draggable
//                                     nodeRef={nodeRef}
//                                     defaultPosition={{ x: 50, y: 500 }}
//                                     bounds="parent"
//                                     disabled={isResizing}
//                                 >
//                                     <div
//                                         ref={nodeRef}
//                                         className="absolute z-50 group/signature active:scale-105 transition-transform cursor-grab active:cursor-grabbing"
//                                         style={{ width: signatureWidth }}
//                                     >
//                                         <div className={`relative p-2 rounded-lg border-2 border-transparent hover:border-indigo-400 hover:bg-indigo-50/10 transition-colors ${isResizing ? 'border-indigo-500 bg-indigo-50/20' : ''}`}>
//                                             <div className="flex flex-col items-start select-none">
//                                                 <img
//                                                     src={signatureImage}
//                                                     alt="Signature"
//                                                     className="w-full h-auto pointer-events-none drop-shadow-md"
//                                                 />
//                                                 {signatureDate && (
//                                                     <p className="text-[10px] font-bold mt-1 opacity-80" style={{ color: signatureColor }}>
//                                                         Le {new Date(signatureDate).toLocaleDateString()}
//                                                     </p>
//                                                 )}
//                                             </div>

//                                             {/* Poignée de redimensionnement discrète */}
//                                             <Draggable
//                                                 nodeRef={resizeRef}
//                                                 position={{ x: 0, y: 0 }}
//                                                 onStart={() => setIsResizing(true)}
//                                                 onDrag={(e, data) => {
//                                                     const newWidth = Math.max(80, Math.min(300, signatureWidth + data.deltaX));
//                                                     setSignatureWidth(newWidth);
//                                                 }}
//                                                 onStop={() => setIsResizing(false)}
//                                             >
//                                                 <div
//                                                     ref={resizeRef}
//                                                     className="absolute -bottom-2 -right-2 w-5 h-5 bg-indigo-600 rounded-full cursor-se-resize blur-[0.5px] opacity-0 group-hover/signature:opacity-100 hover:scale-125 transition-all shadow-lg flex items-center justify-center z-60"
//                                                 >
//                                                     <div className="w-1.5 h-1.5 border-r border-b border-white rotate-45 mb-0.5 mr-0.5"></div>
//                                                 </div>
//                                             </Draggable>
//                                         </div>
//                                     </div>
//                                 </Draggable>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Barre d'outils inférieure Premium */}
//             <div className="bg-white/80 backdrop-blur-xl border-t border-gray-200 px-8 py-6 flex flex-col gap-4 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
//                 <div className="flex flex-wrap items-center justify-between gap-6 max-w-5xl mx-auto w-full">
//                     {/* Information de manipulation */}
//                     <div className="flex flex-col gap-1">
//                         <div className="flex items-center gap-2 text-indigo-600">
//                             <Move className="w-4 h-4 animate-bounce" />
//                             <span className="text-sm font-bold">Personnalisez l'emplacement</span>
//                         </div>
//                         <p className="text-xs text-gray-400">Glissez et redimensionnez votre signature sur le document.</p>
//                     </div>

//                     {/* Champ Nom du Fichier */}
//                     <div className="flex flex-1 max-w-sm items-center gap-3 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 group focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
//                         <div className="px-3 text-xs font-bold text-gray-400 uppercase tracking-tighter">Nom :</div>
//                         <Input
//                             type="text"
//                             value={cvName}
//                             onChange={(e) => setCvName(e.target.value)}
//                             className="border-none bg-transparent shadow-none focus-visible:ring-0 text-sm font-medium"
//                             disabled={isGenerating}
//                         />
//                     </div>

//                     {/* Boutons d'action */}
//                     <div className="flex items-center gap-3">
//                         <Button
//                             variant="ghost"
//                             onClick={onBack}
//                             disabled={isGenerating}
//                             className="px-6 rounded-xl hover:bg-gray-100"
//                         >
//                             <ChevronLeft className="w-4 h-4 mr-2" />
//                             Retour
//                         </Button>

//                         <Button
//                             className="px-8 py-6 rounded-xl bg-linear-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white shadow-xl shadow-indigo-100 hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-70"
//                             onClick={handleGeneratePDF}
//                             disabled={isGenerating}
//                         >
//                             {isGenerating ? (
//                                 <>
//                                     <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                                     Création en cours...
//                                 </>
//                             ) : (
//                                 <>
//                                     <Sparkles className="w-4 h-4 mr-2" />
//                                     Finaliser & Télécharger
//                                 </>
//                             )}
//                         </Button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }
