// Configuration centralisée du système de jetons
// Ce fichier contient tous les coûts en jetons pour les différentes fonctionnalités

/**
 * Coûts en jetons pour chaque fonctionnalité
 * Ces valeurs sont configurables et peuvent être ajustées selon les besoins
 */
export const TOKEN_COSTS = {
    // Génération de documents avec IA
    CV_GENERATION: 10,
    LETTER_GENERATION: 8,
    EMAIL_GENERATION: 5,

    // Téléchargements
    PDF_DOWNLOAD: 3,

    // Fonctionnalités IA avancées
    AI_OPPORTUNITY_ANALYSIS: 12,

    // CV pré-configurés
    CV_PRECONFIG_CREATE: 15,
    CV_PRECONFIG_USE: 8,

    // Mails pré-configurés
    EMAIL_PRECONFIG_CREATE: 10,
    EMAIL_PRECONFIG_USE: 5,

    // Lettres pré-configurées
    LETTER_PRECONFIG_CREATE: 12,
    LETTER_PRECONFIG_USE: 6,
} as const;

/**
 * Packs de jetons disponibles à l'achat
 * price: prix en FCFA (à ajuster selon la devise)
 * bonus: jetons bonus offerts avec l'achat
 */
export const TOKEN_PACKS = [
    {
        id: 'pack_100',
        tokens: 100,
        price: 2500, // 2500 FCFA
        bonus: 0,
        popular: false
    },
    {
        id: 'pack_500',
        tokens: 500,
        price: 10000, // 10000 FCFA
        bonus: 50,
        popular: true
    },
    {
        id: 'pack_1000',
        tokens: 1000,
        price: 18000, // 18000 FCFA
        bonus: 150,
        popular: false
    },
    {
        id: 'pack_2500',
        tokens: 2500,
        price: 40000, // 40000 FCFA
        bonus: 500,
        popular: false
    },
] as const;

/**
 * Nombre de jetons gratuits offerts à l'inscription
 */
export const FREE_TOKENS_ON_SIGNUP = 250;

/**
 * Configuration du rate limiting
 */
export const RATE_LIMIT_CONFIG = {
    // Nombre maximum de consommations de jetons par minute
    MAX_CONSUME_PER_MINUTE: 10,

    // Nombre maximum de requêtes de solde par minute
    MAX_BALANCE_CHECK_PER_MINUTE: 30,

    // Durée du blocage en cas d'abus (en secondes)
    BLOCK_DURATION: 300, // 5 minutes
} as const;

/**
 * Configuration Ligdicash (à compléter lors de l'intégration)
 */
export const LIGDICASH_CONFIG = {
    // Ces valeurs seront renseignées lors de l'intégration de Ligdicash
    API_URL: process.env.LIGDICASH_API_URL || '',
    MERCHANT_ID: process.env.LIGDICASH_MERCHANT_ID || '',
    API_KEY: process.env.LIGDICASH_API_KEY || '',
    CALLBACK_URL: process.env.LIGDICASH_CALLBACK_URL || '',
} as const;

/**
 * Types de transactions
 */
export enum TransactionType {
    EARN = 'EARN',           // Gain de jetons (achat, bonus)
    SPEND = 'SPEND',         // Dépense de jetons
    REFUND = 'REFUND',       // Remboursement
    BONUS = 'BONUS',         // Bonus offert
    SIGNUP_BONUS = 'SIGNUP_BONUS', // Bonus d'inscription
}

/**
 * Statuts de transaction
 */
export enum TransactionStatus {
    PENDING = 'PENDING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
    REFUNDED = 'REFUNDED',
}

/**
 * IDs des fonctionnalités pour le tracking
 */
export enum FeatureId {
    CV_GENERATION = 'cv_generation',
    LETTER_GENERATION = 'letter_generation',
    EMAIL_GENERATION = 'email_generation',
    PDF_DOWNLOAD = 'pdf_download',
    AI_OPPORTUNITY_ANALYSIS = 'ai_opportunity_analysis',
    CV_PRECONFIG_CREATE = 'cv_preconfig_create',
    CV_PRECONFIG_USE = 'cv_preconfig_use',
    EMAIL_PRECONFIG_CREATE = 'email_preconfig_create',
    EMAIL_PRECONFIG_USE = 'email_preconfig_use',
    LETTER_PRECONFIG_CREATE = 'letter_preconfig_create',
    LETTER_PRECONFIG_USE = 'letter_preconfig_use',
}

/**
 * Messages d'erreur
 */
export const TOKEN_ERROR_MESSAGES = {
    INSUFFICIENT_BALANCE: 'Solde de jetons insuffisant',
    INVALID_AMOUNT: 'Montant de jetons invalide',
    TRANSACTION_FAILED: 'La transaction a échoué',
    RATE_LIMIT_EXCEEDED: 'Trop de requêtes, veuillez réessayer plus tard',
    UNAUTHORIZED: 'Vous devez être connecté pour effectuer cette action',
    FEATURE_NOT_FOUND: 'Fonctionnalité non trouvée',
} as const;
