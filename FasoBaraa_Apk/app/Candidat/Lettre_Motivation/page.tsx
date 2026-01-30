"use client";

import { motion } from "framer-motion";
import { Check, Edit, Mail, Plus } from "lucide-react";
import { Inter, Playfair_Display } from "next/font/google";
import { LetterFeaturesGrid } from "./_Lettre/LetterFeaturesGrid";
import { TemplateGallery } from "./_Lettre/TemplateGallery";
import { VariableDemoModal } from "./_Lettre/VariableDemoModal";
import { useLettre_PreConfig_General_Info, useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "./_Lettre/_Core/LettrePreConfigStore";
import { useSyncLettrePreConfig } from "./_Lettre/_Core/useSyncLettrePreConfig";

// Fonts
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

/**
 * Page d'accueil de la section Lettre de Motivation - Style Landaa.io
 */
const LetterHomePage = () => {
  useSyncLettrePreConfig();

  const { GeneralLettreInfo, GeneralLettreInfoChange } = useLettre_PreConfig_General_Info();
  const l1 = useLettrePreConfig_1();
  const l2 = useLettrePreConfig_2();
  const l3 = useLettrePreConfig_3();

  const slots = [
    { id: "1", name: "Motivation 1", store: l1, label: "Spontanée" },
    { id: "2", name: "Motivation 2", store: l2, label: "Réponse Offre" },
    { id: "3", name: "Motivation 3", store: l3, label: "Relance" },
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
            <span className="font-bold text-lg text-slate-800">Mes Lettres</span>
          </div>
          <button className="flex items-center gap-2 px-5 py-2 bg-slate-900 text-white rounded-full font-medium transition-all shadow-sm hover:bg-slate-800">
            <Plus className="w-4 h-4" />
            Nouvelle Lettre
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-24">

        {/* 2. Hero Section */}
        <section className="text-center md:text-left md:flex items-center justify-between mb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-xs font-bold uppercase tracking-wider mb-6">
              <Check className="w-3 h-3" />
              Assistant de Rédaction
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Mots justes.<br />
              <span className="italic text-slate-500">Impact maximal.</span>
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed mb-8">
              La lettre de motivation est souvent une corvée. Nous l'avons transformée en un atout stratégique pré-rempli.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all">
                Configurer mes modèles
              </button>
            </div>
          </div>

          {/* Visual Abstract */}
          <div className="hidden md:block w-96 h-96 bg-white rounded-full border border-stone-200 relative shadow-xl">
            <div className="absolute inset-8 border-2 border-dashed border-stone-100 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="font-serif text-9xl text-stone-100 font-bold">Aa</div>
            </div>
          </div>
        </section>

        {/* 3. PreConfig Features Grid */}
        <LetterFeaturesGrid />

        {/* 4. Slots Section Cards */}
        <section className="py-12">
          <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8">Mes Espaces de Travail</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {slots.map((slot) => {
              const isSelected = GeneralLettreInfo.CurrentUseEmplacement === slot.id;
              const hasData = slot.store.Lettre.templateId !== "";

              return (
                <motion.div
                  key={slot.id}
                  whileHover={{ y: -5 }}
                  onClick={() => {
                    GeneralLettreInfoChange({
                      PreConfigUse: true,
                      CurrentUseEmplacement: slot.id as any,
                      EmplacementName: `useLettrePreConfig_${slot.id}` as any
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
                      {hasData ? (slot.store.Lettre.Letter_Content.data.objet?.value || "Objet non défini") : "Vide • Cliquez pour configurer"}
                    </p>
                  </div>

                  {/* Decor */}
                  <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-2xl transition-colors ${isSelected ? "bg-purple-500/20" : "bg-stone-200/50 group-hover:bg-purple-100/50"
                    }`} />
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 5. Gallery */}
        <TemplateGallery />

      </main>

      <VariableDemoModal />
    </div>
  );
};

export default LetterHomePage;
