import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code,
  Compass,
  Globe,
  GraduationCap,
  Heart,
  PenTool,
  Target,
  User
} from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

import { v4 } from "uuid";

// Liste des sections avec leurs icônes et labels
const sections: { id: string; label: string; icon: typeof Award }[] = [
  { id: "about", label: "À propos", icon: User },
  { id: "experience", label: "Expériences", icon: Briefcase },
  { id: "education", label: "Diplomes", icon: Award },
  { id: "skills", label: "Compétences", icon: Code },
  { id: "formations", label: "Formations", icon: GraduationCap },
  { id: "projects", label: "Projets", icon: Target },
  { id: "languages", label: "Langues", icon: Globe },
  { id: "interests", label: "Centres d'intérêt", icon: Heart },
  { id: "signature", label: "Signature", icon: PenTool },
  { id: "preferences", label: "Préférences", icon: Compass },
];

export default function Sidebar({
  activeSection,
  setActiveSection,
}: {
  activeSection: string;
  setActiveSection: Dispatch<SetStateAction<string>>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  // Gérer l'affichage des dégradés latéraux selon le scroll
  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setShowLeftFade(scrollLeft > 10);
      setShowRightFade(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  // Scroll automatique pour centrer la section active sur mobile
  useEffect(() => {
    const activeElement = containerRef.current?.querySelector(`[data-id="${activeSection}"]`);
    if (activeElement && containerRef.current) {
      const container = containerRef.current;
      const scrollLeft = (activeElement as HTMLElement).offsetLeft - (container.offsetWidth / 2) + ((activeElement as HTMLElement).offsetWidth / 2);
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [activeSection]);

  // Initialisation du scroll
  useEffect(() => {
    handleScroll();
    // Micro-animation de rebond au chargement pour suggérer le scroll
    const timer = setTimeout(() => {
      containerRef.current?.scrollTo({ left: 30, behavior: "smooth" });
      setTimeout(() => {
        containerRef.current?.scrollTo({ left: 0, behavior: "smooth" });
      }, 500);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Version Mobile : Navigation horizontale défilante (Type Tabs) */}
      <div className="lg:hidden w-full mb-6 relative group/nav overflow-hidden">
        {/* Ombres de défilement (Scroll Shadows) pour l'instinct de scroll */}
        <AnimatePresence>
          {showLeftFade && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute left-0 top-0 bottom-4 w-12 bg-linear-to-r from-white to-transparent z-20 pointer-events-none"
            />
          )}
          {showRightFade && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-0 top-0 bottom-4 w-12 bg-linear-to-l from-white to-transparent z-20 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide scroll-smooth -mx-4 px-4"
        >
          {sections.map((section, idx) => (
            <motion.button
              key={section.id}
              data-id={section.id}
              initial={idx === 0 ? {} : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setActiveSection(section.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-2xl whitespace-nowrap transition-all duration-300 shrink-0 ${activeSection === section.id
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-700 bg-gray-50/50"
                }`}
            >
              {activeSection === section.id && (
                <motion.div
                  layoutId="active-tab-mobile"
                  className="absolute inset-0 bg-blue-50 border border-blue-100 rounded-2xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <section.icon className={`w-4 h-4 ${activeSection === section.id ? "text-blue-600" : "text-gray-400"}`} />
              <span className="text-sm font-semibold uppercase tracking-tight">{section.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Version Desktop : Liste verticale classique */}
      <nav className="hidden lg:block space-y-1">
        {sections.map((section) => (
          <button
            key={v4()}
            onClick={() => setActiveSection(section.id)}
            className={`group relative w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeSection === section.id
              ? "bg-blue-50 text-blue-700 font-bold shadow-sm border border-blue-100/50"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
          >
            <div className={`p-1.5 rounded-lg transition-colors ${activeSection === section.id ? "bg-blue-100/50" : "bg-gray-100/50 group-hover:bg-gray-200/50"
              }`}>
              <section.icon className={`w-4 h-4 ${activeSection === section.id ? "text-blue-600" : "text-gray-500"}`} />
            </div>
            <span className="text-sm uppercase tracking-wider font-bold">{section.label}</span>

            {activeSection === section.id && (
              <motion.div
                layoutId="active-indicator"
                className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full"
              />
            )}
          </button>
        ))}
      </nav>
    </>
  );
}
