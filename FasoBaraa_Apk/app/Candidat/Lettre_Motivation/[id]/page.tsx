"use client";
import Frame from "@/components/Frame";
import { Button } from "@/components/ui/button";
import { cvTemplates } from "@/lib/constants";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
// import { UserStore } from "@/lib/zustand/Store";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import debounce from "lodash.debounce";
import { Eye } from "lucide-react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { Lettre_Store } from "../../../../Template Store/Templete_Import";
import { useLettre_PreConfig_General_Info, useLettrePreConfig_1, useLettrePreConfig_2, useLettrePreConfig_3 } from "../_Lettre/_Core/LettrePreConfigStore";
import { useSyncLettrePreConfig } from "../_Lettre/_Core/useSyncLettrePreConfig";
import Header from "./_Component/Header";
import LetterContent from "./Form/Letter_Content";
import PersonalInfoForm from "./Form/Personal_Info";
import RecipientInfo from "./Form/Recipient_Info";

const DrawerItem = dynamic(() => import("./_Component/Drawer").then((mod) => mod.CVDrawerModal), { ssr: false });


export default function page() {
  const [zoom, Setzoom] = useState(0.8);
  const [showPreview, setShowPreview] = useState(true); // For mobile toggle
  const cvRef = useRef<HTMLDivElement>(null);
  const path = usePathname()
  const id = path.split("/").pop() // Get the last segment (the id)

  // Get store data
  // const store = UserStore();
  // const { Personal_Info } = store;

  // ✅ Nouveau système Pre-Config
  useSyncLettrePreConfig();
  const { GeneralLettreInfo } = useLettre_PreConfig_General_Info();
  const l1 = useLettrePreConfig_1();
  const l2 = useLettrePreConfig_2();
  const l3 = useLettrePreConfig_3();

  const isPreConfigMode = GeneralLettreInfo.PreConfigUse && GeneralLettreInfo.CurrentUseEmplacement !== "null";

  const [isSaving, setIsSaving] = useState(false);

  // Get application store for template management
  const { lastUsedTemplate, setSelectedTemplate } = useApplicationStore();

  // Find the template from CV_Store based on the id
  const templateConfig = Lettre_Store.find(template => template.nom === id)


  // Dynamically import the template, fallback to Temp6 if not found
  const Templete = dynamic(
    () => templateConfig?.adress() || import("../../../../Template Store/Lettre_Template/Lettre_1"),
    { ssr: false }
  )

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Restore last used template on mount
  useEffect(() => {
    if (lastUsedTemplate) {
      const templateIndex = cvTemplates.findIndex(t => t.name === lastUsedTemplate);
      if (templateIndex !== -1) {
        setSelectedTemplate(templateIndex);
        toast.info(`Template "${lastUsedTemplate}" restauré`, {
          position: "bottom-right",
          autoClose: 2000,
        });
      }
    }
  }, [lastUsedTemplate, setSelectedTemplate]);

  // Auto-save functionality
  useEffect(() => {
    // Restore from localStorage on mount
    const savedDraft = localStorage.getItem('lettre_motivation_draft');
    if (savedDraft) {
      try {
        const parsedDraft = JSON.parse(savedDraft);
        // Only restore if it's recent (less than 7 days old)
        const savedTime = parsedDraft.timestamp;
        const now = Date.now();
        const sevenDays = 7 * 24 * 60 * 60 * 1000;

        if (now - savedTime < sevenDays) {
          toast.info("Brouillon restauré", {
            position: "bottom-right",
            autoClose: 2000,
          });
        } else {
          // Remove old draft
          localStorage.removeItem('lettre_motivation_draft');
        }
      } catch (error) {
        console.error("Erreur lors de la restauration du brouillon:", error);
      }
    }
  }, []);

  // // Auto-save functionality
  // useEffect(() => {
  //   // On ne fait l'auto-save local (localStorage) que si on n'est PAS en mode pré-configuré
  //   // car le mode pré-configuré a sa propre synchronisation Firestore.
  //   if (isPreConfigMode) return;

  //   // Debounced auto-save
  //   // const autoSave = debounce(() => {
  //   //   setIsSaving(true);
  //   //   try {
  //   //     const stateToSave = {
  //   //       Personal_Info: store.Personal_Info,
  //   //       Recipient_Info: store.Recipient_Info,
  //   //       Letter_Content: store.Letter_Content,
  //   //       timestamp: Date.now(),
  //   //     };

  //   //     localStorage.setItem('lettre_motivation_draft', JSON.stringify(stateToSave));

  //   //     // Show subtle notification
  //   //     setTimeout(() => {
  //   //       setIsSaving(false);
  //   //     }, 500);
  //   //   } catch (error) {
  //   //     console.error("Erreur lors de la sauvegarde:", error);
  //   //     setIsSaving(false);
  //   //   }
  //   // }, 2000); // Save after 2 seconds of inactivity

  //   // Subscribe to store changes
  //   const unsubscribe = UserStore.subscribe(autoSave);

  //   return () => {
  //     unsubscribe();
  //     autoSave.cancel();
  //   };
  // }, [store, isPreConfigMode]);



  return (
    <section className="w-full justify-center p-2 flex  flex-col h-fit  ">
      {/* Header */}
      <Header cvRef={cvRef} setDrawer={setIsDrawerOpen} isSaving={isSaving} />
      {/* <Conseil_Card /> */}
      {/* Section Principal */}
      <section className="w-full max-w-7xl mx-auto p-4 md:p-6 justify-center flex min-h-screen bg-white">

        <div className="flex flex-col lg:flex-row justify-center gap-3 w-full">

          {/* Section Form */}
          <ScrollArea className="flex-col gap-2.5 py-2 px-4 lg:sticky lg:top-3 border h-fit border-gray-200 bg-white rounded-2xl shadow-lg p-6 space-y-3 whitespace-nowrap w-full lg:w-auto overflow-x-clip lg:max-w-md">
            <PersonalInfoForm />
            <RecipientInfo />
            <LetterContent />
          </ScrollArea>


          {/* Section Rendue */}
          <div className={`lg:sticky lg:top-20 flex flex-col w-full ${!showPreview && 'hidden lg:flex'}`}>
            {/* Toggle button for mobile */}
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="lg:hidden mb-3 px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" />
              {showPreview ? 'Masquer l\'aperçu' : 'Afficher l\'aperçu'}
            </button>

            <Frame zoom={zoom}>
              <div ref={cvRef}>
                <Templete />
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

    </section>
  );
}
