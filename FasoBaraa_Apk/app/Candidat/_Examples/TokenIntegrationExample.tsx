// Exemple d'intégration du système de jetons dans une page de génération de CV
'use client';

import { TokenConfirmationModal } from '@/components/Tokens/TokenConfirmationModal';
import { Button } from '@/components/ui/button';
import { useTokens } from '@/hooks/useTokens';
import { FeatureId, TOKEN_COSTS } from '@/lib/TokenConfig/tokenConfig';
import { FileText, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

/**
 * EXEMPLE D'INTÉGRATION
 * 
 * Ce fichier montre comment intégrer le système de jetons
 * dans une fonctionnalité existante (ici, génération de CV)
 * 
 * À adapter selon vos besoins dans vos pages existantes
 */

export default function ExampleCVGenerationWithTokens() {
    const { balance, consume, canUseFeature } = useTokens();
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Coût de la fonctionnalité
    const tokenCost = TOKEN_COSTS.CV_GENERATION;

    /**
     * Fonction appelée quand l'utilisateur clique sur "Générer CV"
     */
    const handleGenerateClick = () => {
        // Vérifier si l'utilisateur a assez de jetons
        if (!canUseFeature(tokenCost)) {
            toast.error('Solde de jetons insuffisant');
            return;
        }

        // Afficher la modale de confirmation
        setShowConfirmModal(true);
    };

    /**
     * Fonction appelée quand l'utilisateur confirme la consommation
     */
    const handleConfirmConsumption = async () => {
        setShowConfirmModal(false);
        setIsGenerating(true);

        try {
            // 1. Consommer les jetons
            const success = await consume(
                FeatureId.CV_GENERATION,
                tokenCost,
                'Génération de CV avec IA',
                {
                    cvId: 'exemple-cv-123', // ID du CV généré
                    template: 'ProfessionalBlue', // Template utilisé
                }
            );

            if (!success) {
                toast.error('Erreur lors de la consommation des jetons');
                return;
            }

            // 2. Exécuter la fonctionnalité (génération du CV)
            await generateCV();

            // 3. Afficher un message de succès
            toast.success('CV généré avec succès !');

        } catch (error) {
            console.error('Erreur:', error);
            toast.error('Erreur lors de la génération du CV');
        } finally {
            setIsGenerating(false);
        }
    };

    /**
     * Fonction de génération du CV (à remplacer par votre logique)
     */
    const generateCV = async () => {
        // Votre logique de génération de CV ici
        await new Promise(resolve => setTimeout(resolve, 2000));
    };

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold mb-2">Générer votre CV</h1>
                    <p className="text-muted-foreground">
                        Utilisez l'IA pour créer un CV professionnel
                    </p>
                </div>

                {/* Indicateur de coût */}
                <div className="flex items-center justify-center gap-2 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                    <span className="text-sm">
                        Cette fonctionnalité coûte <strong>{tokenCost} jetons</strong>
                    </span>
                </div>

                {/* Bouton de génération */}
                <Button
                    onClick={handleGenerateClick}
                    disabled={isGenerating || !canUseFeature(tokenCost)}
                    className="w-full gap-2"
                    size="lg"
                >
                    <FileText className="w-5 h-5" />
                    {isGenerating ? 'Génération en cours...' : 'Générer mon CV'}
                </Button>

                {/* Message si solde insuffisant */}
                {!canUseFeature(tokenCost) && (
                    <div className="text-center text-sm text-red-500">
                        Solde insuffisant. Vous avez {balance} jetons, il en faut {tokenCost}.
                        <Button
                            variant="link"
                            onClick={() => window.location.href = '/Candidat/Tokens/Purchase'}
                            className="ml-2"
                        >
                            Acheter des jetons
                        </Button>
                    </div>
                )}

                {/* Modale de confirmation */}
                <TokenConfirmationModal
                    isOpen={showConfirmModal}
                    onClose={() => setShowConfirmModal(false)}
                    onConfirm={handleConfirmConsumption}
                    tokenCost={tokenCost}
                    currentBalance={balance}
                    featureName="Génération de CV avec IA"
                    description="Créez un CV professionnel optimisé par intelligence artificielle"
                    isLoading={isGenerating}
                />
            </div>
        </div>
    );
}

/**
 * GUIDE D'INTÉGRATION RAPIDE
 * 
 * Pour intégrer le système de jetons dans vos pages existantes :
 * 
 * 1. Importer le hook useTokens :
 *    import { useTokens } from '@/hooks/useTokens';
 * 
 * 2. Importer la modale de confirmation :
 *    import { TokenConfirmationModal } from '@/components/Tokens/TokenConfirmationModal';
 * 
 * 3. Importer les constantes :
 *    import { TOKEN_COSTS, FeatureId } from '@/lib/config/tokenConfig';
 * 
 * 4. Utiliser le hook dans votre composant :
 *    const { balance, consume, canUseFeature } = useTokens();
 * 
 * 5. Vérifier le solde avant d'exécuter l'action :
 *    if (!canUseFeature(TOKEN_COSTS.VOTRE_FEATURE)) {
 *      // Afficher erreur
 *      return;
 *    }
 * 
 * 6. Consommer les jetons après confirmation :
 *    const success = await consume(
 *      FeatureId.VOTRE_FEATURE,
 *      TOKEN_COSTS.VOTRE_FEATURE,
 *      'Description',
 *      { metadata }
 *    );
 * 
 * 7. Exécuter votre fonctionnalité si succès
 */
