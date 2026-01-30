// Importation des hooks React nécessaires
// useEffect → pour exécuter du code lors de changements d’état ou de montage
// useRef → pour obtenir une référence directe à un élément DOM (ici, un <textarea>)
import { useEffect, useRef } from "react";

/**
 * 🔹 Hook personnalisé qui ajuste automatiquement la hauteur d’un <textarea>
 * en fonction de son contenu.
 *
 * Le principe : on met temporairement la hauteur à 0, puis on la réajuste
 * à la hauteur totale du contenu (scrollHeight).
 * Cela permet d’avoir un textarea qui grandit automatiquement à mesure que
 * l’utilisateur tape du texte.
 *
 * Exemple d’utilisation :
 * const textareaRef = useAutosizeTextareaHeight({ value });
 * <textarea ref={textareaRef} className="resize-none overflow-hidden" />
 */
export const useAutosizeTextareaHeight = ({ value }: { value: string }) => {
  // Création d’une référence vers le textarea
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Fonction qui ajuste la hauteur du textarea à son contenu
  const resizeHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Étape 1 : on réinitialise la hauteur à 0 pour recalculer depuis zéro
      textarea.style.height = "0px";
      // Étape 2 : on redéfinit la hauteur à la taille du contenu (scrollHeight)
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  // 🔸 Effet : à chaque changement de valeur (texte saisi),
  // on réajuste la hauteur du textarea.
  useEffect(() => {
    resizeHeight();
  }, [value]);

  // 🔸 Effet : lorsqu’on redimensionne la fenêtre,
  // on ajuste aussi la hauteur pour éviter un affichage incorrect.
  useEffect(() => {
    window.addEventListener("resize", resizeHeight);
    // Nettoyage : on supprime l’écouteur d’événement lors du démontage
    return () => window.removeEventListener("resize", resizeHeight);
  }, []);

  // On retourne la référence du textarea pour qu’elle soit utilisée dans le composant parent.
  return textareaRef;
};
