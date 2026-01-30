"use client";
import Frame from "@/components/Frame";
import { Button } from "@/components/ui/button";
// import { UserStore } from "@/lib/zustand/Store";
import { AlertCircle, Briefcase, Eye, FolderKanban, GraduationCap, Heart, Languages, Sparkles, Trophy, User } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { CV_Store } from "../../../../Template Store/Templete_Import";
import Interet from "./Form/Centre_Interet";
import Etude from "./Form/Etude_info";
import Experience from "./Form/Experience_Info";
import Formation from "./Form/Formation_Info";
import Langues from "./Form/Langue";
import PersonalInfoForm from "./Form/Personal_Info";
import Projets from "./Form/Projets";
import Skills from "./Form/Skills";

import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Draggable from "react-draggable";
import { cvTemplates } from "../_Mon_CV/_Core/Constant";
import { useSyncCVPreConfig } from "../_Mon_CV/_Core/useSyncCVPreConfig";
import { CVSignatureWizard } from "../_Mon_CV/CVSignatureWizard";
import CVTypeChoiceModal from "../_Mon_CV/CVTypeChoiceModal";
import TemplatePreviewModal from "../_Mon_CV/TemplatePreviewModal";
import Header from "./_Component/Header";

const sections = [
  { id: 'personal', label: 'Infos Personnelles', icon: User, Component: PersonalInfoForm },
  { id: 'etude', label: 'Études', icon: GraduationCap, Component: Etude },
  { id: 'formation', label: 'Certifications', icon: Trophy, Component: Formation },
  { id: 'experience', label: 'Expériences', icon: Briefcase, Component: Experience },
  { id: 'projets', label: 'Projets', icon: FolderKanban, Component: Projets },
  { id: 'skills', label: 'Compétences', icon: Sparkles, Component: Skills },
  { id: 'langues', label: 'Langues', icon: Languages, Component: Langues },
  { id: 'interets', label: 'Centres d\'intérêt', icon: Heart, Component: Interet },
];

const DrawerItem = dynamic(() => import("./_Component/Drawer").then((mod) => mod.CVDrawerModal), { ssr: false });


