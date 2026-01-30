"use client";

import {
    Bold,
    Italic,
    Monitor,
    Redo,
    Save,
    Send,
    Smartphone,
    Sparkles,
    Underline,
    Undo,
    X
} from "lucide-react";
import { useEffect, useState } from "react";
import { editorBlocks } from "./_Core/Constant";
import { useEmail_PreConfig_General_Info, useEmailPreConfig_1, useEmailPreConfig_2, useEmailPreConfig_3 } from "./_Core/EmailPreConfigStore";
import { useEmailStore } from "./_Core/useEmailStore";

/**
 * Éditeur d'email plein écran.
 * Gère la prévisualisation (desktop/mobile), les variables et les styles.
 */
export const EmailEditor = () => {
    const {
        selectedTemplate: template,
        setShowEditor,
        setSelectedTemplate,
        previewMode,
        setPreviewMode,
        editorTab,
        setEditorTab
    } = useEmailStore();

    // ✅ Gestion des emplacements pré-configurés
    const { GeneralEmailInfo } = useEmail_PreConfig_General_Info();
    const emailStore1 = useEmailPreConfig_1();
    const emailStore2 = useEmailPreConfig_2();
    const emailStore3 = useEmailPreConfig_3();

    const activeSlot = GeneralEmailInfo.CurrentUseEmplacement === "1" ? emailStore1
        : GeneralEmailInfo.CurrentUseEmplacement === "2" ? emailStore2
            : GeneralEmailInfo.CurrentUseEmplacement === "3" ? emailStore3
                : null;

    // État local pour le contenu pour éviter trop de re-renders du store pendant la frappe
    // mais synchronisé avec le store
    const [localSubject, setLocalSubject] = useState("");
    const [localBody, setLocalBody] = useState("");

    useEffect(() => {
        if (activeSlot) {
            setLocalSubject(activeSlot.Email.data.subject || `Candidature : ${template?.title}`);
            setLocalBody(activeSlot.Email.data.body || template?.preview || "");
        } else if (template) {
            setLocalSubject(`Candidature : ${template.title}`);
            setLocalBody(template.preview);
        }
    }, [activeSlot, template]);

    if (!template) return null;

    const handleClose = () => {
        setShowEditor(false);
        setSelectedTemplate(null);
    };

    return (
        <div className="fixed inset-0 bg-slate-900 z-60 flex flex-col overflow-hidden">
            {/* Toolbar Supérieure */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
                    >
                        <X className="w-5 h-5 text-slate-600" />
                    </button>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 line-clamp-1">
                            {template.title}
                        </h2>
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                            <span className="flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                Sauvegardé
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Historique */}
                    <div className="hidden lg:flex items-center gap-1 border-r border-slate-200 pr-3 mr-3">
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600">
                            <Undo className="w-5 h-5" />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600">
                            <Redo className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Mode Vue */}
                    <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
                        <button
                            onClick={() => setPreviewMode("desktop")}
                            className={`p-2 rounded-lg transition-all ${previewMode === "desktop"
                                ? "bg-white shadow-sm text-blue-600"
                                : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            <Monitor className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setPreviewMode("mobile")}
                            className={`p-2 rounded-lg transition-all ${previewMode === "mobile"
                                ? "bg-white shadow-sm text-blue-600"
                                : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            <Smartphone className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Actions */}
                    <button className="hidden sm:flex px-4 py-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-bold text-sm items-center gap-2 border border-slate-200">
                        <Save className="w-4 h-4" />
                        Brouillon
                    </button>
                    <button className="px-5 py-2.5 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Envoyer
                    </button>
                </div>
            </div>

            {/* Zone Principale de l'Éditeur */}
            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar Gauche - Blocs & Assistant */}
                <div className="hidden md:block w-72 bg-white border-r border-slate-200 overflow-y-auto">
                    <div className="p-5">
                        <h3 className="text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-[0.2em]">
                            Blocs de contenu
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                            {editorBlocks.map((block) => (
                                <button
                                    key={block.id}
                                    className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all group gap-2"
                                >
                                    <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <block.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 group-hover:text-blue-700 uppercase tracking-wider">{block.name}</span>
                                </button>
                            ))}
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <div className="bg-linear-to-br from-purple-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg shadow-purple-500/20 relative overflow-hidden group">
                                <Sparkles className="absolute -right-4 -top-4 w-24 h-24 text-white/10 group-hover:rotate-12 transition-transform duration-700" />
                                <div className="relative z-10">
                                    <h4 className="font-bold text-lg mb-1 flex items-center gap-2">
                                        Assistant IA
                                    </h4>
                                    <p className="text-xs text-purple-100 opacity-90 mb-4 leading-relaxed">
                                        Laissez l'IA optimiser votre texte pour maximiser vos chances de réponse.
                                    </p>
                                    <button className="w-full py-2.5 bg-white text-purple-700 rounded-xl text-xs font-bold hover:bg-purple-50 transition-colors shadow-sm">
                                        Améliorer le texte
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Zone de Travail (Canvas) */}
                <div className="flex-1 bg-slate-100 overflow-y-auto p-4 md:p-12 lg:p-16 flex justify-center">
                    <div
                        className={`w-full bg-white shadow-2xl transition-all duration-500 flex flex-col ${previewMode === "mobile" ? "max-w-[375px] rounded-[40px] border-8 border-slate-900" : "max-w-4xl rounded-xl"
                            }`}
                        style={{ height: previewMode === "mobile" ? "760px" : "fit-content" }}
                    >
                        {/* Header Email */}
                        <div className="p-6 md:p-8 bg-slate-50/80 border-b border-slate-200">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase w-12">Objet</span>
                                    <input
                                        type="text"
                                        value={localSubject}
                                        onChange={(e) => {
                                            setLocalSubject(e.target.value);
                                            activeSlot?.ChangeEmailState({ subject: e.target.value });
                                        }}
                                        className="flex-1 bg-transparent border-none p-0 font-bold text-slate-800 focus:ring-0 placeholder:text-slate-300"
                                    />
                                </div>
                                <div className="h-px bg-slate-200"></div>
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase w-12">À</span>
                                    <input
                                        type="email"
                                        placeholder="recruteur@entreprise.com"
                                        className="flex-1 bg-transparent border-none p-0 text-sm font-medium text-slate-600 focus:ring-0"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Corps du message */}
                        <div className="flex-1 p-6 md:p-12 overflow-y-auto custom-scrollbar">
                            <div className="prose prose-slate max-w-none">
                                <div
                                    className="whitespace-pre-line text-slate-700 leading-relaxed outline-none focus:ring-0"
                                    contentEditable
                                    onBlur={(e) => {
                                        const newBody = e.currentTarget.innerText;
                                        setLocalBody(newBody);
                                        activeSlot?.ChangeEmailState({ body: newBody });
                                    }}
                                    spellCheck="false"
                                >
                                    {localBody}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Droite - Paramètres & Style */}
                <div className="hidden lg:block w-80 bg-white border-l border-slate-200 overflow-y-auto">
                    <div className="flex items-center border-b border-slate-200">
                        {["content", "style", "settings"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setEditorTab(tab as any)}
                                className={`flex-1 py-4 text-[10px] font-bold uppercase tracking-wider transition-all relative ${editorTab === tab ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                                    }`}
                            >
                                {tab === "content" ? "Variables" : tab === "style" ? "Design" : "Options"}
                                {editorTab === tab && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="p-6">
                        {editorTab === "content" && (
                            <div className="space-y-6">
                                <h4 className="text-[11px] font-bold text-slate-900 border-l-2 border-blue-600 pl-3">Variables Personnalisées</h4>
                                <div className="space-y-4">
                                    {[
                                        { label: "Nom du Recruteur", placeholder: "ex: M. Koffi", var: "[Nom Recruteur]" },
                                        { label: "Nom de l'Entreprise", placeholder: "ex: Faso Tech", var: "[Entreprise]" },
                                        { label: "Poste Visé", placeholder: "ex: Développeur React", var: "[Poste]" },
                                        { label: "Votre Ville", placeholder: "ex: Ouagadougou", var: "[Ville]" }
                                    ].map((variable, idx) => {
                                        const varKey = variable.var.replace("[", "").replace("]", "");
                                        const value = activeSlot?.Email.data.variables?.[varKey] || "";

                                        return (
                                            <div key={idx} className="group">
                                                <label className="text-[10px] font-bold text-slate-500 block mb-1.5 uppercase transition-colors group-focus-within:text-blue-600">
                                                    {variable.label}
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder={variable.var}
                                                    value={value}
                                                    onChange={(e) => {
                                                        const newVars = { ...(activeSlot?.Email.data.variables || {}), [varKey]: e.target.value };
                                                        activeSlot?.ChangeEmailState({ variables: newVars });
                                                    }}
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {editorTab === "style" && (
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Typographie</label>
                                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                                        <option>Inter (Sans-serif)</option>
                                        <option>Playfair Display (Serif)</option>
                                        <option>Roboto</option>
                                    </select>
                                    <div className="flex gap-2">
                                        <button className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"><Bold className="w-4 h-4 mx-auto" /></button>
                                        <button className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"><Italic className="w-4 h-4 mx-auto" /></button>
                                        <button className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"><Underline className="w-4 h-4 mx-auto" /></button>
                                    </div>
                                </div>
                                <div className="space-y-4 pt-6 border-t border-slate-100">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Couleurs</label>
                                    <div className="flex items-center gap-3">
                                        <input type="color" defaultValue="#3b82f6" className="w-10 h-10 rounded-lg border-none cursor-pointer p-0" />
                                        <span className="text-xs font-mono text-slate-500 font-bold uppercase">#3b82f6</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {editorTab === "settings" && (
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-blue-50/50 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500" />
                                        <span className="text-xs font-bold text-slate-700">Tracking d'ouverture</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-blue-50/50 transition-colors">
                                        <input type="checkbox" className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500" />
                                        <span className="text-xs font-bold text-slate-700">Accusé de réception</span>
                                    </label>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div >
    );
};
