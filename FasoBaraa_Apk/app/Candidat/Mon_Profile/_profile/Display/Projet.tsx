import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Edit2, ExternalLink, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useProfileStore } from "../_Core/useProfileStore";

export default function Projet({ setter }: { setter: () => void }) {
  const { UserProjets, UserchangeProjetsInfo } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string) => {
    const updated = UserProjets.filter((item) => item.id !== id);
    UserchangeProjetsInfo(updated);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-10 w-24" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-12 h-12 rounded-lg" />
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              </div>
              <Skeleton className="h-4 w-full mb-2" />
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
        <h3 className="text-xl font-bold text-gray-900">Portfolio & Projets</h3>
        <button
          onClick={setter}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {UserProjets && UserProjets.length > 0 ? (
          UserProjets.map((project, index) => (
            <div
              key={project.id || index}
              className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-orange-100 rounded-lg flex items-center justify-center text-2xl">
                    📁
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {project.titre?.value}
                    </h4>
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
                    onClick={() => handleDelete(project.id || "")}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-white rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                {project.description?.value}
              </p>
              {project.lien?.value && (
                <a
                  href={project.lien?.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  Voir le projet
                </a>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">Aucun projet renseigné.</p>
        )}
      </div>
    </motion.div>
  );
}
