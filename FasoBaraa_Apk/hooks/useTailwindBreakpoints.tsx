// Importation des hooks React nécessaires
// useState → pour stocker l’état des breakpoints
// useEffect → pour exécuter du code au montage et lors des changements
import { useEffect, useState } from "react";

// Définition des breakpoints Tailwind par défaut en pixels
// On utilise un enum TypeScript pour faciliter l’accès par nom
const enum TailwindBreakpoint {
  sm = 640, // Petit écran
  md = 768, // Moyen écran
  lg = 1024, // Grand écran
  xl = 1280, // Extra-large
  "2xl" = 1536, // Très grand écran
}

// Hook personnalisé pour détecter les breakpoints Tailwind actifs
export const useTailwindBreakpoints = () => {
  // États booléens pour savoir si la largeur de l'écran correspond à chaque breakpoint
  const [isSm, setIsSm] = useState(false);
  const [isMd, setIsMd] = useState(false);
  const [isLg, setIsLg] = useState(false);
  const [isXl, setIsXl] = useState(false);
  const [is2xl, setIs2xl] = useState(false);

  // Effet qui s'exécute une seule fois au montage du composant
  useEffect(() => {
    // Fonction qui met à jour l’état des breakpoints en fonction de la largeur de l’écran
    const handleResize = () => {
      const screenWidth = window.innerWidth; // Largeur actuelle de la fenêtre
      setIsSm(screenWidth >= TailwindBreakpoint.sm); // sm actif ?
      setIsMd(screenWidth >= TailwindBreakpoint.md); // md actif ?
      setIsLg(screenWidth >= TailwindBreakpoint.lg); // lg actif ?
      setIsXl(screenWidth >= TailwindBreakpoint.xl); // xl actif ?
      setIs2xl(screenWidth >= TailwindBreakpoint["2xl"]); // 2xl actif ?
    };

    // Appel initial pour définir correctement les états dès le montage
    handleResize();

    // Ajout d’un listener pour mettre à jour les breakpoints lors du redimensionnement
    window.addEventListener("resize", handleResize);

    // Nettoyage : suppression du listener lors du démontage
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Retourne un objet avec les états des breakpoints
  return { isSm, isMd, isLg, isXl, is2xl };
};
