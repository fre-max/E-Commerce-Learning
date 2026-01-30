// Page d'achat de jetons
'use client';

import { TokenBalance } from '@/components/Tokens/TokenBalance';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TOKEN_PACKS } from '@/lib/TokenConfig/tokenConfig';
import { motion } from 'framer-motion';
import { Check, Coins, Sparkles, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

/**
 * Page d'achat de jetons
 * Affiche les différents packs disponibles et gère le paiement via Ligdicash
 */
export default function TokenPurchasePage() {
    const [selectedPack, setSelectedPack] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePurchase = async (packId: string) => {
        setSelectedPack(packId);
        setIsProcessing(true);

        try {
            // TODO: Intégrer Ligdicash ici
            // Pour l'instant, simulation
            toast.info('Intégration Ligdicash en cours de développement');

            // Simuler un délai
            await new Promise(resolve => setTimeout(resolve, 1500));

            toast.success('Fonctionnalité bientôt disponible !');
        } catch (error) {
            toast.error('Erreur lors du traitement du paiement');
        } finally {
            setIsProcessing(false);
            setSelectedPack(null);
        }
    };

    return (
        <div className="container mx-auto py-8 px-4 max-w-7xl">
            {/* En-tête */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Acheter des jetons</h1>
                    <p className="text-muted-foreground">
                        Rechargez votre compte pour accéder aux fonctionnalités premium
                    </p>
                </div>

                <TokenBalance showPurchaseButton={false} />
            </div>

            {/* Avantages */}
            <Card className="mb-8 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border-amber-500/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        Pourquoi acheter des jetons ?
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-amber-500/10 rounded-lg">
                                <Check className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">Génération IA illimitée</h3>
                                <p className="text-sm text-muted-foreground">
                                    Créez autant de CV, lettres et emails que nécessaire
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-amber-500/10 rounded-lg">
                                <Check className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">Modèles pré-configurés</h3>
                                <p className="text-sm text-muted-foreground">
                                    Accédez à nos templates professionnels premium
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-amber-500/10 rounded-lg">
                                <Check className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">Analyse des opportunités</h3>
                                <p className="text-sm text-muted-foreground">
                                    IA qui analyse et recommande les meilleures offres
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Packs de jetons */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {TOKEN_PACKS.map((pack, index) => (
                    <motion.div
                        key={pack.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className={`relative overflow-hidden ${pack.popular
                            ? 'border-amber-500 shadow-lg shadow-amber-500/20'
                            : ''
                            }`}>
                            {pack.popular && (
                                <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    POPULAIRE
                                </div>
                            )}

                            <CardHeader className="text-center pb-4">
                                <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-full w-fit">
                                    <Coins className="w-8 h-8 text-amber-600" />
                                </div>

                                <CardTitle className="text-2xl">{pack.tokens} jetons</CardTitle>

                                {pack.bonus > 0 && (
                                    <div className="flex items-center justify-center gap-1 text-green-600 text-sm font-semibold">
                                        <TrendingUp className="w-4 h-4" />
                                        +{pack.bonus} bonus
                                    </div>
                                )}
                            </CardHeader>

                            <CardContent className="text-center space-y-4">
                                <div>
                                    <p className="text-3xl font-bold">{pack.price.toLocaleString()} FCFA</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {(pack.price / pack.tokens).toFixed(0)} FCFA/jeton
                                    </p>
                                </div>

                                <Button
                                    className="w-full"
                                    variant={pack.popular ? 'default' : 'outline'}
                                    onClick={() => handlePurchase(pack.id)}
                                    disabled={isProcessing}
                                >
                                    {isProcessing && selectedPack === pack.id ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            >
                                                <Coins className="w-4 h-4 mr-2" />
                                            </motion.div>
                                            Traitement...
                                        </>
                                    ) : (
                                        'Acheter maintenant'
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Informations de paiement */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Paiement sécurisé via Ligdicash</CardTitle>
                    <CardDescription>
                        Nous acceptons les paiements via Ligdicash (intégration en cours)
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3 text-sm text-muted-foreground">
                        <p>✓ Paiement 100% sécurisé</p>
                        <p>✓ Jetons crédités instantanément</p>
                        <p>✓ Support client disponible 24/7</p>
                        <p className="text-amber-600 font-semibold mt-4">
                            💡 Astuce : Les packs avec bonus vous font économiser jusqu'à 20% !
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
