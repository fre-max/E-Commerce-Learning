"use client";

import { motion } from "framer-motion";
import { Edit, Mail, Plus, Send } from "lucide-react";
import { Inter, Playfair_Display } from "next/font/google";
import { EmailEditor } from "./_Email/EmailEditor";
import { EmailFeaturesGrid } from "./_Email/EmailFeaturesGrid";
import { TemplateGallery } from "./_Email/TemplateGallery";
import { TemplatePreviewModal } from "./_Email/TemplatePreviewModal";
import { useEmail_PreConfig_General_Info, useEmailPreConfig_1, useEmailPreConfig_2, useEmailPreConfig_3 } from "./_Email/_Core/EmailPreConfigStore";
import { useEmailStore } from "./_Email/_Core/useEmailStore";
import { useSyncEmailPreConfig } from "./_Email/_Core/useSyncEmailPreConfig";

// Fonts
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

/**
 * Page Email Professionnel - Style Landaa.io
 */
const EmailCreatorPage = () => {
    const { showEditor, setShowEditor, selectedTemplate } = useEmailStore();

    useSyncEmailPreConfig();

    const { GeneralEmailInfo, GeneralEmailInfoChange } = useEmail_PreConfig_General_Info();
    const email1 = useEmailPreConfig_1();
    const email2 = useEmailPreConfig_2();
    const email3 = useEmailPreConfig_3();

    const slots = [
        { id: "1", store: email1, name: "Email 1", label: "Candidature" },
        { id: "2", store: email2, name: "Email 2", label: "Réponse Offre" },
        { id: "3", store: email3, name: "Email 3", label: "Relance" },
    ];

    return (
        <div className={`min-h-screen w-full bg-[#FAFAF9] text-slate-900 ${inter.variable} ${playfair.variable} font-sans`}>

            {/* 1. Header Minimaliste */}
            <nav className="sticky top-0 z-50 bg-[#FAFAF9]/80 backdrop-blur-md border-b border-stone-200">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                            <Mail className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-lg text-slate-800">Mon Email Pro</span>
                    </div>
                    <button
                        onClick={() => setShowEditor(true)}
                        className="flex items-center gap-2 px-5 py-2 bg-slate-900 text-white rounded-full font-medium transition-all shadow-sm hover:bg-slate-800"
                    >
                        <Plus className="w-4 h-4" />
                        Nouveau Message
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 pt-20 pb-24">

                {/* 2. Hero Section */}
                <section className="text-center md:text-left md:flex items-center justify-between mb-24">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
                            <Send className="w-3 h-3" />
                            Optimisation de Candidature
                        </div>
                        <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                            L'art de la candidature <br />
                            <span className="italic text-slate-500">par email.</span>
                        </h1>
                        <p className="text-xl text-slate-600 font-light leading-relaxed mb-8">
                            Le premier contact est souvent le dernier. Assurez-vous d'être lu et répondu avec nos modèles professionnels.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowEditor(true)}
                                className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all"
                            >
                                Rédiger un email
                            </button>
                        </div>
                    </div>

                    {/* Visual Abstract */}
                    <div className="hidden md:flex w-96 h-96 bg-white rounded-[3rem] border border-stone-200 shadow-xl items-center justify-center relative rotate-3 hover:rotate-0 transition-all duration-500">
                        <div className="absolute top-8 left-8 right-8 h-4 bg-stone-100 rounded-full" />
                        <div className="absolute top-16 left-8 right-24 h-4 bg-stone-100 rounded-full w-2/3" />
                        <Mail className="w-32 h-32 text-slate-200" />
                        <div className="absolute bottom-8 right-8 bg-blue-500 text-white p-4 rounded-2xl shadow-lg">
                            <Send className="w-6 h-6" />
                        </div>
                    </div>
                </section>

                {/* 3. Features Grid */}
                <EmailFeaturesGrid />

                {/* 4. Slots Section */}
                <section className="py-12">
                    <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8">Mes Brouillons Types</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {slots.map((slot) => {
                            const isSelected = GeneralEmailInfo.CurrentUseEmplacement === slot.id; // Note: Check logic if string vs int
                            const hasData = slot.store.Email.data.templateId !== null;

                            return (
                                <motion.div
                                    key={slot.id}
                                    whileHover={{ y: -5 }}
                                    onClick={() => {
                                        GeneralEmailInfoChange({
                                            PreConfigUse: true,
                                            CurrentUseEmplacement: slot.id as any,
                                            EmplacementName: `useEmailPreConfig_${slot.id}` as any
                                        });
                                    }}
                                    className={`relative p-8 rounded-3xl border cursor-pointer transition-all group overflow-hidden ${isSelected
                                            ? "bg-slate-900 text-white border-slate-900 shadow-xl"
                                            : "bg-white text-slate-900 border-stone-200 hover:border-slate-300 shadow-sm"
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-12 relative z-10">
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isSelected ? "bg-white/10 text-white" : "bg-stone-100 text-slate-500"
                                            }`}>
                                            {slot.label}
                                        </div>
                                        <Edit className={`w-5 h-5 ${isSelected ? "text-white/50" : "text-slate-300"} group-hover:scale-110 transition-transform`} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="font-serif text-2xl font-bold mb-2">{slot.name}</h3>
                                        <p className={`text-sm ${isSelected ? "text-slate-400" : "text-slate-500"}`}>
                                            {hasData ? (slot.store.Email.data.subject || "Objet non défini") : "Vide • Cliquez pour configurer"}
                                        </p>
                                    </div>
                                    {/* Decor */}
                                    <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-2xl transition-colors ${isSelected ? "bg-blue-500/20" : "bg-stone-200/50 group-hover:bg-blue-100/50"
                                        }`} />
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* 5. Gallery */}
                <TemplateGallery />

            </main>

            {/* Modales */}
            {selectedTemplate && !showEditor && <TemplatePreviewModal />}
            {showEditor && <EmailEditor />}
        </div>
    );
};

export default EmailCreatorPage;
