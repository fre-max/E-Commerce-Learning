import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label_Aceter";
import PDFPreview from "@/components/ui/PDFPreview";
import { ApplicationDocument } from "@/lib/zustand/ApplicationDocumentStore";
import { motion, Reorder } from "framer-motion";
import {
    CheckCircle,
    Download,
    Eye,
    FileText,
    GripVertical,
    Loader2,
    Merge,
    RefreshCcw,
    X
} from "lucide-react";
import { useState } from "react";

interface MergeDocumentsModalProps {
    documents: ApplicationDocument[];
    jobTitle?: string;
    onMerge: (orderedDocuments: ApplicationDocument[], filename: string) => Promise<Blob>;
    onReplace: (mergedBlob: Blob, filename: string) => Promise<void>;
    onClose: () => void;
}

type ModalStep = 'configure' | 'result';

export default function MergeDocumentsModal({
    documents,
    jobTitle,
    onMerge,
    onReplace,
    onClose
}: MergeDocumentsModalProps) {
    const [step, setStep] = useState<ModalStep>('configure');
    const [orderedDocs, setOrderedDocs] = useState<ApplicationDocument[]>(documents);
    const [filename, setFilename] = useState(
        `Candidature_${jobTitle?.replace(/\s+/g, '_') || 'Documents'}_${new Date().toLocaleDateString('fr-FR').replace(/\//g, '-')}`
    );
    const [isMerging, setIsMerging] = useState(false);
    const [mergedBlob, setMergedBlob] = useState<Blob | null>(null);
    const [mergedBlobUrl, setMergedBlobUrl] = useState<string>("");
    const [showPreview, setShowPreview] = useState(false);

    const handleMerge = async () => {
        if (!filename.trim()) {
            alert("Veuillez entrer un nom de fichier");
            return;
        }

        setIsMerging(true);
        try {
            const blob = await onMerge(orderedDocs, filename.trim());
            setMergedBlob(blob);

            // Create URL for preview
            const url = URL.createObjectURL(blob);
            setMergedBlobUrl(url);

            setStep('result');
        } catch (error) {
            console.error("Merge error:", error);
        } finally {
            setIsMerging(false);
        }
    };

    const handleUseFile = async () => {
        if (!mergedBlob) return;

        setIsMerging(true);
        try {
            await onReplace(mergedBlob, filename);
            handleClose();
        } catch (error) {
            console.error("Replace error:", error);
            setIsMerging(false);
        }
    };

    const handleDownloadAndKeep = () => {
        if (!mergedBlob) return;

        const finalFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
        const url = URL.createObjectURL(mergedBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = finalFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        handleClose();
    };

    const handleClose = () => {
        if (mergedBlobUrl) {
            URL.revokeObjectURL(mergedBlobUrl);
        }
        onClose();
    };

    const handleBack = () => {
        if (mergedBlobUrl) {
            URL.revokeObjectURL(mergedBlobUrl);
        }
        setMergedBlob(null);
        setMergedBlobUrl("");
        setStep('configure');
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl max-h-[90vh] flex flex-col"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${step === 'result' ? 'bg-green-100' : 'bg-blue-100'}`}>
                                {step === 'result' ? (
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                ) : (
                                    <Merge className="w-6 h-6 text-blue-600" />
                                )}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">
                                    {step === 'result' ? 'Fusion réussie !' : 'Fusionner les documents'}
                                </h2>
                                <p className="text-sm text-gray-600">
                                    {step === 'result'
                                        ? `${orderedDocs.length} documents fusionnés`
                                        : `${orderedDocs.length} document${orderedDocs.length > 1 ? 's' : ''} à fusionner`
                                    }
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleClose}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            disabled={isMerging}
                        >
                            <X className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {step === 'configure' ? (
                            <>
                                {/* Filename input */}
                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold text-gray-700">
                                        Nom du fichier fusionné
                                    </Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={filename}
                                            onChange={(e) => setFilename(e.target.value)}
                                            placeholder="Nom du fichier"
                                            className="flex-1"
                                            disabled={isMerging}
                                        />
                                        <span className="flex items-center text-gray-500 font-medium">.pdf</span>
                                    </div>
                                </div>

                                {/* Documents list with reorder */}
                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold text-gray-700">
                                        Ordre des documents (glisser pour réorganiser)
                                    </Label>
                                    <Reorder.Group
                                        axis="y"
                                        values={orderedDocs}
                                        onReorder={setOrderedDocs}
                                        className="space-y-2"
                                    >
                                        {orderedDocs.map((doc, index) => (
                                            <Reorder.Item
                                                key={doc.id}
                                                value={doc}
                                                className="bg-gray-50 border border-gray-200 rounded-lg p-4 cursor-grab active:cursor-grabbing hover:border-blue-300 hover:bg-blue-50 transition-all"
                                                whileDrag={{ scale: 1.05, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <GripVertical className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm flex-shrink-0">
                                                        {index + 1}
                                                    </div>
                                                    <FileText className="w-5 h-5 text-gray-600 flex-shrink-0" />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 truncate">
                                                            {doc.fileName}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {doc.documentType} • {doc.fileSize}
                                                        </p>
                                                    </div>
                                                </div>
                                            </Reorder.Item>
                                        ))}
                                    </Reorder.Group>
                                </div>

                                {/* Info */}
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <p className="text-sm text-blue-900">
                                        <span className="font-semibold">💡 Astuce :</span> Les documents seront fusionnés dans l'ordre affiché. Glissez-déposez pour réorganiser.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Result screen */}
                                <div className="space-y-4">
                                    {/* Success message */}
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                                        <div className="flex items-start gap-4">
                                            <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-green-900 mb-2">
                                                    Fusion terminée avec succès !
                                                </h3>
                                                <div className="space-y-1 text-sm text-green-800">
                                                    <p>📄 {orderedDocs.length} documents fusionnés en 1 fichier</p>
                                                    <p>📦 Taille: {mergedBlob ? (mergedBlob.size / (1024 * 1024)).toFixed(2) : '0'} MB</p>
                                                    <p>📝 Nom: <span className="font-semibold">{filename}.pdf</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Preview button */}
                                    <Button
                                        onClick={() => setShowPreview(true)}
                                        variant="outline"
                                        className="w-full h-12 border-2 border-blue-300 hover:bg-blue-50 text-blue-700 font-semibold"
                                    >
                                        <Eye className="w-5 h-5 mr-2" />
                                        Aperçu du document fusionné
                                    </Button>

                                    {/* Info about next steps */}
                                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                        <p className="text-sm text-gray-700">
                                            <span className="font-semibold">Que voulez-vous faire ?</span>
                                        </p>
                                        <ul className="mt-2 space-y-1 text-sm text-gray-600">
                                            <li>✅ <span className="font-medium">Utiliser ce fichier</span> : Remplace tous les documents par le fichier fusionné</li>
                                            <li>⬇️ <span className="font-medium">Télécharger</span> : Télécharge le PDF et garde les documents originaux</li>
                                        </ul>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
                        {step === 'configure' ? (
                            <>
                                <Button
                                    variant="outline"
                                    onClick={handleClose}
                                    disabled={isMerging}
                                >
                                    Annuler
                                </Button>
                                <Button
                                    onClick={handleMerge}
                                    disabled={isMerging || !filename.trim()}
                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                    {isMerging ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Fusion en cours...
                                        </>
                                    ) : (
                                        <>
                                            <Merge className="w-4 h-4 mr-2" />
                                            Fusionner
                                        </>
                                    )}
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    variant="outline"
                                    onClick={handleBack}
                                    disabled={isMerging}
                                >
                                    <RefreshCcw className="w-4 h-4 mr-2" />
                                    Recommencer
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={handleDownloadAndKeep}
                                    disabled={isMerging}
                                    className="border-blue-300 text-blue-700 hover:bg-blue-50"
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Télécharger et garder
                                </Button>
                                <Button
                                    onClick={handleUseFile}
                                    disabled={isMerging}
                                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                                >
                                    {isMerging ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Remplacement...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Utiliser ce fichier
                                        </>
                                    )}
                                </Button>
                            </>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* PDF Preview */}
            {showPreview && mergedBlobUrl && (
                <PDFPreview
                    isOpen={showPreview}
                    onClose={() => setShowPreview(false)}
                    documentName={`${filename}.pdf`}
                    documentUrl={mergedBlobUrl}
                />
            )}
        </>
    );
}
