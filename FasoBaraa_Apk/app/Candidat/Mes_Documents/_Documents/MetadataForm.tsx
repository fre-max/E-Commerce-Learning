"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DocumentTemplate, MetadataField } from "@/lib/documentTemplates";
import { Calendar } from "lucide-react";

interface MetadataFormProps {
    template: DocumentTemplate;
    metadata: Record<string, any>;
    onChange: (metadata: Record<string, any>) => void;
}

/**
 * Formulaire dynamique basé sur le modèle de document sélectionné.
 */
export const MetadataForm = ({ template, metadata, onChange }: MetadataFormProps) => {
    const handleFieldChange = (fieldName: string, value: any) => {
        onChange({
            ...metadata,
            [fieldName]: value
        });
    };

    const renderField = (field: MetadataField) => {
        const value = metadata[field.name] || "";

        return (
            <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name} className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                </Label>

                {field.type === "select" ? (
                    <select
                        id={field.name}
                        value={value}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-900 appearance-none bg-no-repeat bg-[right_1.5rem_center]"
                        required={field.required}
                    >
                        <option value="">Sélectionnez...</option>
                        {field.options?.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                ) : field.type === "textarea" ? (
                    <textarea
                        id={field.name}
                        value={value}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-900 min-h-[120px]"
                        placeholder={field.placeholder}
                        required={field.required}
                    />
                ) : (
                    <div className="relative">
                        <Input
                            id={field.name}
                            type={field.type}
                            value={value}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                            className="bg-slate-50 border-slate-200 rounded-2xl h-14 pl-6 font-bold"
                            placeholder={field.placeholder}
                            required={field.required}
                        />
                        {field.type === "date" && (
                            <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 pointer-events-none" />
                        )}
                    </div>
                )}

                {field.helperText && (
                    <p className="text-[10px] text-slate-400 font-bold pl-1 italic">
                        {field.helperText}
                    </p>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-2">
                <div className="text-3xl">{template.icon}</div>
                <div>
                    <h4 className="font-black text-slate-900 leading-tight">Champs requis</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Veuillez compléter les informations ci-dessous</p>
                </div>
            </div>
            {template.metadataFields.map(renderField)}
        </div>
    );
};
