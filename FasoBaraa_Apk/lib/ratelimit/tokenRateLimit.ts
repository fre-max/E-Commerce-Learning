// Configuration du rate limiting avec Upstash
import { Ratelimit } from '@upstash/ratelimit';
import { RATE_LIMIT_CONFIG } from '../TokenConfig/tokenConfig';
import { redis } from '../redis/redis';

/**
 * Rate limiter pour la consommation de jetons
 * Limite: 10 consommations par minute par utilisateur
 */
export const tokenConsumeRateLimit = new Ratelimit({
    redis: redis,
    limiter: Ratelimit.slidingWindow(
        RATE_LIMIT_CONFIG.MAX_CONSUME_PER_MINUTE,
        '1 m'
    ),
    analytics: true,
    prefix: 'ratelimit:token:consume',
});

/**
 * Rate limiter pour la vérification du solde
 * Limite: 30 vérifications par minute par utilisateur
 */
export const tokenBalanceRateLimit = new Ratelimit({
    redis: redis,
    limiter: Ratelimit.slidingWindow(
        RATE_LIMIT_CONFIG.MAX_BALANCE_CHECK_PER_MINUTE,
        '1 m'
    ),
    analytics: true,
    prefix: 'ratelimit:token:balance',
});

/**
 * Rate limiter pour l'ajout de jetons
 * Limite: 5 ajouts par minute par utilisateur (pour éviter les abus)
 */
export const tokenAddRateLimit = new Ratelimit({
    redis: redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    prefix: 'ratelimit:token:add',
});

/**
 * Vérifie si un utilisateur a dépassé la limite de requêtes
 * @param identifier - Identifiant unique de l'utilisateur (userId)
 * @param limiter - Le rate limiter à utiliser
 * @returns true si la limite est dépassée, false sinon
 */
export async function checkRateLimit(
    identifier: string,
    limiter: Ratelimit
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
    const result = await limiter.limit(identifier);

    return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
    };
}
