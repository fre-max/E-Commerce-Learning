"use client";
import { useBuildDos } from '@/app/Offres/[Job]/_Core/Dossier_store';
import { TokenConfirmationModal } from '@/components/Tokens/TokenConfirmationModal';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { useTokens } from '@/hooks/useTokens';
import { FeatureId } from '@/lib/TokenConfig/tokenConfig';
import { ComponentToHtml } from '@/lib/utils/utils';
import { useCV_PreConfig_General_Info } from '@/lib/zustand/CV/CVPréConfigStore';
import { Download, Edit3, FolderClosed, Loader2, Save, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useMutationCVPreConfig } from '../../_Mon_CV/_Core/useMutationCVPreConfig';

export default function Header({ cvRef, setDrawer, setSignatureOpen }: { cvRef: React.RefObject<HTMLDivElement | null> | null, setDrawer: (value: boolean) => void, setSignatureOpen: (value: boolean) => void }) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [cvName, setcvName] = useState("Mon CV");
    const { balance, consume, canUseFeature } = useTokens();
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const { Doc, removeSignature } = useBuildDos();
    const { GeneralInfo } = useCV_PreConfig_General_Info();
    const { mutate: savePreConfig, isPending: isSavingPreConfig } = useMutationCVPreConfig();

    // Déterminer si on est en mode pré-configuré
    const isPreConfigMode = GeneralInfo.CurrentUseEmplacement !== "null";

    // Coût du téléchargement (harmonisé à 10)
    const tokenCost = 10;

    // const handlePreview = () => {
    //     if (!cvRef?.current) {
    //         toast.error("Le CV n'est pas encore chargé");
    //         return;
    //     }

    //     const printWindow = window.open('', '_blank');
    //     if (printWindow) {
    //         printWindow.document.write(`
    //     <!DOCTYPE html>
    //     <html>
    //       <head>
    //         <title>${cvName} - Prévisualisation</title>
    //         <script src="https://cdn.tailwindcss.com"></script>
    //         <style>
    //           @media print {
    //             body { margin: 0; }
    //           }
    //         </style>
    //       </head>
    //       <body>
    //         ${cvRef.current.innerHTML}
    //         <div style="position: fixed; bottom: 20px; right: 20px; z-index: 1000;">
    //           <button onclick="window.print()" style="background: #7c3aed; color: white; padding: 12px 24px; border-radius: 8px; border: none; cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    //             Imprimer / Télécharger
    //           </button>
    //         </div>
    //       </body>
    //     </html>
    //   `);
    //         printWindow.document.close();
    //     }
    // };

    const performDownload = async () => {
        setIsGenerating(true);

        try {
            // 1. Vérifications préalables
            if (!cvRef?.current) {
                toast.error("Le CV n'est pas encore chargé. Veuillez patienter quelques instants...");
                return;
            }

            toast.info("Génération du PDF en cours...");

            // 2. Préparation du HTML
            const HtmlCv = await ComponentToHtml({
                CV_Name: cvName,
                Composant: cvRef.current,
            });

            // 3. Appel à l'API de génération (on ne consomme pas encore)
            const res = await fetch("/api/pdf/creation", {
                method: "POST",
                body: JSON.stringify({ cv: HtmlCv }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                toast.error(errorData.details || "Erreur lors de la génération du PDF.");
                return;
            }

            // 4. À ce stade, le PDF est généré sur le serveur.
            // On consomme les jetons SEULEMENT SI l'API a répondu avec succès.
            const success = await consume(
                FeatureId.PDF_DOWNLOAD,
                tokenCost,
                'Téléchargement CV PDF',
                { cvName }
            );

            if (!success) {
                // Si la consommation échoue (ex: erreur Firestore), on arrête tout.
                setIsGenerating(false);
                return;
            }

            // 5. Consommation réussie, on procède au téléchargement effectif
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${cvName}.pdf`;
            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            toast.success(`CV "${cvName}" téléchargé avec succès ! 🎉`);
        } catch (error) {
            console.error("Erreur lors du téléchargement:", error);
            toast.error("Une erreur inattendue s'est produite lors de la génération du PDF.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownloadClick = () => {
        setShowConfirmModal(true);
    };

    const handleConfirmConsumption = async () => {
        setShowConfirmModal(false);
        // On lance performDownload qui gérera lui-même la consommation après succès de l'API
        await performDownload();
    };

    const handleRemoveSignature = () => {
        removeSignature();
        toast.info("Signature retirée", {
            position: "top-center",
            autoClose: 2000,
        });
    };

    return (
        <div className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="w-full mx-auto px-4 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className=" p-2 rounded-lg">
                        <Edit3 className="w-6 h-6 text-gray-900" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Éditeur de CV</h1>
                        <div className="flex items-center gap-2">
                            <p className="text-xs text-gray-500">Créez votre CV parfait</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    <InputGroup className="flex-1 md:flex-initial">
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton className="hidden sm:block">Nom du CV</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            value={cvName}
                            onChange={(e) => setcvName(e.target.value)}
                            placeholder="Nom du CV"
                        />
                    </InputGroup>

                    {
                        /* <Button
                            onClick={handlePreview}
                            variant="outline"
                            className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2"
                        >
                            <Eye className="w-4 h-4" />
                            <span className="hidden sm:inline">Prévisualiser</span>
                        </Button> */
                    }

                    <Button
                        onClick={() => setSignatureOpen(true)}
                        variant="outline"
                        className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                    >
                        <Edit3 className="w-4 h-4" />
                        <span className="hidden md:inline">Ajouter Signature</span>
                    </Button>

                    {/* Bouton pour retirer la signature (affiché seulement si une signature existe) */}
                    {Doc.signature && (
                        <Button
                            onClick={handleRemoveSignature}
                            variant="outline"
                            className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2 border-red-200 text-red-600 hover:bg-red-50"
                        >
                            <X className="w-4 h-4" />
                            <span className="hidden md:inline">Retirer Signature</span>
                        </Button>
                    )}

                    <Button
                        onClick={() => setDrawer(true)}
                        variant="outline"
                        className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2"
                    >
                        <FolderClosed className="w-4 h-4" />
                        <span className="hidden md:inline">Changer de Modèle</span>
                    </Button>

                    {/* Bouton Enregistrer - Visible uniquement en mode pré-configuré */}
                    {isPreConfigMode && (
                        <Button
                            onClick={() => savePreConfig()}
                            disabled={isSavingPreConfig}
                            variant="outline"
                            className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2 border-green-200 text-green-700 hover:bg-green-50"
                        >
                            {isSavingPreConfig ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span className="hidden md:inline">Enregistrement...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    <span className="hidden md:inline">Enregistrer</span>
                                </>
                            )}
                        </Button>
                    )}

                    {!isPreConfigMode && (<Button
                        onClick={handleDownloadClick}
                        disabled={isGenerating}
                        className="px-3 md:px-4 py-2 text-white rounded-lg hover:shadow-lg transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="hidden sm:inline">Génération...</span>
                            </>
                        ) : (
                            <>
                                <Download className="w-4 h-4" />
                                <span className="hidden sm:inline">Télécharger PDF (10 jetons)</span>
                            </>
                        )}
                    </Button>
                    )}
                    <TokenConfirmationModal
                        isOpen={showConfirmModal}
                        onClose={() => setShowConfirmModal(false)}
                        onConfirm={handleConfirmConsumption}
                        tokenCost={tokenCost}
                        currentBalance={balance}
                        featureName="Téléchargement CV PDF"
                        description="Téléchargez votre CV au format PDF haute qualité"
                        isLoading={isGenerating}
                    />
                </div>
            </div>
        </div>
    )
}
