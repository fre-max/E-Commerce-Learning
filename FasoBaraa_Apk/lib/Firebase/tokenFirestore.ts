// Utilitaires pour la gestion des jetons dans Firestore
import { TokenAccount, TokenTransaction } from '@/Types/tokens';
import { getApps, initializeApp } from 'firebase/app';
import {
    addDoc,
    collection,
    doc,
    limit as firestoreLimit,
    getDoc,
    getDocs,
    getFirestore,
    orderBy,
    query,
    runTransaction,
    serverTimestamp,
    setDoc,
    Timestamp
} from 'firebase/firestore';
import { FREE_TOKENS_ON_SIGNUP, TransactionStatus, TransactionType } from '../TokenConfig/tokenConfig';

// Initialiser Firebase si ce n'est pas déjà fait
const firebaseConfig = {
    apiKey: process.env.bara_api,
    authDomain: process.env.bara_Domain,
    projectId: process.env.bara_Id,
    storageBucket: process.env.bara_storage,
    messagingSenderId: process.env.bara_messagingSenderId,
    appId: process.env.bara_appId,
    measurementId: process.env.bara_measurementId
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

/**
 * Récupère le compte de jetons d'un utilisateur
 * @param userId - ID de l'utilisateur
 * @returns Le compte de jetons ou null si non trouvé
 */
export async function getTokenAccount(userId: string): Promise<TokenAccount | null> {
    try {
        const accountRef = doc(db, 'users', userId, 'tokenAccount', 'main');
        const accountSnap = await getDoc(accountRef);

        if (accountSnap.exists()) {
            return accountSnap.data() as TokenAccount;
        }

        return null;
    } catch (error) {
        console.error('Erreur lors de la récupération du compte de jetons:', error);
        throw error;
    }
}

/**
 * Crée un compte de jetons pour un nouvel utilisateur
 * @param userId - ID de l'utilisateur
 * @returns Le compte de jetons créé
 */
export async function createTokenAccount(userId: string): Promise<TokenAccount> {
    try {
        const accountRef = doc(db, 'users', userId, 'tokenAccount', 'main');

        const newAccount: TokenAccount = {
            userId,
            balance: FREE_TOKENS_ON_SIGNUP,
            totalEarned: FREE_TOKENS_ON_SIGNUP,
            totalSpent: 0,
            lastUpdated: Timestamp.now(),
            createdAt: Timestamp.now(),
        };

        await setDoc(accountRef, newAccount);

        // Créer une transaction pour le bonus d'inscription
        await createTransaction({
            userId,
            type: TransactionType.SIGNUP_BONUS,
            amount: FREE_TOKENS_ON_SIGNUP,
            balance: FREE_TOKENS_ON_SIGNUP,
            reason: 'Bonus d\'inscription',
            status: TransactionStatus.COMPLETED,
        });

        return newAccount;
    } catch (error) {
        console.error('Erreur lors de la création du compte de jetons:', error);
        throw error;
    }
}

/**
 * Récupère ou crée le compte de jetons d'un utilisateur
 * @param userId - ID de l'utilisateur
 * @returns Le compte de jetons
 */
export async function getOrCreateTokenAccount(userId: string): Promise<TokenAccount> {
    let account = await getTokenAccount(userId);

    if (!account) {
        account = await createTokenAccount(userId);
    }

    return account;
}

/**
 * Consomme des jetons de manière atomique
 * @param userId - ID de l'utilisateur
 * @param amount - Nombre de jetons à consommer
 * @param reason - Raison de la consommation
 * @param featureId - ID de la fonctionnalité
 * @param metadata - Métadonnées optionnelles
 * @returns Le nouveau solde et l'ID de la transaction
 */
export async function consumeTokens(
    userId: string,
    amount: number,
    reason: string,
    featureId?: string,
    metadata?: any
): Promise<{ newBalance: number; newTotalSpent: number; newTotalEarned: number; transactionId: string }> {
    try {
        const accountRef = doc(db, 'users', userId, 'tokenAccount', 'main');

        // Transaction atomique pour garantir la cohérence
        const result = await runTransaction(db, async (transaction) => {
            const accountDoc = await transaction.get(accountRef);

            if (!accountDoc.exists()) {
                throw new Error('Compte de jetons non trouvé');
            }

            const account = accountDoc.data() as TokenAccount;

            // Vérifier le solde
            if (account.balance < amount) {
                throw new Error('Solde de jetons insuffisant');
            }

            // Calculer le nouveau solde
            const newBalance = account.balance - amount;
            const newTotalSpent = account.totalSpent + amount;

            // Mettre à jour le compte
            transaction.update(accountRef, {
                balance: newBalance,
                totalSpent: newTotalSpent,
                lastUpdated: serverTimestamp(),
            });

            // Créer la transaction
            const transactionRef = doc(collection(db, 'users', userId, 'tokenTransactions'));
            const transactionData: Omit<TokenTransaction, 'id'> = {
                userId,
                type: TransactionType.SPEND,
                amount: -amount,
                balance: newBalance,
                reason,
                featureId: featureId as any,
                metadata,
                status: TransactionStatus.COMPLETED,
                createdAt: Timestamp.now(),
            };

            transaction.set(transactionRef, transactionData);

            return { newBalance, newTotalSpent, newTotalEarned: account.totalEarned, transactionId: transactionRef.id };
        });

        return result;
    } catch (error) {
        console.error('Erreur lors de la consommation des jetons:', error);
        throw error;
    }
}

/**
 * Ajoute des jetons de manière atomique
 * @param userId - ID de l'utilisateur
 * @param amount - Nombre de jetons à ajouter
 * @param reason - Raison de l'ajout
 * @param type - Type de transaction
 * @param metadata - Métadonnées optionnelles
 * @returns Le nouveau solde et l'ID de la transaction
 */
export async function addTokens(
    userId: string,
    amount: number,
    reason: string,
    type: TransactionType = TransactionType.EARN,
    metadata?: any
): Promise<{ newBalance: number; newTotalEarned: number; newTotalSpent: number; transactionId: string }> {
    try {
        const accountRef = doc(db, 'users', userId, 'tokenAccount', 'main');

        // Transaction atomique
        const result = await runTransaction(db, async (transaction) => {
            const accountDoc = await transaction.get(accountRef);

            if (!accountDoc.exists()) {
                throw new Error('Compte de jetons non trouvé');
            }

            const account = accountDoc.data() as TokenAccount;

            // Calculer le nouveau solde
            const newBalance = account.balance + amount;
            const newTotalEarned = account.totalEarned + amount;

            // Mettre à jour le compte
            transaction.update(accountRef, {
                balance: newBalance,
                totalEarned: newTotalEarned,
                lastUpdated: serverTimestamp(),
            });

            // Créer la transaction
            const transactionRef = doc(collection(db, 'users', userId, 'tokenTransactions'));
            const transactionData: Omit<TokenTransaction, 'id'> = {
                userId,
                type,
                amount,
                balance: newBalance,
                reason,
                metadata,
                status: TransactionStatus.COMPLETED,
                createdAt: Timestamp.now(),
            };

            transaction.set(transactionRef, transactionData);

            return { newBalance, newTotalEarned, newTotalSpent: account.totalSpent, transactionId: transactionRef.id };
        });

        return result;
    } catch (error) {
        console.error('Erreur lors de l\'ajout des jetons:', error);
        throw error;
    }
}

/**
 * Crée une transaction de jetons
 * @param transactionData - Données de la transaction
 * @returns L'ID de la transaction créée
 */
async function createTransaction(
    transactionData: Omit<TokenTransaction, 'id' | 'createdAt'>
): Promise<string> {
    try {
        const transactionRef = await addDoc(
            collection(db, 'users', transactionData.userId, 'tokenTransactions'),
            {
                ...transactionData,
                createdAt: serverTimestamp(),
            }
        );

        return transactionRef.id;
    } catch (error) {
        console.error('Erreur lors de la création de la transaction:', error);
        throw error;
    }
}

/**
 * Récupère l'historique des transactions d'un utilisateur
 * @param userId - ID de l'utilisateur
 * @param limitCount - Nombre maximum de transactions à récupérer
 * @param offset - Décalage pour la pagination
 * @returns Liste des transactions
 */
export async function getTransactionHistory(
    userId: string,
    limitCount: number = 20,
    offset: number = 0
): Promise<TokenTransaction[]> {
    try {
        const transactionsRef = collection(db, 'users', userId, 'tokenTransactions');
        const q = query(
            transactionsRef,
            orderBy('createdAt', 'desc'),
            firestoreLimit(limitCount)
        );

        const querySnapshot = await getDocs(q);

        const transactions: TokenTransaction[] = [];
        querySnapshot.forEach((doc) => {
            transactions.push({
                id: doc.id,
                ...doc.data(),
            } as TokenTransaction);
        });

        return transactions;
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'historique:', error);
        throw error;
    }
}

