"use client";

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface ProtectedRouteProps {
    children: React.ReactNode;
    redirectTo?: string;
    loadingComponent?: React.ReactNode;
}

/**
 * Composant de protection des routes côté client
 * Redirige automatiquement vers /Connexion si l'utilisateur n'est pas authentifié
 * 
 * Utilisation :
 * ```tsx
 * export default function MaPage() {
 *     return (
 *         <ProtectedRoute>
 *             <div>Contenu protégé</div>
 *         </ProtectedRoute>
 *     );
 * }
 * ```
 * 
 * @param {React.ReactNode} children - Contenu à protéger
 * @param {string} redirectTo - URL de redirection (défaut: /Connexion)
 * @param {React.ReactNode} loadingComponent - Composant de chargement personnalisé
 */
export function ProtectedRoute({
    children,
    redirectTo = '/Connexion',
    loadingComponent
}: ProtectedRouteProps) {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Rediriger si non authentifié une fois le chargement terminé
        if (!loading && !isAuthenticated) {
            console.log('🔒 [ProtectedRoute] Utilisateur non authentifié - Redirection vers', redirectTo);
            router.push(redirectTo);
        }
    }, [isAuthenticated, loading, router, redirectTo]);

    // Afficher le loader pendant la vérification
    if (loading) {
        return loadingComponent || (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Vérification de l'authentification...</p>
                </div>
            </div>
        );
    }

    // Ne rien afficher si non authentifié (redirection en cours)
    if (!isAuthenticated) {
        return null;
    }

    // Afficher le contenu protégé
    return <>{children}</>;
}
