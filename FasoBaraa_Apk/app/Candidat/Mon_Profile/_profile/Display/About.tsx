import { DEFAULT_LABELS } from "@/app/Candidat/Mon_Profile/_profile/_Core/Constant_Profile";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Edit2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function About({ setter }: { setter: () => void }) {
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
        <div className="space-y-6">
          <div>
            <Skeleton className="h-6 w-16 mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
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
        <h3 className="text-xl font-bold text-gray-900">À propos de moi</h3>
        <button
          onClick={setter}
          className="flex items-center gap-2 px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition"
        >
          <Edit2 className="w-4 h-4" />
          Modifier
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Bio</h4>
          <p className="text-gray-700 leading-relaxed">
            {UserPersonal_Info.description?.value ||
              DEFAULT_LABELS.description}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-2">
            Objectif de carrière
          </h4>
          <p className="text-gray-700 leading-relaxed">
            {UserPersonal_Info.objective?.value || DEFAULT_LABELS.objective}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Points forts</h4>
          <div className="flex flex-wrap gap-2">
            {UserPersonal_Info.strengths &&
              UserPersonal_Info.strengths.length > 0 ? (
              UserPersonal_Info.strengths.map((strength, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-green-100 to-orange-100 text-gray-800 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {strength}
                </span>
              ))
            ) : (
              <span className="text-gray-500 text-sm italic">
                Aucun point fort ajouté.
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
