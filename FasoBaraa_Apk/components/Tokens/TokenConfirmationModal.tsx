// Modale de confirmation de consommation de jetons
'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { motion } from 'framer-motion';
import { AlertCircle, Coins, TrendingDown } from 'lucide-react';

interface TokenConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    tokenCost: number;
    currentBalance: number;
    featureName: string;
    description?: string;
    isLoading?: boolean;
}

/**
 * Modale de confirmation avant consommation de jetons
 * Affiche le coût, le solde actuel et le solde après transaction
 */
export function TokenConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    tokenCost,
    currentBalance,
    featureName,
    description,
    isLoading = false,
}: TokenConfirmationModalProps) {
    const newBalance = currentBalance - tokenCost;
    const hasEnoughTokens = currentBalance >= tokenCost;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Coins className="w-5 h-5 text-amber-500" />
                        Confirmation de consommation
                    </DialogTitle>
                    <DialogDescription>
                        Cette action nécessite des jetons
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    {/* Nom de la fonctionnalité */}
                    <div className="text-center">
                        <h3 className="text-lg font-semibold">{featureName}</h3>
                        {description && (
                            <p className="text-sm text-muted-foreground mt-1">{description}</p>
                        )}
                    </div>

                    {/* Coût en jetons */}
                    <motion.div
                        className="flex items-center justify-center gap-2 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        <TrendingDown className="w-5 h-5 text-amber-600" />
                        <span className="text-2xl font-bold text-amber-600">
                            {tokenCost}
                        </span>
                        <span className="text-muted-foreground">jetons</span>
                    </motion.div>

                    {/* Solde actuel vs nouveau solde */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground mb-1">Solde actuel</p>
                            <p className="text-lg font-semibold">{currentBalance}</p>
                        </div>
                        <div className="text-center p-3 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground mb-1">Nouveau solde</p>
                            <p className={`text-lg font-semibold ${newBalance < 10 ? 'text-red-500' : ''}`}>
                                {hasEnoughTokens ? newBalance : '-'}
                            </p>
                        </div>
                    </div>

                    {/* Alerte si solde insuffisant */}
                    {!hasEnoughTokens && (
                        <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-sm font-medium text-red-600">
                                    Solde insuffisant
                                </p>
                                <p className="text-xs text-red-500/80 mt-1">
                                    Il vous manque {tokenCost - currentBalance} jetons pour utiliser cette fonctionnalité.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Alerte si solde faible après transaction */}
                    {hasEnoughTokens && newBalance < 10 && (
                        <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                            <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-sm font-medium text-yellow-600">
                                    Solde faible
                                </p>
                                <p className="text-xs text-yellow-500/80 mt-1">
                                    Pensez à recharger vos jetons bientôt.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="flex gap-2">
                    <Button variant="outline" onClick={onClose} disabled={isLoading}>
                        Annuler
                    </Button>

                    {hasEnoughTokens ? (
                        <Button
                            onClick={onConfirm}
                            disabled={isLoading}
                            className="gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    >
                                        <Coins className="w-4 h-4" />
                                    </motion.div>
                                    Traitement...
                                </>
                            ) : (
                                <>
                                    <Coins className="w-4 h-4" />
                                    Confirmer
                                </>
                            )}
                        </Button>
                    ) : (
                        <Button
                            onClick={() => window.location.href = '/Candidat/Tokens/Purchase'}
                            className="gap-2"
                        >
                            Acheter des jetons
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
