import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Edit2, PenTool } from "lucide-react";
import { useEffect, useState } from "react";
import { useProfileStore } from "../_Core/useProfileStore";

export default function SignatureDisplay({ setter }: { setter: () => void }) {
    const { UserPersonal_Info } = useProfileStore();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                    <Skeleton className="h-7 w-40" />
                    <Skeleton className="h-10 w-24" />
                </div>
                <div className="h-32 flex items-center justify-center bg-gray-50 rounded-lg">
                    <Skeleton className="h-20 w-40" />
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                        <PenTool className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Ma Signature</h3>
                </div>
                <button
                    onClick={setter}
                    className="flex items-center gap-2 px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition"
                >
                    <Edit2 className="w-4 h-4" />
                    Modifier
                </button>
            </div>

            <div className="flex justify-center p-6 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl">
                {UserPersonal_Info.signature?.value ? (
                    <img
                        src={UserPersonal_Info.signature.value}
                        alt="Signature"
                        className="max-h-32 object-contain"
                    />
                ) : (
                    <div className="text-gray-400 text-sm flex flex-col items-center gap-2">
                        <PenTool className="w-8 h-8 opacity-20" />
                        <p>Aucune signature enregistrée</p>
                    </div>
                )}
            </div>

            {UserPersonal_Info.signature?.value && (
                <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500">
                        Vous pourez utiliser cette signature sur vos documents (CV, Lettres de motivation).
                    </p>
                </div>
            )}
        </motion.div>
    );
}
