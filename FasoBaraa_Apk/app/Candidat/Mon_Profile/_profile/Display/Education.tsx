import { Skeleton } from "@/components/ui/skeleton";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { motion } from "framer-motion";
import { Calendar, Edit2, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import FasoBaraaLogo from "./FasoBaraaLogo";

export default function Education({ setter }: { setter: () => void }) {
  const { UserEtude, UserchangeEtudeInfo } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string) => {
    const updated = UserEtude.filter((item) => item.id !== id);
    UserchangeEtudeInfo(updated);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-10 w-24" />
        </div>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <Skeleton className="w-12 h-12 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              </div>
            </div>
          ))}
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
        <h3 className="text-xl font-bold text-gray-900">Diplômes</h3>
        <button
          onClick={setter}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      <div className="space-y-4">
        {UserEtude && UserEtude.length > 0 ? (
          UserEtude.map((edu, index) => (
            <div
              key={edu.id || index}
              className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <FasoBaraaLogo index={index} />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">
                      {edu.diplome?.value}
                    </h4>
                    <p className="text-gray-700">{edu.ecole?.value}</p>
                    {/* Domaine et Mention removed as they are not in schema */}

                    <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                      {(edu.dateDebut?.value || edu.dateFin?.value) && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {edu.dateDebut?.value} - {edu.dateFin?.value}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 text-gray-600 hover:text-green-600 hover:bg-white rounded transition"
                    onClick={setter}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(edu.id || "")}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-white rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">Aucun diplôme renseigné.</p>
        )}
      </div>
    </motion.div>
  );
}
