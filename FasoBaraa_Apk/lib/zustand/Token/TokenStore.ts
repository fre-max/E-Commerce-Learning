// Store Zustand pour la gestion des jetons côté client
import { TokenTransaction } from '@/Types/tokens';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { syncFirestore } from './middleware/syncFirestore';

/**
 * État du store de jetons
 */
interface TokenState {
    // Solde actuel de jetons
    balance: number;

    // Total gagné
    totalEarned: number;

    // Total dépensé
    totalSpent: number;

    // Nombre de parrainages
    referralCount: number;

    // Historique des transactions
    transactions: TokenTransaction[];

    // État de chargement
    isLoading: boolean;

    // Erreur éventuelle
    error: string | null;

    // Dernière mise à jour
    lastUpdated: string | null;

    // ID de l'utilisateur (pour le scoping)
    userId: string;
}

/**
 * Actions du store de jetons
 */
interface TokenActions {
    // Initialiser le store avec un userId
    initialize: (userId: string) => void;

    // Récupérer le solde de jetons
    fetchBalance: () => Promise<void>;

    // Consommer des jetons
    consumeTokens: (
        amount: number,
        reason: string,
        featureId: string,
        metadata?: any
    ) => Promise<boolean>;

    // Ajouter des jetons (après achat)
    addTokens: (amount: number, reason: string, paymentId?: string) => Promise<void>;

    // Récupérer l'historique des transactions
    fetchTransactionHistory: (limit?: number, offset?: number) => Promise<void>;

    // Vérifier si l'utilisateur a assez de jetons
    hasEnoughTokens: (amount: number) => boolean;

    // Réinitialiser l'erreur
    resetError: () => void;

    // Mettre à jour le solde localement (optimistic update)
    updateBalanceLocally: (newBalance: number) => void;

    // Réinitialiser le store
    reset: () => void;
}

export type TokenStore = TokenState & TokenActions;

/**
 * État initial du store
 */
const initialState: TokenState = {
    balance: 0,
    totalEarned: 0,
    totalSpent: 0,
    referralCount: 0,
    transactions: [],
    isLoading: false,
    error: null,
    lastUpdated: null,
    userId: 'anon',
};

/**
 * Store React de gestion des jetons avec scoping utilisateur
 * ✅ Synchronisation automatique avec Firestore via syncFirestore
 */
export const useTokenStore = create<TokenState & TokenActions>()(
    syncFirestore(
        persist(
            (set, get) => ({
                ...initialState,

                // Initialiser avec un userId
                initialize: (userId: string) => {
                    const currentUserId = get().userId;
                    if (currentUserId !== userId) {
                        set({ ...initialState, userId });
                    }
                },

                // Récupérer le solde de jetons
                fetchBalance: async () => {
                    set({ isLoading: true, error: null });

                    try {
                        const response = await fetch('/api/tokens/balance');

                        if (!response.ok) {
                            throw new Error('Erreur lors de la récupération du solde');
                        }

                        const data = await response.json();

                        set({
                            balance: data.balance,
                            totalEarned: data.totalEarned,
                            totalSpent: data.totalSpent,
                            referralCount: data.referralCount || 0,
                            lastUpdated: data.lastUpdated,
                            isLoading: false,
                        });
                    } catch (error) {
                        set({
                            error: error instanceof Error ? error.message : 'Erreur inconnue',
                            isLoading: false,
                        });
                    }
                },

                // Consommer des jetons
                consumeTokens: async (amount, reason, featureId, metadata) => {
                    const currentBalance = get().balance;

                    // Vérification côté client (optimistic)
                    if (currentBalance < amount) {
                        set({ error: 'Solde de jetons insuffisant' });
                        return false;
                    }

                    set({ isLoading: true, error: null });

                    try {
                        const response = await fetch('/api/tokens/consume', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                amount,
                                reason,
                                featureId,
                                metadata,
                            }),
                        });

                        const data = await response.json();

                        if (!response.ok) {
                            throw new Error(data.message || 'Erreur lors de la consommation des jetons');
                        }

                        // Mise à jour du solde
                        set({
                            balance: data.newBalance,
                            isLoading: false,
                        });

                        // Rafraîchir l'historique
                        get().fetchTransactionHistory(10);

                        return true;
                    } catch (error) {
                        set({
                            error: error instanceof Error ? error.message : 'Erreur inconnue',
                            isLoading: false,
                        });
                        return false;
                    }
                },

                // Ajouter des jetons
                addTokens: async (amount, reason, paymentId) => {
                    set({ isLoading: true, error: null });

                    try {
                        const response = await fetch('/api/tokens/add', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                amount,
                                reason,
                                paymentId,
                            }),
                        });

                        const data = await response.json();

                        if (!response.ok) {
                            throw new Error(data.message || 'Erreur lors de l\'ajout des jetons');
                        }

                        // Mise à jour du solde
                        set({
                            balance: data.newBalance,
                            isLoading: false,
                        });

                        // Rafraîchir l'historique
                        get().fetchTransactionHistory(10);
                    } catch (error) {
                        set({
                            error: error instanceof Error ? error.message : 'Erreur inconnue',
                            isLoading: false,
                        });
                    }
                },

                // Récupérer l'historique des transactions
                fetchTransactionHistory: async (limit = 20, offset = 0) => {
                    set({ isLoading: true, error: null });

                    try {
                        const response = await fetch(
                            `/api/tokens/history?limit=${limit}&offset=${offset}`
                        );

                        if (!response.ok) {
                            throw new Error('Erreur lors de la récupération de l\'historique');
                        }

                        const data = await response.json();

                        set({
                            transactions: data.transactions,
                            isLoading: false,
                        });
                    } catch (error) {
                        set({
                            error: error instanceof Error ? error.message : 'Erreur inconnue',
                            isLoading: false,
                        });
                    }
                },

                // Vérifier si l'utilisateur a assez de jetons
                hasEnoughTokens: (amount) => {
                    return get().balance >= amount;
                },

                // Réinitialiser l'erreur
                resetError: () => {
                    set({ error: null });
                },

                // Mise à jour optimiste du solde
                updateBalanceLocally: (newBalance) => {
                    set({ balance: newBalance });
                },

                // Réinitialiser le store
                reset: () => {
                    const userId = get().userId;
                    set({ ...initialState, userId });
                },
            }),
            {
                name: 'token-storage',
                // Partition par userId
                partialize: (state) => ({
                    balance: state.balance,
                    totalEarned: state.totalEarned,
                    totalSpent: state.totalSpent,
                    referralCount: state.referralCount,
                    transactions: state.transactions,
                    lastUpdated: state.lastUpdated,
                    userId: state.userId,
                }),
            }
        ),
        'Tokens' // ✅ Nom du store dans Firestore
    )
);
