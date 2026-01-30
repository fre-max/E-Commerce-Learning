import { useLettre_PreConfig_General_Info } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/LettrePreConfigStore";
import { useMutationLettrePreConfig } from "@/app/Candidat/Lettre_Motivation/_Lettre/_Core/useMutationLettrePreConfig";
import { useProfileStore } from '@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { SwitchDemo } from '@/components/ui/Toogle';
import { ComponentToHtml } from '@/lib/utils/utils';
import { useApplicationStore } from '@/lib/zustand/ApplicationStore';
import { Download, Edit3, Eye, FolderClosed, Loader2, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export default function Header({ cvRef, isSaving, setDrawer }: { isSaving: boolean, cvRef: React.RefObject<HTMLDivElement | null> | null, setDrawer: (value: boolean) => void }) {
    // ✅ Nouveau système Pre-Config
    const { GeneralLettreInfo, GeneralLettreInfoChange } = useLettre_PreConfig_General_Info();
    const isPreConfigMode = GeneralLettreInfo.PreConfigUse && GeneralLettreInfo.CurrentUseEmplacement !== "null";
    const { mutate: saveToFirestore, isPendingSync } = useMutationLettrePreConfig() as any;

    const { UserPersonal_Info: ProfilePerso } = useProfileStore();
    const { setSelectedCVtypeBuild } = useApplicationStore();
    const [CVBuildType, setCVBuildType] = useState(GeneralLettreInfo.PreConfigUse)
    const [isGenerating, setIsGenerating] = useState(false);
    const [cvName, setcvName] = useState("Ma Lettre");

    useEffect(() => {
        if (CVBuildType !== GeneralLettreInfo.PreConfigUse) {
            GeneralLettreInfoChange({ PreConfigUse: CVBuildType });
        }
        // Mise à jour du type de build global pour les analytics ou autres composants
        setSelectedCVtypeBuild(CVBuildType ? "Pré-Configuré" : "Complete");
    }, [CVBuildType, GeneralLettreInfo.PreConfigUse, GeneralLettreInfoChange, setSelectedCVtypeBuild])

    const handlePreview = () => {
        if (!cvRef?.current) {
            toast.error("La lettre n'est pas encore chargée");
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
        // Validation des champs obligatoires (en utilisant les données du profil par défaut)
        const requiredFields = {
            nom: ProfilePerso.nom,
            prenom: ProfilePerso.prenom,
            email: ProfilePerso.email,
            telephone: ProfilePerso.telephone,
            adresse: ProfilePerso.adresse,
            profession: ProfilePerso.profession
        };

        const missingFields = Object.entries(requiredFields)
            .filter(([_, value]) => !value || String(value).trim() === "")
            .map(([key]) => key);

        if (missingFields.length > 0) {
            toast.warning(
                `Veuillez remplir vos informations personnelles dans votre profil : ${missingFields.join(", ")}`,
                {
                    position: "top-center",
                    autoClose: 5000,
                }
            );
            return;
        }

        setIsGenerating(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 100));

            if (!cvRef?.current) {
                toast.error("La lettre n'est pas encore chargée. Veuillez patienter...", {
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
                    errorData.details || "Erreur lors de la génération du PDF.",
                    {
                        position: "top-center",
                        autoClose: 5000,
                    }
                );
                return;
            }

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${cvName}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            toast.success(`Lettre "${cvName}" téléchargée avec succès ! 🎉`, {
                position: "top-center",
                autoClose: 3000,
            });
        } catch (error) {
            console.error("Erreur lors du téléchargement:", error);
            toast.error("Une erreur inattendue s'est produite.", {
                position: "top-center",
                autoClose: 5000,
            });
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
                        <h1 className="text-xl font-bold text-gray-900">
                            Éditeur de Lettre {isPreConfigMode && <span className="text-green-600">(Slot {GeneralLettreInfo.CurrentUseEmplacement})</span>}
                        </h1>
                        <div className="flex items-center gap-2">
                            <p className="text-xs text-gray-500">Créez votre lettre de motivation parfaite</p>
                            {isSaving && (
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <Save className="w-3 h-3 animate-pulse" />
                                    Sauvegarde locale...
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    <SwitchDemo state={CVBuildType} setter={(value) => setCVBuildType(value)} />

                    <InputGroup className="flex-1 md:flex-initial">
                        <InputGroupAddon align="inline-start">
                            <InputGroupButton className="hidden sm:block">Nom</InputGroupButton>
                        </InputGroupAddon>

                        <InputGroupInput
                            value={cvName}
                            onChange={(e) => setcvName(e.target.value)}
                            placeholder="Nom de la lettre"
                        />
                    </InputGroup>

                    {isPreConfigMode && (
                        <Button
                            onClick={() => saveToFirestore()}
                            disabled={isPendingSync}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 md:px-4 py-2 hover:shadow-lg transition flex items-center gap-2"
                        >
                            {isPendingSync ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            <span className="hidden sm:inline">Sauvegarder Cloud</span>
                        </Button>
                    )}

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
                        <span className="hidden md:inline">Style</span>
                    </Button>

                    <Button
                        onClick={handleDownload}
                        disabled={isGenerating}
                        className="px-3 md:px-4 py-2 text-white bg-violet-600 hover:bg-violet-700 rounded-lg hover:shadow-lg transition flex items-center gap-2 disabled:opacity-50"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="hidden sm:inline">Génération...</span>
                            </>
                        ) : (
                            <>
                                <Download className="w-4 h-4" />
                                <span className="hidden sm:inline">PDF</span>
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}
