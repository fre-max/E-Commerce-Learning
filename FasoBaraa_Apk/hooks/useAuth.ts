import auth from '@/lib/Firebase/Firebase.config';
import { User, onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';

/**
 * Hook personnalisé pour gérer l'état d'authentification
 * 
 * Utilisation :
 * ```tsx
 * const { user, loading, isAuthenticated } = useAuth();
 * 
 * if (loading) return <div>Chargement...</div>;
 * if (!isAuthenticated) return <div>Non connecté</div>;
 * ```
 * 
 * @returns {Object} État d'authentification
 * @returns {User | null} user - Utilisateur Firebase actuel
 * @returns {boolean} loading - État de chargement
 * @returns {boolean} isAuthenticated - True si l'utilisateur est connecté
 */
export function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Écouter les changements d'état d'authentification
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        // Nettoyer l'écouteur au démontage
        return () => unsubscribe();
    }, []);

    return {
        user,
        loading,
        isAuthenticated: !!user
    };
}
