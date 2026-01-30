"use client";

import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import {
    Bell,
    CheckCircle2,
    Eye,
    EyeOff,
    Globe,
    Lock,
    Mail,
    Save,
    ShieldCheck
} from "lucide-react";
import { useState } from "react";
import { useMutationProfile } from "../_Core/useMutationProfile";

// Animation des conteneurs
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

// Animation des éléments
const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

interface SettingsProps {
    onClose?: () => void;
}

export default function Settings_Info({ onClose }: SettingsProps) {
    const {
        UserNotifications,
        UserchangeNotifications,
        UserPrivacy,
        UserchangePrivacy
    } = useProfileStore();

    const mutation = useMutationProfile();

    // Liste des notifications par défaut si le store est vide
    const defaultNotifications = [
        { id: "new_offers", label: "Nouvelles Offres", description: "Alertes sur les postes correspondant à votre profil", icon: Rocket, enabled: true },
        { id: "app_status", label: "Suivi de Candidature", description: "Notifications lors du changement de statut", icon: CheckCircle2, enabled: true },
        { id: "messages", label: "Messages Recruteurs", description: "Directement depuis la messagerie interne", icon: Mail, enabled: true },
        { id: "tips", label: "Conseils Carrière", description: "Articles et astuces pour booster votre profil", icon: Sparkles, enabled: false },
    ];

    // Fusionner les données du store avec les défauts (pour avoir les labels/icones)
    const notifications = defaultNotifications.map(def => {
        const storeNotif = UserNotifications?.find(n => n.id === def.id);
        return { ...def, enabled: storeNotif ? storeNotif.enabled : def.enabled };
    });

    const toggleNotification = (id: string) => {
        const updated = notifications.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n);
        // On ne garde que id et enabled pour le store pour rester léger
        UserchangeNotifications(updated.map(({ id, enabled }) => ({ id, label: "", enabled })));
    };

    const [visibility, setVisibility] = useState<"public" | "semi-private" | "private">(
        UserPrivacy?.visibility || "public"
    );

    const handleSave = () => {
        UserchangePrivacy({ visibility });
        mutation.mutate(undefined, {
            onSuccess: () => {
                if (onClose) onClose();
            }
        });
    };

    const privacyOptions = [
        {
            value: "public",
            label: "Visibilité Totale",
            description: "Votre profil est visible par tous les recruteurs certifiés.",
            icon: Globe,
            color: "text-emerald-500",
            bg: "bg-emerald-50"
        },
        {
            value: "semi-private",
            label: "Candidature Uniquement",
            description: "Seuls les recruteurs auxquels vous postulez voient vos détails.",
            icon: Eye,
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            value: "private",
            label: "Mode Incognito",
            description: "Invisible. idéal si vous êtes en poste et en veille discrète.",
            icon: EyeOff,
            color: "text-slate-500",
            bg: "bg-slate-100"
        },
    ];

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="w-full flex flex-col gap-6 py-2"
        >
            {/* En-tête */}
            <div className="flex flex-col gap-1 px-1">
                <h2 className="text-2xl font-bold bg-linear-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
                    Paramètres du Compte
                </h2>
                <p className="text-gray-500 font-medium text-sm">
                    Gérez votre confidentialité et vos préférences d'alerte.
                </p>
            </div>

            <Separator />

            {/* Section Notifications */}
            <motion.div variants={itemVariants} className="space-y-4">
                <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Bell className="w-3.5 h-3.5" /> Centre de Notifications
                </Label>

                <div className="grid grid-cols-1 gap-3">
                    {notifications.map((notif) => {
                        const Icon = notif.icon;
                        return (
                            <Card key={notif.id} className="border-none shadow-sm bg-slate-50/50 hover:bg-white transition-all group overflow-hidden">
                                <CardContent className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2.5 rounded-xl bg-white shadow-xs group-hover:scale-110 transition-transform`}>
                                            <Icon className="w-5 h-5 text-slate-600" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm leading-tight">{notif.label}</p>
                                            <p className="text-[10px] text-slate-500 font-medium">{notif.description}</p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={notif.enabled}
                                        onCheckedChange={() => toggleNotification(notif.id)}
                                        className="data-[state=checked]:bg-blue-600"
                                    />
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </motion.div>

            <Separator />

            {/* Section Confidentialité */}
            <motion.div variants={itemVariants} className="space-y-4">
                <Label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5" /> Confidentialité & Visibilité
                </Label>

                <div className="flex flex-col gap-3">
                    {privacyOptions.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => setVisibility(opt.value as any)}
                            className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left relative overflow-hidden group ${visibility === opt.value
                                    ? "border-blue-500 bg-blue-50/30 shadow-md"
                                    : "border-slate-50 bg-white hover:border-slate-200"
                                }`}
                        >
                            <div className={`p-3 rounded-2xl shadow-inner transition-transform group-hover:scale-110 ${opt.bg} ${opt.color}`}>
                                <opt.icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 mt-1">
                                <p className={`font-black text-sm uppercase tracking-tight mb-1 ${visibility === opt.value ? "text-blue-700" : "text-slate-800"}`}>
                                    {opt.label}
                                </p>
                                <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                                    {opt.description}
                                </p>
                            </div>
                            {visibility === opt.value && (
                                <div className="absolute top-4 right-4 animate-in fade-in zoom-in duration-300">
                                    <ShieldCheck className="w-5 h-5 text-blue-500" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </motion.div>

            <div className="p-4 bg-slate-900 rounded-3xl border border-white/10 flex items-center gap-4 shadow-xl mt-4">
                <div className="size-10 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                    <h4 className="font-black text-white text-xs uppercase tracking-wider mb-0.5">Données Sécurisées</h4>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight">
                        Vos réglages sont encryptés et synchronisés sur tous vos appareils.
                    </p>
                </div>
            </div>

            <Separator />

            <div className="pt-2 pb-4">
                <Button
                    className="w-full h-14 text-lg font-black bg-linear-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black shadow-xl shadow-slate-200 rounded-2xl gap-3 group transition-all active:scale-95"
                    onClick={handleSave}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? (
                        <span className="flex items-center gap-2">
                            <Save className="w-6 h-6 animate-spin" />
                            Mise à jour...
                        </span>
                    ) : (
                        <>
                            <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            <span className="uppercase tracking-widest">Sauvegarder les réglages</span>
                        </>
                    )}
                </Button>
            </div>
        </motion.div>
    );
}

// Icônes manquantes
const Sparkles = (props: any) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
    >
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
    </svg>
);

const Rocket = (props: any) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
    >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3" />
        <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5" />
    </svg>
);
