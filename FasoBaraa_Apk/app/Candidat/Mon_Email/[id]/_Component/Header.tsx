import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { SwitchDemo } from '@/components/ui/Toogle';
import { ComponentToHtml } from '@/lib/utils/utils';
import { useApplicationStore } from '@/lib/zustand/ApplicationStore';
import { useEmailStore } from '@/lib/zustand/Email/EmailStore';
import { Download, Edit3, Eye, FolderClosed, Loader2, Mail, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import EmailSignatureModal from './EmailSignatureModal';

export default function Header({ cvRef, isSaving, setDrawer }: { isSaving: boolean, cvRef: React.RefObject<HTMLDivElement | null> | null, setDrawer: (value: boolean) => void }) {
    const { sender } = useEmailStore();
    const { selectedCVtypeBuild, setSelectedCVtypeBuild } = useApplicationStore();
    const [CVBuildType, setCVBuildType] = useState(false)
    const [isGenerating, setIsGenerating] = useState(false);
    const [cvName, setcvName] = useState("Mon Email");
    const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false);

    useEffect(() => {
        if (CVBuildType === true) {
            setSelectedCVtypeBuild("Pré-Configuré")
        } if (CVBuildType === false) {
            setSelectedCVtypeBuild("Complete")
        }
    }, [CVBuildType])

    const handlePreview = () => {
        if (!cvRef?.current) {
            toast.error("L'email n'est pas encore chargé");
            return;
        }

        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${cvName} - Prévisualisation</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              @media print {
                body { margin: 0; }
              }
            </style>
          </head>
          <body>
            ${cvRef.current.innerHTML}
            <div style="position: fixed; bottom: 20px; right: 20px; z-index: 1000;">
              <button onclick="window.print()" style="background: #7c3aed; color: white; padding: 12px 24px; border-radius: 8px; border: none; cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                Imprimer / Télécharger
              </button>
            </div>
          </body>
        </html>
      `);
            printWindow.document.close();
        }
    };

    const handleDownload = async () => {
        // Validate required fields before generating PDF
        const requiredFields = {
            nom: sender.nom,
            prenom: sender.prenom,
            email: sender.email,
            telephone: sender.telephone,
            adresse: sender.adresse,
            profession: sender.profession
        };

        const missingFields = Object.entries(requiredFields)
            .filter(([_, value]) => !value || value.trim() === "")
            .map(([key]) => key);

        if (missingFields.length > 0) {
            toast.warning(
                `Veuillez remplir tous les champs obligatoires: ${missingFields.join(", ")}`,
                {
                    position: "top-center",
                    autoClose: 5000,
                }
            );
            return;
        }

        setIsGenerating(true);

        try {
            // Wait for any pending state updates to complete
            await new Promise(resolve => setTimeout(resolve, 100));

            // Get the current rendered HTML from the ref
            if (!cvRef?.current) {
                toast.error("L'email n'est pas encore chargé. Veuillez patienter quelques instants...", {
                    position: "top-center",
                    autoClose: 3000,
                });
                return;
            }

            toast.info("Génération du PDF en cours...", {
                position: "top-center",
                autoClose: 2000,
            });

            const HtmlCv = await ComponentToHtml({
                CV_Name: cvName,
                Composant: cvRef.current,
            });

            const res = await fetch("/api/Email/Creation", {
                method: "POST",
                body: JSON.stringify({ cv: HtmlCv }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                toast.error(
                    errorData.details || "Erreur lors de la génération du PDF. Veuillez réessayer.",
                    {
                        position: "top-center",
                        autoClose: 5000,
                    }
                );
                return;
            }

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);

            //  Crée un lien de téléchargement temporaire
            const link = document.createElement("a");
            link.href = url;
            link.download = `${cvName}.pdf`;
            document.body.appendChild(link);
            link.click();

            // Nettoyage
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            toast.success(`Email "${cvName}" téléchargé avec succès ! 🎉`, {
                position: "top-center",
                autoClose: 3000,
            });
        } catch (error) {
            console.error("Erreur lors du téléchargement:", error);
            toast.error(
                "Une erreur inattendue s'est produite. Veuillez vérifier votre connexion et réessayer.",
                {
                    position: "top-center",
                    autoClose: 5000,
                }
            );
        } finally {
            setIsGenerating(false);
        }
    };
    return (
        <div className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="w-full mx-auto px-4 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className=" p-2 rounded-lg">
                        <Edit3 className="w-6 h-6 text-gray-900" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Éditeur d'Email</h1>
                        <div className="flex items-center gap-2">
                            <p className="text-xs text-gray-500">Créez votre email parfait</p>
                            {isSaving && (
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <Save className="w-3 h-3 animate-pulse" />
                                    Sauvegarde...
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    <SwitchDemo state={CVBuildType} setter={(value) => setCVBuildType(value)} />
                    {/*CV Name*/}
                    <InputGroup className="flex-1 md:flex-initial">
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton className="hidden sm:block">Nom de l'email</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            value={cvName}
                            onChange={(e) => setcvName(e.target.value)}
                            placeholder="Nom de l'email"
                        />
                    </InputGroup>

                    <Button
                        onClick={handlePreview}
                        variant="outline"
                        className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2"
                    >
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">Prévisualiser</span>
                    </Button>

                    <Button
                        onClick={() => setDrawer(true)}
                        variant="outline"
                        className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2"
                    >
                        <FolderClosed className="w-4 h-4" />
                        <span className="hidden md:inline">Changer de Modèle</span>
                    </Button>

                    <Button
                        onClick={handleDownload}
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
                                <span className="hidden sm:inline">Télécharger PDF</span>
                            </>
                        )}
                    </Button>

                    <Button
                        onClick={() => setIsSignatureModalOpen(true)}
                        variant="outline"
                        className="px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2 border-green-200 hover:border-green-400 hover:bg-green-50"
                    >
                        <Mail className="w-4 h-4 text-green-600" />
                        <span className="hidden sm:inline text-green-600">Signature Email</span>
                    </Button>
                </div>
            </div>

            {/* Email Signature Modal */}
            <EmailSignatureModal
                open={isSignatureModalOpen}
                onOpenChange={setIsSignatureModalOpen}
            />
        </div>
    )
}
