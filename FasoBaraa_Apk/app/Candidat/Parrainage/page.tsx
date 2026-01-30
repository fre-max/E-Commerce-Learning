"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useReferralSystem } from "@/lib/hooks/useReferralSystem";
import { useTokenStore } from "@/lib/zustand/StoreContext";
import { Copy, Gift, Share2, Users } from "lucide-react";
import { useEffect } from "react";

export default function ParrainagePage() {
    const { referralLink, copyToClipboard } = useReferralSystem();
    const { referralCount, totalEarned, fetchBalance, userId } = useTokenStore();

    useEffect(() => {
        if (userId) {
            fetchBalance();
        }
    }, [userId, fetchBalance]);

    return (
        <div className="container mx-auto p-6 max-w-4xl space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                    Programme Partenaire
                </h1>
                <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                    Invitez vos amis et collègues à rejoindre FasoBaraa. Gagnez des jetons IA exclusifs pour chaque inscription validée ! 🚀
                </p>
            </div>

            {/* Stats Grid - Placeholder for Story 5.4 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-blue-50 border-blue-100 shadow-xs">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-blue-600 flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            Amis invités
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{referralCount || 0}</div>
                        <p className="text-xs text-slate-500">Inscriptions validées</p>
                    </CardContent>
                </Card>

                <Card className="bg-purple-50 border-purple-100 shadow-xs">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-purple-600 flex items-center gap-2">
                            <Gift className="w-5 h-5" />
                            Récompenses
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{referralCount ? referralCount * 10 : 0}</div>
                        <p className="text-xs text-slate-500">Jetons gagnés</p>
                    </CardContent>
                </Card>

                <Card className="bg-orange-50 border-orange-100 shadow-xs">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-orange-600 flex items-center gap-2">
                            <Share2 className="w-5 h-5" />
                            Quota
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{5 - (referralCount || 0)}</div>
                        <p className="text-xs text-slate-500">Invitations restantes</p>
                    </CardContent>
                </Card>
            </div>

            {/* Main Action Card */}
            <Card className="border-2 border-slate-200 overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-100">
                    <CardTitle>Votre lien unique</CardTitle>
                    <CardDescription>
                        Partagez ce lien. Dès qu'un ami s'inscrit, vous recevez vos jetons.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex-1 w-full bg-slate-100 p-4 rounded-xl border border-slate-200 font-mono text-sm text-slate-600 break-all">
                            {referralLink || "Génération du lien..."}
                        </div>
                        <Button
                            onClick={copyToClipboard}
                            size="lg"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 shadow-lg hover:shadow-xl transition-all shrink-0 w-full md:w-auto"
                        >
                            <Copy className="w-5 h-5 mr-2" />
                            Copier le lien
                        </Button>
                    </div>

                    {/* Social Share (Mockup) */}
                    <div className="mt-6 flex justify-center gap-4">
                        <Button variant="outline" className="rounded-full w-12 h-12 p-0 text-green-600 border-green-200 bg-green-50 hover:bg-green-100">
                            {/* WhatsApp Icon placeholder or Lucide */}
                            <Share2 className="w-5 h-5" />
                        </Button>
                        {/* More icons... */}
                    </div>
                </CardContent>
            </Card>

            {/* How it works */}
            <div className="bg-white rounded-xl p-8 border border-slate-200">
                <h3 className="text-xl font-bold mb-6 text-slate-900">Comment ça marche ?</h3>
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">1</div>
                        <p className="text-slate-600">Copiez votre lien unique ci-dessus.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">2</div>
                        <p className="text-slate-600">Envoyez-le à un ami qui cherche un emploi.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">3</div>
                        <p className="text-slate-600">Dès son inscription validée, vous recevez <span className="font-bold text-blue-600">10 jetons IA</span> automatiquement !</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
