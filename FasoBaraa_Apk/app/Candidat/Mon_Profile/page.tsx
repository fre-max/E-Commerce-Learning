"use client";
import { useSyncProfile } from "./_profile/_Core/useSyncProfile";

import { motion } from "framer-motion";
import { ReactNode, useState } from "react";
import Sidebar from "./_profile/Display/Sidebar";

import { cn } from "@/lib/utils/utils";
import dynamic from "next/dynamic";
import About from "./_profile/Display/About";
import Education from "./_profile/Display/Education";
import Expé from "./_profile/Display/Experience";
import Certification from "./_profile/Display/Formation";
import Hero from "./_profile/Display/Hero";
import InteretDisplay from "./_profile/Display/Interet";
import LanguesDisplay from "./_profile/Display/Langues";
import Preference from "./_profile/Display/Preference";
import Projet from "./_profile/Display/Projet";
import SignatureDisplay from "./_profile/Display/SignatureDisplay";
import { default as Competences } from "./_profile/Display/Skills";


const Personal_Info = dynamic(() => import("./_profile/Modals/Personal_Info"), {
  ssr: false,
});
const About_Info = dynamic(() => import("./_profile/Modals/About_Info"), {
  ssr: false,
});
const Interet = dynamic(() => import("./_profile/Modals/Centre_Interet"), {
  ssr: false,
});
const Etude = dynamic(() => import("./_profile/Modals/Etude_info"), {
  ssr: false,
});
const Experience = dynamic(() => import("./_profile/Modals/Experience_Info"), {
  ssr: false,
});
const Formation = dynamic(() => import("./_profile/Modals/Formation_Info"), {
  ssr: false,
});
const Langues = dynamic(() => import("./_profile/Modals/Langue"), {
  ssr: false,
});
const Projets = dynamic(() => import("./_profile/Modals/Projets"), {
  ssr: false,
});

