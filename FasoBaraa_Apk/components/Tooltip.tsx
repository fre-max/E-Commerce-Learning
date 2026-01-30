"use client"; // Indique que ce composant doit être rendu côté client (Next.js 13+)

// Importation des hooks React et de createPortal pour créer un tooltip hors du DOM courant
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * 🔹 Composant Tooltip simple.
 * Affiche un texte de tooltip centré sous les enfants lors du survol ou du focus.
 *
 * @example
 * <Tooltip text="Tooltip Text">
 *   <div>Hello</div>
 * </Tooltip>
 */
export const Tooltip = ({
  text, // Texte affiché dans le tooltip
  children, // Éléments enfants autour desquels le tooltip apparaît
}: {
  text: string;
  children: React.ReactNode;
}) => {
  // Référence vers le span englobant les enfants
  const spanRef = useRef<HTMLSpanElement>(null);
  // Référence vers le tooltip lui-même
  const tooltipRef = useRef<HTMLDivElement>(null);

  // État pour stocker la position du tooltip en pixels
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });

  // État pour savoir si le tooltip est visible
  const [show, setShow] = useState(false);
  const showTooltip = () => setShow(true); // Afficher le tooltip
  const hideTooltip = () => setShow(false); // Cacher le tooltip

  // 🔸 Effet pour calculer la position du tooltip lorsqu'il devient visible
  useEffect(() => {
    const span = spanRef.current;
    const tooltip = tooltipRef.current;
    if (span && tooltip) {
      const rect = span.getBoundingClientRect(); // Récupère la position et taille du span
      const TOP_OFFSET = 6; // Décalage vertical en pixels
      const newTop = rect.top + rect.height + TOP_OFFSET; // Position verticale sous l'élément
      const newLeft = rect.left - tooltip.offsetWidth / 2 + rect.width / 2; // Centré horizontalement
      setTooltipPos({
        top: newTop,
        left: newLeft,
      });
    }
  }, [show]); // Recalculer uniquement quand le tooltip est affiché

  return (
    <span
      ref={spanRef} // Span qui englobe les enfants et déclenche le tooltip
      onMouseEnter={showTooltip} // Affiche au survol
      onMouseLeave={hideTooltip} // Cache au sortir du survol
      onFocus={showTooltip} // Affiche au focus clavier
      onBlur={hideTooltip} // Cache au blur
      onClick={hideTooltip} // Cache au clic (cas edge où l’élément bouge)
    >
      {children}
      {show &&
        // Utilisation de createPortal pour rendre le tooltip dans le body
        // afin d’éviter les problèmes de overflow ou z-index
        createPortal(
          <div
            ref={tooltipRef} // Référence vers le div du tooltip
            role="tooltip" // Accessibilité ARIA
            className="absolute left-0 top-0 z-10 w-max rounded-md bg-gray-600 px-2 py-0.5 text-sm text-white"
            style={{
              left: `${tooltipPos.left}px`, // Position horizontale calculée
              top: `${tooltipPos.top}px`, // Position verticale calculée
            }}
          >
            {text} {/* Texte affiché dans le tooltip */}
          </div>,
          document.body // Render dans le body pour éviter la hiérarchie DOM
        )}
    </span>
  );
};
