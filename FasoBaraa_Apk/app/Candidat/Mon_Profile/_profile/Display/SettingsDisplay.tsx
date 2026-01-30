"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Bell, Edit2, Lock, Mail, Rocket, ShieldCheck } from "lucide-react";
import { useProfileStore } from "../_Core/useProfileStore";

export default function SettingsDisplay({ setter }: { setter: () => void }) {
    const { UserNotifications, UserPrivacy } = useProfileStore();

    const enabledNotifsCount = UserNotifications?.filter(n => n.enabled).length || 0;
    const visibilityLabel = {
        "public": "Public",
        "semi-private": "Semi-Privé",
        "private": "Privé"
    }[UserPrivacy?.visibility || "public"];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Paramètres du Compte</h3>
                        <p className="text-slate-500 text-sm font-medium">Gérez vos alertes et votre visibilité sur la plateforme.</p>
                    </div>
                    <Button
                        onClick={setter}
                        variant="outline"
                        className="flex items-center gap-2 border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl px-5 h-11 font-bold shadow-sm transition-all"
                    >
                        <Edit2 className="w-4 h-4" />
                        Configurer
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Notifications Summary */}
                    <Card className="border-none bg-slate-50 shadow-inner overflow-hidden">
                        <CardContent className="p-5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <Bell className="w-5 h-5 text-blue-600" />
                                </div>
                                <h4 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">Notifications</h4>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm font-medium text-slate-600">Offres & Alertes</span>
                                    </div>
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${enabledNotifsCount > 0 ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-500"}`}>
                                        {enabledNotifsCount > 0 ? "Activé" : "Désactivé"}
                                    </span>
                                </div>
                                <p className="text-[11px] text-slate-400 italic">
                                    {enabledNotifsCount === 0 ? "Aucune alerte active" : `${enabledNotifsCount} type(s) d'alertes configurées`}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Privacy Summary */}
                    <Card className="border-none bg-slate-50 shadow-inner overflow-hidden">
                        <CardContent className="p-5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-indigo-100 rounded-lg">
                                    <Lock className="w-5 h-5 text-indigo-600" />
                                </div>
                                <h4 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">Confidentialité</h4>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm font-medium text-slate-600">Mode de Visibilité</span>
                                    </div>
                                    <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider">
                                        {visibilityLabel}
                                    </span>
                                </div>
                                <p className="text-[11px] text-slate-400 italic">
                                    Votre profil est en mode {visibilityLabel.toLowerCase()}.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-8 p-4 bg-linear-to-r from-blue-600 to-indigo-700 rounded-2xl flex items-center gap-4 shadow-lg shadow-blue-100">
                    <div className="size-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                        <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                        <h5 className="font-black text-white text-xs uppercase tracking-wider">Astuce Profil</h5>
                        <p className="text-[10px] text-blue-50 font-medium leading-tight">
                            Un profil Public augmente vos chances de recevoir des offres directes de 40%.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