const Skills = dynamic(() => import("./_profile/Modals/Skills"), {
  ssr: false,
});
const Preference_Info = dynamic(() => import("./_profile/Modals/Preference_Info"), {
  ssr: false,
});
const Settings_Info = dynamic(() => import("./_profile/Modals/Settings_Info"), {
  ssr: false,
});
const Signature_Modal = dynamic(() => import("./_profile/Modals/Signature_Modal"), {
  ssr: false,
});
// const Skills_tecniq = dynamic(() => import("./_Modals/"), {
//   ssr: false,
// });

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const Modal_wrapper = ({
  children,
  setter,
  text,
  className,
}: {
  children: ReactNode;
  text?: string;
  setter: () => void;
  className?: string;
}) => {
  return (
    <Sheet open={true} onOpenChange={(open) => !open && setter()}>
      <SheetContent
        side="right"
        className={cn(
          "sm:max-w-xl md:max-w-2xl p-0 flex flex-col gap-0 border-l shadow-2xl h-full outline-none overflow-hidden",
          className
        )}
      >
        <SheetHeader className="p-6 border-b border-slate-100 bg-white sticky top-0 z-50 shrink-0">
          <SheetTitle className="text-2xl font-bold text-slate-900">
            {text}
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
};

const CandidateProfilePage = () => {
  // ✅ Synchronisation avec Firestore via TanStack Query
  const { isLoading, isError } = useSyncProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [Perso_Modal, setPerso_Modal] = useState(false);
  const [Signature_Modal_Open, setSignature_Modal_Open] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  const [Etude_Modal, setEtude_Modal] = useState(false);
  const [Formation_Modal, setFormation_Modal] = useState(false);
  const [Experience_Modal, setExperience_Modal] = useState(false);
  const [Projets_Modal, setProjets_Modal] = useState(false);
  const [Skills_Modal, setSkills_Modal] = useState(false);
  const [Interet_Modal, setInteret_Modal] = useState(false);
  const [Langue_Modal, setLangue_Modal] = useState(false);
  const [Preference_Modal, setPreference_Modal] = useState(false);
  const [Settings_Modal, setSettings_Modal] = useState(false);
  const [About_Modal, setAbout_Modal] = useState(false);

  return (
    <div className="min-h-screen w-full bg-white relative">
      {/* Header */}
      <div className="bg-white border-b  w-full border-gray-200">
        <div className=" mx-auto p-2 w-full">
          <div className="flex items-center w-full justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Mon Profil</h1>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:flex items-center gap-4 bg-linear-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-2xl border border-blue-100/50 shadow-sm"
            >
              {/* <div className="size-10 bg-white rounded-xl flex items-center justify-center shadow-inner shrink-0">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div> */}
              <div className="flex flex-col">
                <p className="text-[11px] font-black text-slate-800 uppercase tracking-tight leading-tight">
                  Créer plus aisément un CV et une lettre de motivation avec un profil complet.
                </p>
                <p className="text-[10px] text-slate-500 font-medium leading-tight max-w-[300px]">
                  Un profil complet permet à l'IA de vous matcher avec les meilleures offres.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-4">
              {/* Sidebar */}
              <Sidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
              />

              {/* Profile Score */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                {/* <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Complétude
                  </span>
                  <span
                    className={`text-lg font-bold ${getCompletionColor(
                      profile.personalInfo.profileScore
                    )}`}
                  >
                    {profile.personalInfo.profileScore}%
                  </span>
                </div> */}
                {/* <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${profile.personalInfo.profileScore}%` }}
                    transition={{ duration: 1 }}
                    className="bg-linear-to-r from-yellow-500 to-yellow-300 h-2 rounded-full"
                  />
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  Complétez votre profil pour augmenter vos chances
                </p> */}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 w-full space-y-6">
            {/*Hero section */}
            <Hero set_open={() => setPerso_Modal(true)} />
            {/* Stats Cards */}
            {/* <Statcard /> */}

            {/* About Section */}
            {activeSection === "about" && (
              <About setter={() => setAbout_Modal(true)} />
            )}

            {/* Experience Section */}
            {activeSection === "experience" && (
              <Expé setter={() => setExperience_Modal(true)} />
            )}

            {/* Education Section */}
            {activeSection === "education" && (
              <Education setter={() => setEtude_Modal(true)} />
            )}

            {/* Skills Section */}
            {activeSection === "skills" && (
              <Competences setter={() => setSkills_Modal(true)} />
            )}

            {/* Certifications Section */}
            {activeSection === "formations" && (
              <Certification setter={() => setFormation_Modal(true)} />
            )}

            {/* Projects Section */}
            {activeSection === "projects" && (
              <Projet setter={() => setProjets_Modal(true)} />
            )}

            {/* Preferences Section */}
            {activeSection === "preferences" && (
              <Preference setter={() => setPreference_Modal(true)} />
            )}

            {/* Settings Section */}
            {/* {activeSection === "settings" && (
              <SettingsDisplay setter={() => setSettings_Modal(true)} />
            )} */}

            {/* Languages Section */}
            {activeSection === "languages" && (
              <LanguesDisplay setter={() => setLangue_Modal(true)} />
            )}

            {/* Interests Section */}
            {activeSection === "interests" && (
              <InteretDisplay setter={() => setInteret_Modal(true)} />
            )}

            {/* Signature Section */}
            {activeSection === "signature" && (
              <SignatureDisplay setter={() => setSignature_Modal_Open(true)} />
            )}

            {/* Ai Conseil Card */}
            {/* <Conseil_Card /> */}

            {/* Social Links */}
            {/* <SocialCard /> */}
          </div>
        </div>
      </div>

      {/* Modal */}
      {Perso_Modal && (
        <Modal_wrapper
          setter={() => setPerso_Modal(false)}
          text="Informations Personnelles"
          className="w-full h-full flex  flex-col top-0"
        >
          <Personal_Info onClose={() => setPerso_Modal(false)} />
        </Modal_wrapper>
      )}
      {Etude_Modal && (
        <Modal_wrapper
          setter={() => setEtude_Modal(false)}
          text="Certifications"
          className="w-full h-full flex  flex-col top-0"
        >
          <Etude onClose={() => setEtude_Modal(false)} />
        </Modal_wrapper>
      )}
      {Formation_Modal && (
        <Modal_wrapper
          setter={() => setFormation_Modal(false)}
          text="Formation Académique"
          className="w-full h-full flex  flex-col top-0"
        >
          <Formation onClose={() => setFormation_Modal(false)} />
        </Modal_wrapper>
      )}
      {Experience_Modal && (
        <Modal_wrapper
          setter={() => setExperience_Modal(false)}
          text="Expérience Professionnelle"
          className="w-full h-full flex  flex-col top-0"
        >
          <Experience onClose={() => setExperience_Modal(false)} />
        </Modal_wrapper>
      )}

      {Projets_Modal && (
        <Modal_wrapper
          setter={() => setProjets_Modal(false)}
          text="Projets Réalisés"
          className="w-full h-full flex  flex-col top-0"
        >
          <Projets onClose={() => setProjets_Modal(false)} />
        </Modal_wrapper>
      )}
      {Skills_Modal && (
        <Modal_wrapper
          setter={() => setSkills_Modal(false)}
          text="Compétences Techniques"
          className="w-full h-full flex  flex-col top-0"
        >
          <Skills onClose={() => setSkills_Modal(false)} />
        </Modal_wrapper>
      )}
      {Interet_Modal && (
        <Modal_wrapper
          setter={() => setInteret_Modal(false)}
          text="Centres d'intérêt"
          className="w-full h-full flex  flex-col top-0"
        >
          <Interet onClose={() => setInteret_Modal(false)} />
        </Modal_wrapper>
      )}
      {Langue_Modal && (
        <Modal_wrapper
          setter={() => setLangue_Modal(false)}
          text="Langues"
          className="w-full h-full flex  flex-col top-0"
        >
          <Langues onClose={() => setLangue_Modal(false)} />
        </Modal_wrapper>
      )}
      {About_Modal && (
        <Modal_wrapper
          setter={() => setAbout_Modal(false)}
          text="À propos de moi"
          className="w-full h-full flex  flex-col top-0"
        >
          <About_Info onClose={() => setAbout_Modal(false)} />
        </Modal_wrapper>
      )}
      {Preference_Modal && (
        <Modal_wrapper
          setter={() => setPreference_Modal(false)}
          text="Préférences de recherche"
          className="w-full h-full flex  flex-col top-0"
        >
          <Preference_Info onClose={() => setPreference_Modal(false)} />
        </Modal_wrapper>
      )}
      {Settings_Modal && (
        <Modal_wrapper
          setter={() => setSettings_Modal(false)}
          text="Paramètres du compte"
          className="w-full h-full flex  flex-col top-0"
        >
          <Settings_Info onClose={() => setSettings_Modal(false)} />
        </Modal_wrapper>
      )}
      {Signature_Modal_Open && (
        <Modal_wrapper
          setter={() => setSignature_Modal_Open(false)}
          text="Ma Signature"
          className="w-full h-full flex  flex-col top-0"
        >
          <Signature_Modal onClose={() => setSignature_Modal_Open(false)} />
        </Modal_wrapper>
      )}
    </div>
  );
};

export default CandidateProfilePage;
