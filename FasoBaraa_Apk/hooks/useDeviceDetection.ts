import { useEffect, useState } from 'react';

/**
 * Hook pour détecter si l'utilisateur est sur un appareil mobile
 * 
 * Utilise deux critères :
 * 1. Largeur d'écran < 768px (breakpoint mobile standard)
 * 2. User Agent contenant des mots-clés mobiles
 * 
 * Utilisation :
 * ```tsx
 * const { isMobile } = useDeviceDetection();
 * 
 * if (isMobile) {
 *     // Logique mobile
 * } else {
 *     // Logique desktop
 * }
 * ```
 * 
 * @returns {Object} État de détection
 * @returns {boolean} isMobile - True si l'appareil est mobile
 */
export function useDeviceDetection() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkDevice = () => {
            // Vérifier la largeur d'écran (< 768px = mobile)
            const isMobileScreen = window.innerWidth < 768;

            // Vérifier le user agent pour les appareils mobiles
            const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                navigator.userAgent
            );

            // Considérer comme mobile si l'un des deux critères est vrai
            setIsMobile(isMobileScreen || isMobileUA);
        };

        // Vérifier au montage
        checkDevice();

        // Réévaluer lors du redimensionnement de la fenêtre
        window.addEventListener('resize', checkDevice);

        // Nettoyer l'écouteur au démontage
        return () => window.removeEventListener('resize', checkDevice);
    }, []);

    return { isMobile };
}
