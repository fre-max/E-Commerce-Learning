// Hook personnalisé pour faciliter l'utilisation du système de jetons
'use client';

import { FeatureId } from '@/lib/TokenConfig/tokenConfig';
import { useTokenStore } from '@/lib/zustand/StoreContext';
import { useEffect } from 'react';

/**
 * Hook pour gérer les jetons
 * Fournit des méthodes simplifiées pour interagir avec le système de jetons
 */
export function useTokens() {
    const {
        balance,
        totalEarned,
        totalSpent,
        transactions,
        isLoading,
        error,
        lastUpdated,
        fetchBalance,
        consumeTokens,
        addTokens,
        fetchTransactionHistory,
        hasEnoughTokens,
        resetError,
        updateBalanceLocally,
    } = useTokenStore();

    // Charger le solde au montage du composant
    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    /**
     * Consomme des jetons pour une fonctionnalité
     * @param featureId - ID de la fonctionnalité
     * @param amount - Nombre de jetons à consommer
     * @param reason - Raison de la consommation
     * @param metadata - Métadonnées optionnelles
     * @returns true si succès, false sinon
     */
    const consume = async (
        featureId: FeatureId,
        amount: number,
        reason: string,
        metadata?: any
    ): Promise<boolean> => {
        return await consumeTokens(amount, reason, featureId, metadata);
    };

    /**
     * Vérifie si l'utilisateur peut utiliser une fonctionnalité
     * @param requiredTokens - Nombre de jetons requis
     * @returns true si l'utilisateur a assez de jetons
     */
    const canUseFeature = (requiredTokens: number): boolean => {
        return hasEnoughTokens(requiredTokens);
    };

    /**
     * Rafraîchit le solde depuis le serveur
     */
    const refresh = async (): Promise<void> => {
        await fetchBalance();
    };

    /**
     * Récupère l'historique des transactions
     * @param limit - Nombre de transactions à récupérer
     */
    const getHistory = async (limit: number = 20): Promise<void> => {
        await fetchTransactionHistory(limit);
    };

    return {
        // État
        balance,
        totalEarned,
        totalSpent,
        transactions,
        isLoading,
        error,
        lastUpdated,

        // Actions
        consume,
        canUseFeature,
        refresh,
        getHistory,
        resetError,
        updateBalanceLocally,

        // Utilitaires
        hasEnoughTokens,
    };
}
