"use client";

import { motion } from "framer-motion";
import { AlertCircle, Folder, HardDrive, Shield } from "lucide-react";
import { useDocumentStore } from "./_Core/useDocumentStore";

/**
 * Affiche les statistiques de stockage et d'utilisation des documents.
 */
export const StatsSection = () => {
    const { documents, getTotalStorageUsed, storageLimit } = useDocumentStore();

    const usedStorage = getTotalStorageUsed();
    const verifiedCount = documents.filter(d => d.verified).length;
    const expirySoon = documents.filter(d => d.expiry && new Date(d.expiry) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)).length;

    const stats = [
        {
            label: "Total Documents",
            value: documents.length.toString(),
            icon: Folder,
            color: "blue",
        },
        {
            label: "Espace Utilisé",
            value: `${usedStorage.toFixed(1)} MB`,
            subValue: `sur ${storageLimit} MB`,
            icon: HardDrive,
            color: "green",
        },
        {
            label: "Documents Vérifiés",
            value: verifiedCount.toString(),
            icon: Shield,
            color: "purple",
        },
        {
            label: "À Renouveler",
            value: expirySoon.toString(),
            icon: AlertCircle,
            color: "orange",
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">
                                {stat.label}
                            </p>
                            <h3 className="text-3xl font-black text-slate-900">
                                {stat.value}
                            </h3>
                            {stat.subValue && (
                                <p className="text-xs text-slate-500 font-medium mt-1">
                                    {stat.subValue}
                                </p>
                            )}
                        </div>
                        <div className={`p-3 bg-${stat.color}-50 rounded-xl text-${stat.color}-600`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};
