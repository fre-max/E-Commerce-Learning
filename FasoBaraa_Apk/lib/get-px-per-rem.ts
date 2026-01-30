/**
 * 🔹 Fonction utilitaire pour obtenir le nombre de pixels correspondant à 1rem
 * dans le contexte actuel du document.
 *
 * En CSS, 1rem correspond à la taille de la police de l’élément <html> ou <body>.
 * Cette fonction permet de récupérer cette valeur en pixels, utile pour calculs JS.
 */
export const getPxPerRem = () => {
  // Récupère l'élément <body> du document
  const bodyComputedStyle = getComputedStyle(
    document.querySelector("body")! // "!" indique que body est forcément présent
  ) as any; // Type any pour accéder dynamiquement à "font-size"

  // Convertit la valeur récupérée (ex: "16px") en nombre flottant
  // Si la valeur est invalide, on retourne par défaut 16 pixels
  return parseFloat(bodyComputedStyle["font-size"]) || 16;
};
