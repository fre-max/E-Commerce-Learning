// Page d'historique des transactions de jetons
'use client';

import { TokenBalance } from '@/components/Tokens/TokenBalance';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTokens } from '@/hooks/useTokens';
import { TransactionType } from '@/lib/TokenConfig/tokenConfig';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { motion } from 'framer-motion';
import { Filter, Loader2, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Page d'historique des transactions de jetons
 * Affiche toutes les transactions avec filtres et pagination
 */
export default function TokenHistoryPage() {
    const { transactions, isLoading, getHistory, balance } = useTokens();
    const [filter, setFilter] = useState<TransactionType | 'ALL'>('ALL');

    useEffect(() => {
        getHistory(50);
    }, []);

    const filteredTransactions = filter === 'ALL'
        ? transactions
        : transactions.filter(t => t.type === filter);

    const handleRefresh = () => {
        getHistory(50);
    };

    return (
        <div className="container mx-auto py-8 px-4 max-w-6xl">
            {/* En-tête */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Historique des jetons</h1>
                    <p className="text-muted-foreground">
                        Consultez toutes vos transactions de jetons
                    </p>
                </div>

                <TokenBalance />
            </div>

            {/* Filtres */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Filter className="w-5 h-5" />
                        Filtres
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant={filter === 'ALL' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setFilter('ALL')}
                        >
                            Toutes
                        </Button>
                        <Button
                            variant={filter === TransactionType.SPEND ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setFilter(TransactionType.SPEND)}
                        >
                            Dépenses
                        </Button>
                        <Button
                            variant={filter === TransactionType.EARN ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setFilter(TransactionType.EARN)}
                        >
                            Gains
                        </Button>
                        <Button
                            variant={filter === TransactionType.BONUS ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setFilter(TransactionType.BONUS)}
                        >
                            Bonus
                        </Button>
                        <Button
                            variant={filter === TransactionType.REFUND ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setFilter(TransactionType.REFUND)}
                        >
                            Remboursements
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Liste des transactions */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Transactions</CardTitle>
                        <CardDescription>
                            {filteredTransactions.length} transaction(s) affichée(s)
                        </CardDescription>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRefresh}
                        disabled={isLoading}
                        className="gap-2"
                    >
                        <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                        Actualiser
                    </Button>
                </CardHeader>

                <CardContent>
                    {isLoading && transactions.length === 0 ? (
                        <div className="flex items-center justify-center py-12">
                            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : filteredTransactions.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>Aucune transaction trouvée</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredTransactions.map((transaction, index) => (
                                <motion.div
                                    key={transaction.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                                >
                                    <div className="flex items-center gap-4 flex-1">
                                        {/* Icône */}
                                        <div className={`p-2 rounded-full ${transaction.amount > 0
                                            ? 'bg-green-500/10 text-green-600'
                                            : 'bg-red-500/10 text-red-600'
                                            }`}>
                                            {transaction.amount > 0 ? (
                                                <TrendingUp className="w-5 h-5" />
                                            ) : (
                                                <TrendingDown className="w-5 h-5" />
                                            )}
                                        </div>

                                        {/* Détails */}
                                        <div className="flex-1">
                                            <p className="font-medium">{transaction.reason}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {transaction.createdAt && format(
                                                    transaction.createdAt.toDate(),
                                                    'dd MMMM yyyy à HH:mm',
                                                    { locale: fr }
                                                )}
                                            </p>
                                            {transaction.featureId && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    Fonctionnalité: {transaction.featureId}
                                                </p>
                                            )}
                                        </div>

                                        {/* Montant */}
                                        <div className="text-right">
                                            <p className={`text-lg font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                                                }`}>
                                                {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Solde: {transaction.balance}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
