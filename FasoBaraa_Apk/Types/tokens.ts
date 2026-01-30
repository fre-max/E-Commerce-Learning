// Types TypeScript pour le système de jetons

import { FeatureId, TransactionStatus, TransactionType } from '@/lib/TokenConfig/tokenConfig';
import { Timestamp } from 'firebase/firestore';

/**
 * Compte de jetons d'un utilisateur
 */
export interface TokenAccount {
    userId: string;
    balance: number; // Solde actuel
    totalEarned: number; // Total gagné (achats + bonus)
    totalSpent: number; // Total dépensé
    referralCount?: number; // Nombre de parrainages
    lastUpdated: Timestamp;
    createdAt: Timestamp;
}

/**
 * Transaction de jetons
 */
export interface TokenTransaction {
    id: string;
    userId: string;
    type: TransactionType;
    amount: number; // Positif pour gain, négatif pour dépense
    balance: number; // Solde après transaction
    reason: string; // Description de la transaction
    featureId?: FeatureId; // ID de la fonctionnalité utilisée
    metadata?: TokenTransactionMetadata;
    status: TransactionStatus;
    createdAt: Timestamp;
    updatedAt?: Timestamp;
}

/**
 * Métadonnées optionnelles d'une transaction
 */
export interface TokenTransactionMetadata {
    cvId?: string;
    lettreId?: string;
    emailId?: string;
    jobId?: string;
    paymentId?: string;
    refundReason?: string;
    ipAddress?: string;
    userAgent?: string;
    [key: string]: any;
}

/**
 * Requête de consommation de jetons
 */
export interface ConsumeTokensRequest {
    amount: number;
    reason: string;
    featureId: FeatureId;
    metadata?: TokenTransactionMetadata;
}

/**
 * Réponse de consommation de jetons
 */
export interface ConsumeTokensResponse {
    success: boolean;
    newBalance: number;
    transactionId: string;
    message?: string;
}

/**
 * Requête d'ajout de jetons
 */
export interface AddTokensRequest {
    amount: number;
    reason: string;
    type?: TransactionType;
    paymentId?: string;
    metadata?: TokenTransactionMetadata;
}

/**
 * Réponse d'ajout de jetons
 */
export interface AddTokensResponse {
    success: boolean;
    newBalance: number;
    transactionId: string;
    message?: string;
}

/**
 * Réponse de solde de jetons
 */
export interface TokenBalanceResponse {
    balance: number;
    totalEarned: number;
    totalSpent: number;
    lastUpdated: string;
}

/**
 * Réponse d'historique de transactions
 */
export interface TokenHistoryResponse {
    transactions: TokenTransaction[];
    hasMore: boolean;
    total: number;
}

/**
 * Paramètres de requête d'historique
 */
export interface TokenHistoryParams {
    limit?: number;
    offset?: number;
    type?: TransactionType;
    startDate?: Date;
    endDate?: Date;
}

/**
 * Erreur de jetons
 */
export interface TokenError {
    code: string;
    message: string;
    details?: any;
}
