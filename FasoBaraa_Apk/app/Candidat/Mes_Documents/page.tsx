"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { DocumentSpace } from "./_Documents/DocumentSpace";
import { Header } from "./_Documents/Header";
import { MobileCategoryTabs } from "./_Documents/MobileCategoryTabs";
import { SearchBar } from "./_Documents/SearchBar";
import { Sidebar } from "./_Documents/Sidebar";
import { UploadModal } from "./_Documents/UploadModal";

import { useSyncDocuments } from "./_Documents/_Core/useSyncDocuments";

/**
 * Page principale de gestion des documents du candidat.
 * Centralise l'affichage et la gestion du stockage sécurisé.
 */
export default function MesDocumentsPage() {
  // ✅ Synchronisation des documents via TanStack Query
  useSyncDocuments();

  const [isUploadOpen, setIsUploadOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-slate-50/50">
      {/* Header avec stockage */}
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Navigation mobile par catégories */}
        <MobileCategoryTabs />

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 mt-4 sm:mt-10">
          {/* Colonne latérale : Catégories (Desktop uniquement) */}
          <Sidebar />

          {/* Zone principale : Recherche + Documents */}
          <div className="flex-1 space-y-4 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden"
            >
              {/* Barre de recherche et filtres de vue */}
              <SearchBar onUploadClick={() => setIsUploadOpen(true)} />

              {/* Grille/Liste de documents */}
              <DocumentSpace onUploadClick={() => setIsUploadOpen(true)} />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modale d'Upload */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
      />
    </div>
  );
}
