"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    copyToClipboard,
    downloadSignature,
    EmailClient,
    emailClients,
    generateHTMLSignature,
    generatePlainTextSignature,
} from "@/lib/utils/emailSignatureExport";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { useProfileStore } from "@/lib/zustand/StoreContext";
import { Email_Templates } from "@/Template Store/Templete_Import";
import { Check, Copy, Download, Info } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import EmailClientCard from "./EmailClientCard";
import SignaturePreview from "./SignaturePreview";

interface EmailSignatureModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function EmailSignatureModal({
    open,
    onOpenChange,
}: EmailSignatureModalProps) {
    const { UserPersonal_Info } = useProfileStore();
    const [selectedClient, setSelectedClient] = useState<EmailClient>("gmail");
    const [htmlSignature, setHtmlSignature] = useState("");
    const [textSignature, setTextSignature] = useState("");
    const [copied, setCopied] = useState(false);
    const pathname = usePathname();
    const id = pathname.split("/").pop();

    const { sender, recipient, content } = useEmailStore();
    const [TemplateComponent, setTemplateComponent] = useState<React.ComponentType<any> | null>(null);

    useEffect(() => {
        const loadTemplate = async () => {
            const templateConfig = Email_Templates.find((t) => t.nom === id);
            if (templateConfig) {
                const mod = await templateConfig.adress();
                setTemplateComponent(() => mod.default);
            } else {
                // Fallback
                const mod = await import("@/Template Store/Email_Templates/Mail_1");
                setTemplateComponent(() => mod.default);
            }
        };
        loadTemplate();
    }, [id]);

    // Générer les signatures quand la modal s'ouvre
    useEffect(() => {
        const generateSignatures = async () => {
            if (open && TemplateComponent) {
                const getVal = (field: any) => field?.value || "";
                const photoValue = UserPersonal_Info.photoProfil?.value;

                const senderData = {
                    prenom: getVal(UserPersonal_Info.prenom),
                    nom: getVal(UserPersonal_Info.nom),
                    email: getVal(UserPersonal_Info.email),
                    telephone: getVal(UserPersonal_Info.telephone),
                    adresse: getVal(UserPersonal_Info.adresse),
                    profession: getVal(UserPersonal_Info.profession),
                    photoProfil: photoValue
                        ? typeof photoValue === "string"
                            ? photoValue
                            : URL.createObjectURL(photoValue as Blob)
                        : undefined,
                };

                // Utiliser le TemplateComponent chargé pour générer le HTML
                const html = await generateHTMLSignature(
                    <TemplateComponent
                        sender={sender}
                        recipient={recipient}
                        content={content}
                    />
                );

                setHtmlSignature(html);
                setTextSignature(generatePlainTextSignature(senderData));
            }
        };

        generateSignatures();
    }, [open, TemplateComponent, sender, recipient, content, UserPersonal_Info]);

    const handleCopy = async () => {
        const signatureToUse =
            selectedClient === "other" ? textSignature : htmlSignature;
        const success = await copyToClipboard(signatureToUse);

        if (success) {
            setCopied(true);
            toast.success("Signature copiée dans le presse-papiers !", {
                position: "top-center",
                autoClose: 2000,
            });
            setTimeout(() => setCopied(false), 2000);
        } else {
            toast.error("Erreur lors de la copie", {
                position: "top-center",
                autoClose: 3000,
            });
        }
    };

    const handleDownload = () => {
        const filename = `signature_${UserPersonal_Info.nom || "email"}.html`;
        downloadSignature(htmlSignature, filename);
        toast.success("Signature téléchargée !", {
            position: "top-center",
            autoClose: 2000,
        });
    };

    const clientInfo = emailClients[selectedClient];
    const clients: EmailClient[] = [
        "gmail",
        "outlook",
        "apple",
        "thunderbird",
        "yahoo",
        "other",
    ];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                        <span>✍️</span>
                        Télécharger votre signature email
                    </DialogTitle>
                    <DialogDescription>
                        Choisissez votre client email et suivez les instructions pour
                        installer votre signature professionnelle
                    </DialogDescription>
                </DialogHeader>

                {!TemplateComponent ? (
                    <div className="flex items-center justify-center p-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        <span className="ml-3 text-gray-600">Chargement du modèle...</span>
                    </div>
                ) : (
                    <div className="space-y-6 mt-4">
                        {/* Sélection du client email */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                1. Sélectionnez votre client email
                            </h3>
                            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                                {clients.map((client) => (
                                    <EmailClientCard
                                        key={client}
                                        client={client}
                                        selected={selectedClient === client}
                                        onClick={() => setSelectedClient(client)}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Prévisualisation */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                2. Prévisualisez votre signature
                            </h3>
                            <SignaturePreview
                                sender={{
                                    prenom: UserPersonal_Info.prenom?.value || "",
                                    nom: UserPersonal_Info.nom?.value || "",
                                    email: UserPersonal_Info.email?.value || "",
                                    telephone: UserPersonal_Info.telephone?.value || "",
                                    adresse: UserPersonal_Info.adresse?.value || "",
                                    profession: UserPersonal_Info.profession?.value || "",
                                    photoProfil: (() => {
                                        const pVal = UserPersonal_Info.photoProfil?.value;
                                        if (!pVal) return undefined;
                                        if (typeof pVal === "string") return pVal;
                                        return URL.createObjectURL(pVal as Blob);
                                    })(),
                                }}
                                htmlSignature={htmlSignature}
                            />
                        </div>

                        {/* Actions */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                3. {clientInfo.method === "copy" ? "Copiez" : "Téléchargez"} la
                                signature
                            </h3>
                            <div className="flex gap-3">
                                {clientInfo.method === "copy" ? (
                                    <Button
                                        onClick={handleCopy}
                                        className="flex-1 h-12 text-base"
                                        disabled={copied}
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-5 h-5 mr-2" />
                                                Copié !
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-5 h-5 mr-2" />
                                                Copier la signature
                                            </>
                                        )}
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={handleDownload}
                                        className="flex-1 h-12 text-base"
                                    >
                                        <Download className="w-5 h-5 mr-2" />
                                        Télécharger la signature
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Instructions */}
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                            <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                                <div>
                                    <h4 className="font-semibold text-blue-900 mb-2">
                                        Instructions pour {clientInfo.name}
                                    </h4>
                                    <ol className="space-y-2 text-sm text-blue-800">
                                        {clientInfo.instructions.map((instruction, index) => (
                                            <li key={index} className="flex gap-2">
                                                <span className="font-semibold">{index + 1}.</span>
                                                <span>{instruction}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </div>

                        {/* Note */}
                        <div className="text-xs text-gray-500 text-center border-t pt-4">
                            💡 Astuce : Vous pouvez modifier votre signature à tout moment en
                            revenant sur cette page
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}

