import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/utils";
import { motion } from "framer-motion";
import { Globe, Plus, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { v4 } from "uuid";
import { useProfileStore } from "../_Core/useProfileStore";

export default function Competences({ setter }: { setter: () => void }) {
  const { UserSkills, UserSkillsTech } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-10 w-24" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i}>
                <Skeleton className="h-5 w-32 mb-2" />
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <Skeleton key={j} className="w-10 h-10 rounded" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Technical Skills */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">
            Compétences techniques
          </h3>
          <button
            onClick={setter}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            Ajouter
          </button>
        </div>

        <div className="space-y-4">
          {UserSkillsTech.map((skill, index) => (
            <div key={index} className=" flex justify-between items-center">
              <div className="flex w-full items-center justify-between mb-2">
                <span className="font-medium text-gray-900">
                  {skill.text?.value}
                </span>
                {/* <span className="text-sm text-gray-600">{skill.level}%</span> */}
              </div>
              <div className="w-full justify-end flex gap-3  h-2">
                {skill.rate &&
                  [...Array(5)].map((_, i) => (
                    <Star
                      key={v4()}
                      className={cn(
                        " w-10 h-10 -translate-y-1/2 stroke-0",
                        skill.rate && skill.rate <= i
                          ? "fill-gray-400"
                          : "fill-yellow-400"
                      )}
                    ></Star>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Soft Skills */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Soft Skills</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition">
            <Plus className="w-4 h-4" />
            Ajouter
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          {UserSkills.map((skill, index) => (
            <span
              key={index}
              className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition "
            >
              {skill.text?.value}
              {/* <X className="w-3 h-3" /> */}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
