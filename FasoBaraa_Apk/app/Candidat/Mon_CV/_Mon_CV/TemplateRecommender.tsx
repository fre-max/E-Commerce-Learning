"use client";

// Composant de recommandation de templates CV par IA
// Ce composant analyse le profil de l'utilisateur et propose les templates les plus adaptés avec un score.

import { TokenConfirmationModal } from "@/components/Tokens/TokenConfirmationModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTokenStore } from "@/lib/zustand/Token/TokenStore";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, Loader2, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useProfileStore } from "../../Mon_Profile/_profile/_Core/useProfileStore";
import { cvTemplates } from "./_Core/Constant";
import { useCVHomeStore } from "./_Core/useCVHomeStore";

interface RecommendationResult {
    id: string;
    score: number;
    reason: string;
}

const TemplateRecommender = () => {
    // Stores
    const { UserPersonal_Info, UserEtude, UserExperience, UserSkills, UserSkillsTech } = useProfileStore();
    const { consumeTokens, balance } = useTokenStore();
    const { handleUseTemplate } = useCVHomeStore();

    // États locaux
    const [isOpen, setIsOpen] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState<RecommendationResult[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [showConfirm, setShowConfirm] = useState(false);

    // Fonction pour lancer l'analyse
    const startAnalysis = async () => {
        setIsAnalyzing(true);
        setError(null);
        setResults([]);

        // Préparer le profil pour l'IA (simplifié pour le prompt)
        const profileData = {
            profession: UserPersonal_Info?.profession || "Non spécifiée",
            experiences: UserExperience?.map(e => e.poste).join(", "),
            etudes: UserEtude?.map(e => e.diplome).join(", "),
            skills: [...(UserSkills || []), ...(UserSkillsTech || [])].map(s => s.text).join(", "),
        };

        const candidateProfile = `
            Profession: ${profileData.profession}
            Expériences: ${profileData.experiences}
            Diplômes: ${profileData.etudes}
            Compétences: ${profileData.skills}
        `;

        try {
            console.log("🚀 [IA] Début de l'analyse des templates...");

            const response = await fetch("/api/ai/generate-text", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    request_type: "Template_Scoring",
                    candidateProfile,
                    templates: cvTemplates.map(t => ({ id: t.id, name: t.name, description: t.description })),
                }),
            });

            if (!response.ok) throw new Error("Erreur lors de l'appel API");

            // Pour parser le JSON du flux streamé
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let content = "";

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    content += decoder.decode(value, { stream: true });
                }
            }

            // Nettoyage de la réponse IA (parfois elle met des backticks ```json)
            const jsonMatch = content.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                const parsedResults: RecommendationResult[] = JSON.parse(jsonMatch[0]);
                // Trier par score décroissant
                setResults(parsedResults.sort((a, b) => b.score - a.score));
                console.log("✅ [IA] Analyse terminée avec succès");
            } else {
                throw new Error("Impossible de parser les résultats de l'IA");
            }
        } catch (err) {
            console.error("❌ [IA] Erreur:", err);
            setError("L'analyse a échoué. Veuillez réessayer.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Gestion du paiement en tokens
    const handleConfirmPayment = async () => {
        const success = await consumeTokens(
            5,
            "Recommandation IA de Template CV",
            "cv_template_recommendation"
        );

        if (success) {
            setShowConfirm(false);
            setIsOpen(true);
            startAnalysis();
        }
    };

    return (
        <>
            {/* Bouton de déclenchement dans le Header */}
            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Button
                    onClick={() => setShowConfirm(true)}
                    className="flex items-center gap-2 bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold shadow-lg border-none"
                >
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    <span className="hidden sm:inline">Quelle Template pour moi ?</span>
                    <span className="sm:hidden">IA</span>
                </Button>
            </motion.div>

            {/* Modale d'analyse et résultats */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="max-w-2xl sm:max-w-3xl max-h-[90vh] overflow-hidden flex flex-col p-6">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-purple-600 to-indigo-600">
                            <Sparkles className="w-6 h-6 text-purple-600" />
                            Analyse de votre profil par IA
                        </DialogTitle>
                        <DialogDescription>
                            Nous analysons vos expériences et compétences pour trouver votre template idéal.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex-1 overflow-hidden py-4">
                        <AnimatePresence mode="wait">
                            {isAnalyzing ? (
                                <motion.div
                                    key="analyzing"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="h-64 flex flex-col items-center justify-center gap-6"
                                >
                                    <div className="relative">
                                        <Loader2 className="w-16 h-16 text-purple-600 animate-spin" />
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="absolute inset-0 flex items-center justify-center"
                                        >
                                            <Sparkles className="w-6 h-6 text-purple-400" />
                                        </motion.div>
                                    </div>
                                    <div className="text-center space-y-2">
                                        <p className="font-semibold text-lg text-gray-700">Calcul du matching en cours...</p>
                                        <p className="text-sm text-gray-400">Analyse de vos {UserExperience?.length || 0} expériences</p>
                                    </div>
                                </motion.div>
                            ) : error ? (
                                <motion.div
                                    key="error"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-64 flex flex-col items-center justify-center text-center p-6 bg-red-50 rounded-xl"
                                >
                                    <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                                    <h3 className="text-lg font-bold text-red-700 mb-2">Oups ! Une erreur s'est produite</h3>
                                    <p className="text-red-600 mb-6">{error}</p>
                                    <Button onClick={startAnalysis} variant="outline" className="border-red-200 text-red-700 hover:bg-red-100">
                                        Réessayer l'analyse
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="results"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex flex-col"
                                >
                                    <div className="flex items-center justify-between mb-4 px-2">
                                        <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5 text-indigo-500" />
                                            Scores de compatibilité
                                        </h3>
                                        <Badge variant="outline" className="text-indigo-600 border-indigo-200 bg-indigo-50">
                                            {results.length} templates analysés
                                        </Badge>
                                    </div>

                                    <ScrollArea className="flex-1 pr-4">
                                        <div className="space-y-4 pb-4">
                                            {results.map((res, index) => {
                                                const templateData = cvTemplates.find(t => t.id === res.id);
                                                if (!templateData) return null;

                                                return (
                                                    <motion.div
                                                        key={res.id}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: index * 0.1 }}
                                                    >
                                                        <Card className={`overflow-hidden border-2 transition-all hover:shadow-md ${index === 0 ? "border-purple-200 bg-purple-50/30" : "border-gray-100"}`}>
                                                            <CardContent className="p-4">
                                                                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                                                                    <div className="w-16 h-16 rounded-lg bg-white border border-gray-200 overflow-hidden shrink-0 shadow-sm">
                                                                        <img src={templateData.src} alt={templateData.name} className="w-full h-full object-cover" />
                                                                    </div>

                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="flex items-center justify-between mb-1">
                                                                            <h4 className="font-bold text-gray-900 truncate">{templateData.designation || templateData.name}</h4>
                                                                            <span className={`text-xl font-black ${res.score >= 80 ? 'text-green-600' : 'text-indigo-600'}`}>
                                                                                {res.score}%
                                                                            </span>
                                                                        </div>
                                                                        <Progress value={res.score} className={`h-2 mb-2 ${res.score >= 80 ? 'bg-green-100' : 'bg-indigo-100'}`} />

                                                                        <div className="flex gap-2 items-start mt-2">
                                                                            <Info className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                                                            <p className="text-xs text-gray-600 italic leading-relaxed">
                                                                                {res.reason}
                                                                            </p>
                                                                        </div>
                                                                    </div>

                                                                    <div className="w-full sm:w-auto shrink-0">
                                                                        <Button
                                                                            variant={index === 0 ? "default" : "outline"}
                                                                            size="sm"
                                                                            className={`w-full ${index === 0 ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                                                                            onClick={() => {
                                                                                handleUseTemplate(templateData);
                                                                                setIsOpen(false);
                                                                            }}
                                                                        >
                                                                            Utiliser {index === 0 && <CheckCircle2 className="w-4 h-4 ml-2" />}
                                                                        </Button>
                                                                    </div>
                                                                </div>
                                                            </CardContent>
                                                        </Card>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </ScrollArea>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <DialogFooter className="bg-gray-50 -mx-6 -mb-6 p-4 border-t mt-4">
                        <Button variant="ghost" onClick={() => setIsOpen(false)} disabled={isAnalyzing}>
                            Fermer
                        </Button>
                        <p className="text-[10px] text-gray-400 mt-2 text-center w-full">
                            L'IA peut faire des erreurs. Choisissez le template qui VOUS plaît le plus.
                        </p>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Confirmation de paiement */}
            <TokenConfirmationModal
                isOpen={showConfirm}
                onClose={() => setShowConfirm(false)}
                onConfirm={handleConfirmPayment}
                tokenCost={5}
                featureName="Analyse intelligente de votre profil et recommandation de template"
                currentBalance={balance}
            />
        </>
    );
};

export default TemplateRecommender;
