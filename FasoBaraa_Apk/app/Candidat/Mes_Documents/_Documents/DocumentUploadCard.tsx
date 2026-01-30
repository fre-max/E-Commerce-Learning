"use client";

import { DocumentTemplate } from "@/lib/documentTemplates";
import { CheckCircle, FileText, Upload } from "lucide-react";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useDocumentStore } from "./_Core/useDocumentStore";

interface DocumentUploadCardProps {
    template: DocumentTemplate;
    onFileSelect: (template: DocumentTemplate, file: File) => void;
}

/**
 * Carte de sélection de fichier basée sur un modèle de document.
 */
export const DocumentUploadCard = ({ template, onFileSelect }: DocumentUploadCardProps) => {
    const { documents } = useDocumentStore();

    const existingDoc = documents.find(d => d.templateId === template.id && d.category === template.category);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            onFileSelect(template, acceptedFiles[0]);
        }
    }, [template, onFileSelect]);

    const acceptedFormats = template.acceptedFormats?.reduce((acc, format) => {
        const mimeTypes: Record<string, string> = {
            'pdf': 'application/pdf',
            'jpg': 'image/jpeg',
            'jpeg': 'image/jpeg',
            'png': 'image/png',
            'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        };
        const mimeType = mimeTypes[format.toLowerCase()];
        if (mimeType) {
            acc[mimeType] = [`.${format.toLowerCase()}`];
        }
        return acc;
    }, {} as Record<string, string[]>) || { 'application/pdf': ['.pdf'] };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: acceptedFormats,
        maxFiles: 1,
        multiple: false
    });

    return (
        <div
            {...getRootProps()}
            className={`group relative border-2 rounded-2xl p-5 transition-all cursor-pointer ${existingDoc
                    ? "border-green-500 bg-green-50/30"
                    : isDragActive
                        ? "border-blue-500 bg-blue-50 border-dashed scale-[1.02]"
                        : "border-slate-100 hover:border-blue-200 hover:bg-slate-50 border-dashed"
                }`}
        >
            <input {...getInputProps()} />

            <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${existingDoc ? "bg-green-100 text-green-600" : "bg-slate-50 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600"
                    }`}>
                    {template.icon || <FileText className="w-6 h-6" />}
                </div>

                <div className="flex-1 min-w-0 pr-6">
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                        {template.name}
                        {template.required && (
                            <span className="text-[10px] px-2 py-0.5 bg-red-100 text-red-600 rounded-full font-black uppercase tracking-tighter">
                                Requis
                            </span>
                        )}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium mt-1 leading-tight line-clamp-2">
                        {template.description || "Cliquez ou glissez pour ajouter ce document."}
                    </p>

                    <div className="mt-4 flex items-center gap-2">
                        {existingDoc ? (
                            <div className="flex items-center gap-1.5 text-green-600 font-bold text-[10px] uppercase">
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>{existingDoc.name}</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1.5 text-blue-600 font-bold text-[10px] uppercase">
                                <Upload className="w-3.5 h-3.5" />
                                <span>{isDragActive ? "Lâchez ici" : "Ajouter le fichier"}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {existingDoc && (
                <div className="absolute top-5 right-5">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
            )}
        </div>
    );
};
