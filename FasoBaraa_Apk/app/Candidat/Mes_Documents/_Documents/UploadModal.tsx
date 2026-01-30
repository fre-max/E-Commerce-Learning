"use client";

import { Button } from '@/components/ui/button';
import { getCategoryDisplayName, suggestCategory, type DocumentCategory } from '@/lib/ai/suggestCategory';
import { db } from '@/lib/db';
import { DocumentTemplate, getTemplatesByCategory } from '@/lib/documentTemplates';
import { compressPDF } from '@/lib/utils/pdfCompression';
import { CheckCircle, Plus, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';
import { useDocumentStore } from './_Core/useDocumentStore';
import { useMutationDocuments } from './_Core/useMutationDocuments';
import { DocumentUploadCard } from './DocumentUploadCard';
import { MetadataForm } from './MetadataForm';

interface UploadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Modale permettant d'ajouter un nouveau document (modèle prédéfini ou personnalisé).
 */
export const UploadModal = ({ isOpen, onClose }: UploadModalProps) => {
    const {
        activeCategory,
        addDocument,
        canAddDocument,
        getRemainingStorage
    } = useDocumentStore();

    const mutation = useMutationDocuments();
    const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [metadata, setMetadata] = useState<Record<string, any>>({});
    const [isCustomMode, setIsCustomMode] = useState(false);
    const [customDocName, setCustomDocName] = useState("");
    const [isUploading, setIsUploading] = useState(false);
    const [compressBeforeUpload, setCompressBeforeUpload] = useState(false);

    // États pour la suggestion de catégorie
    const [suggestedCategory, setSuggestedCategory] = useState<DocumentCategory | null>(null);
    const [categoryConfirmed, setCategoryConfirmed] = useState(false);

    if (!isOpen) return null;

    const templates = getTemplatesByCategory(activeCategory);

    const handleFileSelect = (template: DocumentTemplate, file: File) => {
        setSelectedTemplate(template);
        setSelectedFile(file);
        setMetadata({});
        setIsCustomMode(false);
    };

    const handleCustomFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type === "application/pdf") {
            setSelectedFile(file);
            setCustomDocName(file.name.replace('.pdf', ''));

            // Suggérer une catégorie basée sur le nom du fichier
            const suggested = suggestCategory(file.name);
            if (suggested) {
                setSuggestedCategory(suggested);
                setCategoryConfirmed(false);
                toast.info(`Catégorie suggérée : ${getCategoryDisplayName(suggested)}`);
            }
        } else {
            toast.warning("Veuillez sélectionner un fichier PDF");
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            toast.warning("Veuillez sélectionner un fichier");
            return;
        }

        const fileSizeMB = selectedFile.size / (1024 * 1024);
        if (!canAddDocument(selectedFile.size)) {
            toast.error(`Espace insuffisant ! (${fileSizeMB.toFixed(2)} MB demandé)`);
            return;
        }

        if (!isCustomMode && selectedTemplate) {
            const missingFields = selectedTemplate.metadataFields
                .filter(field => field.required && !metadata[field.name]);

            if (missingFields.length > 0) {
                toast.warning(`Champs requis : ${missingFields.map(f => f.label).join(', ')}`);
                return;
            }
        }

        setIsUploading(true);
        try {
            let fileToUpload = selectedFile;

            if (compressBeforeUpload) {
                toast.info("Compression en cours...");
                const compressionResult = await compressPDF(selectedFile);
                if (compressionResult.compressed) {
                    fileToUpload = compressionResult.file;
                    toast.success("Compression réussie !");
                }
            }

            const formData = new FormData();
            formData.append("file", fileToUpload);

            const response = await fetch("/api/Document", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Échec de l'upload cloud");

            const data = await response.json();
            const docId = Date.now();

            // Cache local dans IndexedDB
            await db.documents.put({
                id: docId,
                file: selectedFile
            });

            const newDoc = {
                id: docId,
                name: isCustomMode ? `${customDocName}.pdf` : selectedFile.name,
                type: "PDF" as any,
                size: `${(fileToUpload.size / (1024 * 1024)).toFixed(1)} MB`,
                date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
                verified: false,
                category: (isCustomMode && suggestedCategory) ? suggestedCategory : activeCategory,
                templateId: isCustomMode ? undefined : selectedTemplate?.id,
                metadata: isCustomMode ? { customName: customDocName } : metadata,
                url: data.url,
                key: data.key
            };

            addDocument(newDoc);

            // ✅ Synchronisation explicite avec Firestore
            mutation.mutate();

            toast.success("Document ajouté avec succès");
            handleClose();
        } catch (error) {
            console.error("Upload error:", error);
            toast.error("Une erreur est survenue lors de l'upload");
        } finally {
            setIsUploading(false);
        }
    };

    const handleClose = () => {
        setSelectedTemplate(null);
        setSelectedFile(null);
        setMetadata({});
        setIsCustomMode(false);
        setCustomDocName("");
        onClose();
    };

    return (
        <div className='fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[100] p-4 scale-in-center'>
            <div className='bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden'>
                {/* Header */}
                <div className="flex items-center justify-between p-8 border-b border-slate-100">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 leading-tight">
                            {isCustomMode ? "Document Libre" : selectedTemplate ? selectedTemplate.name : "Nouveau Document"}
                        </h2>
                        <p className="text-slate-500 font-medium text-sm mt-1">
                            {selectedTemplate ? "Informations du document" : "Sélectionnez un type de document"}
                        </p>
                    </div>
                    <button onClick={handleClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
                        <X className="w-6 h-6 text-slate-400" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                    {!selectedTemplate && !isCustomMode ? (
                        <div className="space-y-8">

                            <div>
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Modèles attendus</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {templates.map((template) => (
                                        <DocumentUploadCard
                                            key={template.id}
                                            template={template}
                                            onFileSelect={handleFileSelect}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Action rapide</h3>
                                <button
                                    onClick={() => setIsCustomMode(true)}
                                    className="w-full flex items-center justify-center gap-3 p-6 border-2 border-dashed border-slate-200 rounded-[2rem] hover:border-blue-400 hover:bg-blue-50/50 transition-all text-slate-600 hover:text-blue-600 group"
                                >
                                    <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
                                    <span className="font-black uppercase text-xs tracking-wider">Ajouter un document personnalisé</span>
                                </button>
                            </div>
                        </div>
                    ) : isCustomMode ? (
                        <SpecialDocView
                            selectedFile={selectedFile}
                            setSelectedFile={setSelectedFile}
                            customDocName={customDocName}
                            setCustomDocName={setCustomDocName}
                            handleCustomFileSelect={handleCustomFileSelect}
                            suggestedCategory={suggestedCategory}
                            categoryConfirmed={categoryConfirmed}
                            setSuggestedCategory={setSuggestedCategory}
                            setCategoryConfirmed={setCategoryConfirmed}
                        />
                    ) : (
                        <MetadataView
                            selectedFile={selectedFile}
                            selectedTemplate={selectedTemplate}
                            metadata={metadata}
                            setMetadata={setMetadata}
                        />
                    )}
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-8 border-t border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-4">
                        {(selectedTemplate || isCustomMode) && (
                            <button
                                onClick={() => { setSelectedTemplate(null); setIsCustomMode(false); }}
                                className="text-slate-400 hover:text-slate-900 font-bold text-xs uppercase tracking-widest transition-colors"
                            >
                                ← Retour
                            </button>
                        )}
                        {selectedFile && (
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${compressBeforeUpload ? 'bg-blue-600 border-blue-600' : 'border-slate-300 group-hover:border-blue-400'}`}>
                                    {compressBeforeUpload && <Plus className="w-3 h-3 text-white rotate-45" />}
                                    <input type="checkbox" className="hidden" checked={compressBeforeUpload} onChange={e => setCompressBeforeUpload(e.target.checked)} />
                                </div>
                                <span className="text-xs font-bold text-slate-600">Compresser le PDF</span>
                            </label>
                        )}
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto">
                        <Button onClick={handleClose} variant="ghost" className="font-bold text-xs uppercase tracking-widest">Annuler</Button>
                        {(selectedFile && (selectedTemplate || isCustomMode)) && (
                            <Button
                                onClick={handleUpload}
                                disabled={isUploading || mutation.isPending}
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-8 py-6 font-bold shadow-xl shadow-blue-500/20"
                            >
                                {isUploading || mutation.isPending ? "Envoi..." : "Enregistrer le document"}
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const SpecialDocView = ({ selectedFile, setSelectedFile, customDocName, setCustomDocName, handleCustomFileSelect, suggestedCategory, categoryConfirmed, setSuggestedCategory, setCategoryConfirmed }: any) => {
    const onDrop = (acceptedFiles: File[]) => {
        if (acceptedFiles[0]) {
            setSelectedFile(acceptedFiles[0]);
            setCustomDocName(acceptedFiles[0].name.replace('.pdf', ''));

            // Suggérer une catégorie basée sur le nom du fichier
            const suggested = suggestCategory(acceptedFiles[0].name);
            if (suggested) {
                setSuggestedCategory(suggested);
                setCategoryConfirmed(false);
                toast.info(`Catégorie suggérée : ${getCategoryDisplayName(suggested)}`);
            }
        }
    };
    const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1 });

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            {!selectedFile ? (
                <div {...getRootProps()} className="border-4 border-dashed border-slate-100 rounded-[2.5rem] p-16 text-center hover:border-blue-200 hover:bg-blue-50/30 transition-all group cursor-pointer">
                    <Upload className="w-16 h-16 mx-auto text-slate-200 mb-6 group-hover:scale-110 group-hover:text-blue-300 transition-all duration-500" />
                    <h3 className="text-lg font-black text-slate-800 mb-2">Glissez votre PDF ici</h3>
                    <p className="text-slate-400 font-medium text-sm mb-6">Ou cliquez pour parcourir vos fichiers</p>
                    <input {...getInputProps()} />
                    <Button variant="outline" className="rounded-xl font-bold">Sélectionner un fichier</Button>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 flex items-center gap-4">
                        <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600">
                            <Upload className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                            <p className="font-bold text-slate-900 truncate">{selectedFile.name}</p>
                            <p className="text-xs text-slate-500 font-medium">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                        <button onClick={() => setSelectedFile(null)} className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition-all"><X className="w-5 h-5" /></button>
                    </div>

                    {/* UI de suggestion de catégorie */}
                    {suggestedCategory && !categoryConfirmed && (
                        <div className="bg-linear-to-r from-blue-50 to-indigo-50 p-5 rounded-2xl border-2 border-blue-200 shadow-sm">
                            <div className="flex items-start gap-3 mb-4">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <CheckCircle className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-black text-blue-900 uppercase tracking-wide mb-1">
                                        📂 Catégorie suggérée
                                    </p>
                                    <p className="text-lg font-bold text-blue-700">
                                        {getCategoryDisplayName(suggestedCategory)}
                                    </p>
                                    <p className="text-xs text-blue-600 mt-1 font-medium">
                                        Basée sur l'analyse du nom de fichier
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Button
                                    onClick={() => setCategoryConfirmed(true)}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20"
                                >
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Confirmer
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSuggestedCategory(null);
                                        setCategoryConfirmed(false);
                                    }}
                                    className="flex-1 border-blue-200 text-blue-700 hover:bg-blue-50 rounded-xl font-bold"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Modifier
                                </Button>
                            </div>
                        </div>
                    )}

                    {categoryConfirmed && suggestedCategory && (
                        <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <p className="text-sm font-bold text-green-900">
                                Catégorie confirmée : {getCategoryDisplayName(suggestedCategory)}
                            </p>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Nom du document</label>
                        <input
                            type="text"
                            value={customDocName}
                            onChange={(e) => setCustomDocName(e.target.value)}
                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-900"
                            placeholder="Ex: Mon Contrat de Bail"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

const MetadataView = ({ selectedFile, selectedTemplate, metadata, setMetadata }: any) => (
    <div className="max-w-2xl mx-auto space-y-8">
        <div className="bg-blue-600 rounded-2xl p-6 text-white flex items-center gap-4 shadow-xl shadow-blue-500/20">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{selectedFile?.name}</p>
                <p className="text-xs text-blue-100 font-medium">{(selectedFile?.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
        </div>
        {selectedTemplate && (
            <MetadataForm
                template={selectedTemplate}
                metadata={metadata}
                onChange={setMetadata}
            />
        )}
    </div>
);
