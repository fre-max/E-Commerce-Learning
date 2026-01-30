// Composant d'affichage du solde de jetons
'use client';

import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { useTokens } from '@/hooks/useTokens';
import { motion } from 'framer-motion';
import { Coins, Loader2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface TokenBalanceProps {
    showPurchaseButton?: boolean;
    className?: string;
}

/**
 * Composant d'affichage du solde de jetons
 * Affiche le solde actuel avec animation et lien vers la page d'achat
 */
export function TokenBalance({ showPurchaseButton = true, className = '' }: TokenBalanceProps) {
    const { balance, isLoading, error, refresh } = useTokens();
    const router = useRouter();

    const handlePurchaseClick = () => {
        router.push('/Candidat/Tokens/Purchase');
    };

    if (error) {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div className={`flex items-center gap-2 text-red-500 cursor-help ${className}`}>
                            <Coins className="w-5 h-5" />
                            <span className="text-sm">Erreur</span>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{error}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }

    return (
        <TooltipProvider>
            <div className={`flex items-center gap-3 ${className}`}>
                {/* Affichage du solde */}
                <Tooltip>
                    <TooltipTrigger asChild>
                        <motion.div
                            className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-lg border border-amber-500/20 cursor-pointer hover:border-amber-500/40 transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={refresh}
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 text-amber-500 animate-spin" />
                            ) : (
                                <Coins className="w-5 h-5 text-amber-500" />
                            )}

                            <motion.span
                                className="font-semibold text-amber-600 dark:text-amber-400"
                                key={balance}
                                initial={{ scale: 1.2, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {balance.toLocaleString()}
                            </motion.span>

                            <span className="text-sm text-muted-foreground">jetons</span>
                        </motion.div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Cliquez pour rafraîchir</p>
                    </TooltipContent>
                </Tooltip>

                {/* Bouton d'achat */}
                {showPurchaseButton && (
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={handlePurchaseClick}
                        className="gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Acheter
                    </Button>
                )}
            </div>
        </TooltipProvider>
    );
}
