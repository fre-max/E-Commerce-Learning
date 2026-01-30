"use client";
import Doc_card from "@/app/Candidat/Mes_Documents/_document_ui/Doc_card";
import Uplaod_Modal from "@/app/Candidat/Mes_Documents/_document_ui/Uplaod_Modal";
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  ChevronRight,
  FileText,
  FolderOpen,
  Grid3x3,
  HardDrive,
  List,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { v4 } from "uuid";

export const MesDocuments = () => {
  const [activeCategory, setActiveCategory] = useState("identite");
  const [viewMode, setViewMode] = useState("grid");
  const [selectedDocs, setSelectedDocs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [ShowUploadModal, setShowUploadModal] = useState(false);

  const categories = [
    { id: "identite", name: "Documents d'identité", icon: "📋", count: 4 },
    { id: "academique", name: "Documents académiques", icon: "🎓", count: 6 },
    {
      id: "professionnel",
      name: "Documents professionnels",
      icon: "💼",
      count: 8,
    },
    { id: "autres", name: "Autres documents", icon: "📜", count: 3 },
  ];

  const documents = {
    identite: [
      {
        id: 1,
        name: "Carte Nationale d'Identité",
        type: "PDF",
        size: "2.3 MB",
        date: "15 Sept 2024",
        verified: true,
        expiry: "2029-12-31",
      },
      {
        id: 2,
        name: "Acte de naissance",
        type: "PDF",
        size: "1.8 MB",
        date: "10 Sept 2024",
        verified: true,
      },
      {
        id: 3,
        name: "Passeport",
        type: "PDF",
        size: "3.1 MB",
        date: "05 Sept 2024",
        verified: false,
        expiry: "2028-06-15",
      },
      {
        id: 4,
        name: "Certificat de nationalité",
        type: "PDF",
        size: "1.5 MB",
        date: "01 Sept 2024",
        verified: true,
      },
    ],
    academique: [
      {
        id: 5,
        name: "Diplôme BAC",
        type: "PDF",
        size: "2.1 MB",
        date: "20 Août 2024",
        verified: true,
      },
      {
        id: 6,
        name: "Licence en Informatique",
        type: "PDF",
        size: "2.8 MB",
        date: "18 Août 2024",
        verified: true,
      },
      {
        id: 7,
        name: "Relevé de notes L3",
        type: "PDF",
        size: "1.2 MB",
        date: "15 Août 2024",
        verified: false,
      },
      {
        id: 8,
        name: "Attestation formation JavaScript",
        type: "PDF",
        size: "0.9 MB",
        date: "10 Août 2024",
        verified: true,
      },
      {
        id: 9,
        name: "Certificat stage développement",
        type: "PDF",
        size: "1.5 MB",
        date: "05 Août 2024",
        verified: true,
      },
      {
        id: 10,
        name: "Master en Génie Logiciel",
        type: "PDF",
        size: "3.2 MB",
        date: "01 Août 2024",
        verified: false,
      },
    ],
    professionnel: [
      {
        id: 11,
        name: "CV - Version 2024",
        type: "PDF",
        size: "0.8 MB",
        date: "01 Oct 2024",
        verified: true,
      },
      {
        id: 12,
        name: "CV - Version English",
        type: "PDF",
        size: "0.9 MB",
        date: "25 Sept 2024",
        verified: true,
      },
      {
        id: 13,
        name: "Lettre motivation Template",
        type: "DOCX",
        size: "0.3 MB",
        date: "20 Sept 2024",
        verified: false,
      },
      {
        id: 14,
        name: "Attestation de travail ABC Corp",
        type: "PDF",
        size: "1.1 MB",
        date: "15 Sept 2024",
        verified: true,
      },
      {
        id: 15,
        name: "Certificat de travail XYZ Ltd",
        type: "PDF",
        size: "1.3 MB",
        date: "10 Sept 2024",
        verified: true,
      },
      {
        id: 16,
        name: "Fiche de paie Janvier 2024",
        type: "PDF",
        size: "0.5 MB",
        date: "05 Fév 2024",
        verified: false,
      },
      {
        id: 17,
        name: "Fiche de paie Février 2024",
        type: "PDF",
        size: "0.5 MB",
        date: "05 Mars 2024",
        verified: false,
      },
      {
        id: 18,
        name: "Portfolio de projets",
        type: "PDF",
        size: "5.2 MB",
        date: "01 Sept 2024",
        verified: true,
      },
    ],
    autres: [
      {
        id: 19,
        name: "Casier judiciaire",
        type: "PDF",
        size: "0.7 MB",
        date: "20 Sept 2024",
        verified: true,
        expiry: "2025-09-20",
      },
      {
        id: 20,
        name: "Certificat de résidence",
        type: "PDF",
        size: "0.9 MB",
        date: "15 Sept 2024",
        verified: true,
      },
      {
        id: 21,
        name: "Photo identité",
        type: "JPG",
        size: "0.2 MB",
        date: "10 Sept 2024",
        verified: true,
      },
    ],
  };

  const stats = [
    {
      label: "Total documents",
      value: "21",
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      label: "Espace utilisé",
      value: "45.2 MB",
      subValue: "/ 500 MB",
      icon: HardDrive,
      color: "bg-purple-500",
    },
    {
      label: "Vérifiés",
      value: "15",
      icon: CheckCircle,
      color: "bg-green-500",
    },
    {
      label: "Dernière maj",
      value: "1 Oct",
      icon: Calendar,
      color: "bg-orange-500",
    },
  ];

  const currentDocs = documents[activeCategory] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {ShowUploadModal && <Uplaod_Modal set={setShowUploadModal} />}

      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 backdrop-blur-sm bg-white/95">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <span>Dashboard</span>
                <ChevronRight className="w-4 h-4" />
                <span className="text-slate-900 font-medium">
                  Mes Documents
                </span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900">
                Mes Documents
              </h1>
              <p className="text-slate-600 mt-1">
                Gérez tous vos documents pour vos candidatures
              </p>
            </div>
            <button
              onClick={() => setShowUploadModal(true)}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              Ajouter un document
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-[1600px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                    {stat.subValue && (
                      <span className="text-sm text-slate-500 font-normal ml-1">
                        {stat.subValue}
                      </span>
                    )}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sticky top-24">
              <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">
                Catégories
              </h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                      activeCategory === cat.id
                        ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 font-semibold shadow-sm"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{cat.icon}</span>
                      <span className="text-sm">{cat.name}</span>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        activeCategory === cat.id
                          ? "bg-blue-200 text-blue-700"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                  <FolderOpen className="w-8 h-8 text-blue-600 mb-2" />
                  <h4 className="font-semibold text-slate-900 mb-1">
                    Créer un dossier
                  </h4>
                  <p className="text-xs text-slate-600 mb-3">
                    Constituez un dossier de candidature complet
                  </p>
                  <button className="w-full bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Nouveau dossier
                  </button>
                </div>
              </div>

              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
                <div className="flex gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-amber-900 mb-1">
                      Conseil
                    </p>
                    <p className="text-xs text-amber-700">
                      Gardez vos documents à jour pour maximiser vos chances.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              {/* Toolbar */}
              <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <div className="flex-1 max-w-md relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un document..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex bg-slate-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${
                        viewMode === "grid"
                          ? "bg-white shadow-sm text-blue-600"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Grid3x3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${
                        viewMode === "list"
                          ? "bg-white shadow-sm text-blue-600"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>

                  {selectedDocs.length > 0 && (
                    <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm flex items-center gap-2">
                      <Trash2 className="w-4 h-4" />
                      Supprimer ({selectedDocs.length})
                    </button>
                  )}
                </div>
              </div>

              {/* Documents Grid */}
              <div className="p-6">
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {currentDocs.map((doc) => (
                      <Doc_card doc={doc} key={v4()} viewMode="Desktop" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {currentDocs.map((doc) => (
                      <Doc_card doc={doc} key={v4()} viewMode="Mobile" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MesDocuments;