export default function page() {
  // ✅ Activation de la synchronisation TanStack Query
  useSyncCVPreConfig();

  const [zoom, Setzoom] = useState(0.8);
  const [showPreview, setShowPreview] = useState(true); // For mobile toggle
  const cvRef = useRef<HTMLDivElement>(null);
  const path = usePathname()
  const name = path.split("/").pop() // Get CV Name

  // Get store data
  // const store = UserStore();

  const { carouselselectedTemplate } = useApplicationStore()
  const { GeneralInfo, GeneralInfoChange } = useCV_PreConfig_General_Info()
  const { ChangeCVState: ChangeCV1State } = useCVPreConfig_1()
  const { ChangeCVState: ChangeCV2State } = useCVPreConfig_2()
  const { ChangeCVState: ChangeCV3State } = useCVPreConfig_3()

  // Vérification que le template existe pour éviter les erreurs "undefined"
  const TempleteCarouselSelectIs = cvTemplates[carouselselectedTemplate]

  const searchParams = useSearchParams();
  const mode = searchParams.get('mode');
  const slot = searchParams.get('slot');

  // Restaurer l'état depuis l'URL si nécessaire
  useEffect(() => {
    if (mode === 'preconfig' && slot) {
      if (['1', '2', '3'].includes(slot)) {
        // Éviter de déclencher si c'est déjà le bon état pour éviter des boucles
        if (GeneralInfo.CurrentUseEmplacement !== slot || !GeneralInfo.PreConfigUse) {
          GeneralInfoChange({
            PreConfigUse: true,
            CurrentUseEmplacement: slot as "1" | "2" | "3",
            EmplacementName: `useCVPreConfig_${slot}` as any
          })
        }
      }
    } else if (mode === 'complete') {
      if (GeneralInfo.CurrentUseEmplacement !== 'null') {
        GeneralInfoChange({
          PreConfigUse: false,
          CurrentUseEmplacement: 'null',
          EmplacementName: 'null'
        })
      }
    }
  }, [mode, slot, GeneralInfo.CurrentUseEmplacement, GeneralInfo.PreConfigUse, GeneralInfoChange]);

  const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

  const router = useRouter()


  // Find the template from CV_Store based on the id
  const templateConfig = CV_Store.find(template => template.nom === name)



  // Dynamically import the template - utilisation de useMemo pour éviter les re-créations à chaque render
  const Templete = useMemo(() => {
    if (!templateConfig) {
      return dynamic(
        () => import("@/Template Store/Cv_Template/ErrorTemplate"),
        { ssr: false, loading: () => <div>Chargement...</div> }
      );
    }
    return dynamic(
      () => templateConfig.adress(),
      { ssr: false, loading: () => <div>Chargement...</div> }
    );
  }, [templateConfig]);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSignatureOpen, setIsSignatureOpen] = useState(false);

  // État pour la manipulation de la signature dans l'éditeur
  const { Doc } = useBuildDos();
  const [signatureWidth, setSignatureWidth] = useState(150);
  const [isResizing, setIsResizing] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  const nodeRef = useRef(null);
  const resizeRef = useRef(null);


  // Auto-save functionality
  useEffect(() => {
    // Restore from localStorage on mount
    const savedDraft = localStorage.getItem('cv_draft');
    if (savedDraft) {
      try {
        const parsedDraft = JSON.parse(savedDraft);
        const savedTime = parsedDraft.timestamp;
        const now = Date.now();
        const sevenDays = 7 * 24 * 60 * 60 * 1000;

        if (now - savedTime < sevenDays) {
          toast.info("Brouillon restauré", {
            position: "bottom-right",
            autoClose: 2000,
          });
        } else {
          localStorage.removeItem('cv_draft');
        }
      } catch (error) {
        console.error("Erreur lors de la restauration du brouillon:", error);
      }
    }
  }, []);

  // ✅ Gestion du zoom automatique pour mobile
  useEffect(() => {
    const handleResize = () => {
      // On ne calcule le zoom auto que sur mobile/tablette (< 1024px)
      if (window.innerWidth < 1024) {
        // La largeur d'un A4 en pixels (210mm à 96 DPI = 794px)
        const a4WidthPx = 794;
        // Padding minimal pour laisser un peu d'espace sur les bords
        const padding = 16;
        const availableWidth = window.innerWidth - padding;

        // Calcul du zoom optimal pour que le CV tienne en largeur
        // On limite à 1.0 maximum pour éviter un zoom trop grand
        const calculatedZoom = Math.min(1.0, availableWidth / a4WidthPx);
        Setzoom(calculatedZoom);

        console.log(`📱 Mobile Zoom: ${Math.round(calculatedZoom * 100)}% (Largeur: ${window.innerWidth}px)`);
      } else {
        // Valeur par défaut pour desktop
        Setzoom(0.8);
      }
    };

    // Calcul initial
    handleResize();

    // Écouter le redimensionnement
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);





  return (
    <section className="w-full justify-center p-2 flex  flex-col h-fit  ">
      {/* Header */}
      <Header cvRef={cvRef} setDrawer={setIsDrawerOpen} setSignatureOpen={setIsSignatureOpen} />

      {/* Avertissement Multi-pages */}
      <div className="max-w-7xl mx-auto w-full px-4 mb-4">
        <Alert variant="default" className="border-amber-200 bg-amber-50 text-amber-900">
          <AlertCircle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-900 font-semibold">Note importante</AlertTitle>
          <AlertDescription className="text-amber-800">
            La création de CV sur plusieurs pages n'est pas encore disponible. Veuillez limiter votre contenu à une page A4 pour un rendu optimal.
          </AlertDescription>
        </Alert>
      </div>

      {/* <Conseil_Card /> */}
      {/* Section Principal */}
      <section className="w-full mx-auto py-4 justify-center flex min-h-screen bg-white">

        <div className="flex flex-col lg:flex-row justify-center gap-3 w-full px-2 lg:px-4">

          {/* Section Form avec Sidebar */}
          <div className="flex flex-col md:flex-row gap-4 w-full lg:w-[48%] lg:sticky lg:top-3 h-fit border border-gray-100 bg-gray-50/30 rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50">
            {/* Sidebar de navigation compacte qui se déploie au hover */}
            <div className="w-full md:w-20 hover:lg:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-50 flex flex-row md:flex-col p-3 gap-1.5 shrink-0 transition-all duration-500 group/sidebar z-10 overflow-x-auto md:overflow-visible scrollbar-hide">
              <div className="hidden md:block px-3 py-4 overflow-hidden h-12">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300 whitespace-nowrap">Sections</p>
              </div>
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`group flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 shrink-0 ${activeSection === section.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 ring-2 ring-blue-100 ring-offset-2'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 border border-transparent'
                    }`}
                >
                  <section.icon className={`w-6 h-6 shrink-0 ${activeSection === section.id ? 'text-white' : 'text-gray-400 group-hover:text-blue-500'} transition-colors`} />
                  <span className="w-0 opacity-0 group-hover/sidebar:w-auto group-hover/sidebar:opacity-100 overflow-hidden transition-all duration-300 whitespace-nowrap text-xs font-bold tracking-tight">
                    {section.label}
                  </span>
                  {activeSection === section.id && (
                    <div className="ml-auto opacity-0 group-hover/sidebar:opacity-100 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_white] transition-opacity duration-300" />
                  )}
                </button>
              ))}
            </div>

            {/* Zone de formulaire active */}
            <div className="flex-1 bg-white p-1 overflow-y-auto max-h-[85vh] custom-scrollbar animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-50">
                <div className=" bg-blue-50 rounded-2xl text-blue-600">
                  {(() => {
                    const Icon = sections.find(s => s.id === activeSection)?.icon;
                    return Icon ? <Icon className="w-6 h-6 shrink-0" /> : null;
                  })()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 leading-none">
                    {sections.find(s => s.id === activeSection)?.label}
                  </h2>
                  <p className="text-xs text-gray-400 mt-2 font-medium">Mise à jour en temps réel</p>
                </div>

                {/* Switch pour forcer le saut de page (Cacher pour Infos Personnelles) */}
                {activeSection !== 'personal' && (
                  <div className="ml-auto flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                    <Label htmlFor="force-page" className="text-[10px] font-black uppercase tracking-widest text-slate-500 cursor-pointer">
                      Nouvelle page
                    </Label>

                  </div>
                )}
              </div>

              <div className="min-h-[400px]">
                {(() => {
                  const ActiveComp = sections.find(s => s.id === activeSection)?.Component;
                  return ActiveComp ? <ActiveComp /> : null;
                })()}
              </div>
            </div>
          </div>


          {/* Section Rendue */}
          <div className={`lg:sticky lg:top-20 flex flex-col lg:flex-1 w-full min-w-0 ${!showPreview && 'hidden lg:flex'}`}>
            {/* Toggle button for mobile */}
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="lg:hidden mb-3 px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center justify-center gap-2 shrink-0"
            >
              <Eye className="w-4 h-4" />
              {showPreview ? 'Masquer l\'aperçu' : 'Afficher l\'aperçu'}
            </button>

            <Frame zoom={zoom}>
              <div ref={cvRef} className="relative w-full h-full ">
                {/* Signature repositionnable directement dans l'éditeur */}
                {Doc.signature && (
                  <Draggable
                    nodeRef={nodeRef}
                    scale={zoom}
                    defaultPosition={{ x: 1, y: 1 }}
                    disabled={isResizing}
                  >
                    <div
                      ref={nodeRef}
                      className="absolute z-50 group/signature active:scale-105 transition-transform cursor-grab active:cursor-grabbing"
                      style={{ width: signatureWidth }}
                    >
                      <div className={`relative p-2 rounded-lg border-2 border-transparent hover:border-indigo-400 hover:bg-indigo-50/5 transition-colors ${isResizing ? 'border-indigo-500 bg-indigo-50/10' : ''}`}>
                        <div className="flex flex-col items-start select-none">
                          <img
                            src={Doc.signature}
                            alt="Signature"
                            className="w-full h-auto pointer-events-none drop-shadow-md"
                          />
                          {Doc.dateSignature && (
                            <p className="text-[10px] font-bold mt-1 opacity-80" style={{ color: Doc.signatureColor || "#000000" }}>
                              Le {new Date(Doc.dateSignature).toLocaleDateString()}
                            </p>
                          )}
                        </div>

                        {/* Poignée de redimensionnement */}
                        <Draggable
                          nodeRef={resizeRef}
                          position={{ x: 0, y: 0 }}
                          onStart={() => setIsResizing(true)}
                          onDrag={(e, data) => {
                            const newWidth = Math.max(60, Math.min(300, signatureWidth + data.deltaX));
                            setSignatureWidth(newWidth);
                          }}
                          onStop={() => setIsResizing(false)}
                        >
                          <div
                            ref={resizeRef}
                            className="absolute -bottom-2 -right-2 w-5 h-5 bg-indigo-600 rounded-full cursor-se-resize opacity-0 group-hover/signature:opacity-100 hover:scale-125 transition-all shadow-lg flex items-center justify-center z-60"
                          >
                            <div className="w-1.5 h-1.5 border-r border-b border-white rotate-45 mb-0.5 mr-0.5"></div>
                          </div>
                        </Draggable>
                      </div>
                    </div>
                  </Draggable>
                )}
                <Templete />
                {/* <div className="bg-red-500 w-full h-full"></div> */}
              </div>
            </Frame>
            <div className="w-full gap-3 flex justify-center items-center mt-3">
              <Button
                variant={"outline"}
                onClick={() => Setzoom((e) => Math.max(0.5, e - 0.1))}
              >
                -
              </Button>
              <span className="text-sm text-gray-600">{Math.round(zoom * 100)}%</span>
              <Button
                variant={"outline"}
                onClick={() => Setzoom((e) => Math.min(2.0, e + 0.1))}
              >
                +
              </Button>
            </div>
          </div>
        </div>
      </section>

      <DrawerItem
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      />

      <CVTypeChoiceModal />
      <TemplatePreviewModal />

      <CVSignatureWizard
        isOpen={isSignatureOpen}
        onClose={() => setIsSignatureOpen(false)}
      />

    </section>
  );
}