/**
 * Synchronise le compte avec Redis pour le cache
 * @param userId - ID de l'utilisateur
 * @param accountData - Données du compte à mettre en cache
 */
export async function syncAccountToRedis(userId: string, accountData: { balance: number; totalEarned: number; totalSpent: number; referralCount?: number; lastUpdated: string }): Promise<void> {
    try {
        const { redis } = await import('../redis/redis');

        // Mettre en cache les données complètes avec un TTL de 5 minutes
        await redis.setex(`token:account:${userId}`, 300, JSON.stringify(accountData));
    } catch (error) {
        console.error('Erreur lors de la synchronisation avec Redis:', error);
        // Ne pas bloquer si Redis échoue
    }
}

/**
 * @deprecated Utiliser syncAccountToRedis à la place
 */
export async function syncBalanceToRedis(userId: string, balance: number): Promise<void> {
    // Backward compatibility shim - Fetch needed data or just warn
    // For now, we won't fully implement fetching here to avoid circular dependencies
    // Ideally update all callsites.
    console.warn('syncBalanceToRedis is deprecated. Use syncAccountToRedis');
}

/**
 * Récupère le compte depuis Redis (cache)
 * @param userId - ID de l'utilisateur
 * @returns Les données du compte en cache ou null
 */
// export async function getAccountFromRedis(userId: string): Promise<{ balance: number; totalEarned: number; totalSpent: number; lastUpdated: string } | null> {
//     try {
//         const { redis } = await import('../redis/redis');

//         const data = await redis.get(`token:account:${userId}`);
//         console.log("data", data)
//         if (!data) return null;

//         try {
//             // return JSON.parse(data as string);
//         } catch (parseError) {
//             console.warn(`[Cache Warning] Invalid JSON for user ${userId}, clearing cache.`, parseError);
//             await redis.del(`token:account:${userId}`);
//             return null;
//         }
//     } catch (error) {
//         console.error('Erreur lors de la récupération depuis Redis:', error);
//         return null;
//     }
// }

/**
 * @deprecated Utiliser getAccountFromRedis à la place
 */
// export async function getBalanceFromRedis(userId: string): Promise<number | null> {
//     const account = await getAccountFromRedis(userId);
//     return account ? account.balance : null;
// }
