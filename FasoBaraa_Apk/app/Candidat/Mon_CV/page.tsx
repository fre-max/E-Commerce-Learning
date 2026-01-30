"use client";

import { Typewriter } from "@/components/ui/Textwriter";
import { motion } from "framer-motion";
import { FileText, Plus } from "lucide-react";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { useCVHomeStore } from "./_Mon_CV/_Core/useCVHomeStore";
import { ComparaisonVisuel } from "./_Mon_CV/ComparaisonVisuel";
import { CVCompleteSection } from "./_Mon_CV/CVCompleteSection";
import CVTypeChoiceModal from './_Mon_CV/CVTypeChoiceModal';
import { HowItWorks } from "./_Mon_CV/HowItWorks";
import { PreConfigCard } from "./_Mon_CV/PreConfigCard";
import TemplatePreviewModal from './_Mon_CV/TemplatePreviewModal';
import TemplateRecommender from "./_Mon_CV/TemplateRecommender";
import { TempleteSection } from "./_Mon_CV/TempleteSection";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

import { useSyncCVPreConfig } from "./_Mon_CV/_Core/useSyncCVPreConfig";
import { FeaturesGrid } from "./_Mon_CV/FeaturesGrid";

/**
 * Page d'accueil principale : Version ultra-simplifiée avec Zustand
 * Style: Tech Professionnel (Bleu profond, Géométrie)
 */
const CVHomePage = () => {
  // ✅ Synchronisation des CVs pré-configurés
  useSyncCVPreConfig();

  // On récupère juste ce qu'il faut pour les modales
  const {
    selectedTemplate, selectedTemplateTypeModal, setSelectedTemplateTypeModal,
    previewTemplate, showPreviewModal, setShowPreviewModal, handleUseTemplate,
  } = useCVHomeStore();

  return (
    <div className={`min-h-screen w-full bg-[#FAFAF9] text-slate-900 ${inter.variable} ${playfair.variable} font-sans`}>

      {/* Barre de navigation Minimaliste */}
      <nav className="sticky top-0 z-50 bg-[#FAFAF9]/80 backdrop-blur-md border-b border-stone-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
              <FileText className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-slate-800 tracking-tight">Mon CV</span>
          </div>

          <div className="flex items-center gap-4">
            <TemplateRecommender />
            <Link href="/Candidat/Mon_CV/Creation">
              <button className="hidden sm:flex items-center gap-2 px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-medium transition-all shadow-sm">
                <Plus className="w-4 h-4" />
                Nouveau CV
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-24">
        {/* Hero Section - Editorial Style */}
        <section className="max-w-4xl mx-auto text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 font-medium text-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              Nouvelle Version 2.0
            </div> */}

            <h1 className="font-serif text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Adaptez votre CV à <br />
              <span className="italic text-slate-600">
                <Typewriter
                  text={["chaque offre.", "chaque secteur.", "votre ambition."]}
                  speed={70}
                  className="text-slate-600"
                  waitTime={2000}
                />
              </span>
            </h1>

            <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Créez des CVs professionnels et sur-mesure en quelques secondes grâce à notre technologie intelligente. Sans effort, sans design complexe.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/Candidat/Mon_CV/Creation">
                <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-lg shadow-xl shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto">
                  Commencer gratuitement
                </button>
              </Link>
              <button className="px-8 py-4 bg-white hover:bg-stone-50 text-slate-700 border border-stone-200 rounded-full font-medium text-lg transition-all w-full sm:w-auto">
                Voir les modèles
              </button>
            </div>
          </motion.div>
        </section>

        {/* Contenu Principal - Clean Layout */}
        <section className="space-y-32">
          <PreConfigCard />
          <FeaturesGrid />
          <ComparaisonVisuel />
          <CVCompleteSection />
          <div className="py-10">
            <TempleteSection />
          </div>
          <HowItWorks />
        </section>

      </main>

      {/* Modale de selection du type de CV */}
      <CVTypeChoiceModal />


      {/* Modale de preview du template */}
      <TemplatePreviewModal />
    </div>
  );
};

export default CVHomePage;
