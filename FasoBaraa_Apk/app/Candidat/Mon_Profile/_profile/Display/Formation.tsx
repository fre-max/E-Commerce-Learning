import { Skeleton } from "@/components/ui/skeleton";
import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { motion } from "framer-motion";
import { Calendar, Edit2, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { v4 } from "uuid";

export default function Formation({ setter }: { setter: () => void }) {
  const { UserFormation, UserchangeFormationInfo } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: String) => {
    const updated = UserFormation.filter((item) => item.id !== id);
    UserchangeFormationInfo(updated);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-10 w-24" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
              <Skeleton className="h-4 w-full" />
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
        <h3 className="text-xl font-bold text-gray-900">Formations</h3>
        <button
          onClick={setter}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-700 text-white rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {UserFormation && UserFormation.length > 0 ? (
          UserFormation.map((cert) => (
            <div
              key={cert.id ? String(cert.id) : v4()}
              className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {cert.nom?.value}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {cert.structure?.value}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 text-gray-600 hover:text-green-500 hover:bg-white rounded transition"
                    onClick={setter}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(cert.id || "")}
                    className="p-2 text-gray-600 hover:text-red-500 hover:bg-white rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Debuté le {cert.dateDebut?.value} jusqu'au{" "}
                  {cert.dateFin?.value}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">Aucune formation renseignée.</p>
        )}
      </div>
    </motion.div>
  );
}
