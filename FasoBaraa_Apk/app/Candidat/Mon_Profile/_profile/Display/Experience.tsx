import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Calendar, Edit2, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import FasoBaraaLogo from "./FasoBaraaLogo";

// const experiences = [
//   {
//     id: 1,
//     position: "Développeur Full Stack Senior",
//     company: "TechBF Solutions",
//     logo: "TB",
//     location: "Ouagadougou",
//     startDate: "Jan 2022",
//     endDate: "Actuellement",
//     current: true,
//     description:
//       "Développement d'applications web pour des clients locaux et internationaux. Lead technique sur plusieurs projets stratégiques.",
//     skills: ["React", "Node.js", "MongoDB", "AWS"],
//   },
//   {
//     id: 2,
//     position: "Développeur Full Stack",
//     company: "Digital Hub BF",
//     logo: "DH",
//     location: "Ouagadougou",
//     startDate: "Mar 2020",
//     endDate: "Déc 2021",
//     current: false,
//     description:
//       "Conception et développement de plateformes e-commerce et applications métier.",
//     skills: ["Vue.js", "Express", "PostgreSQL", "Docker"],
//   },
// ];

export default function Expé({ setter }: { setter: () => void }) {
  const { UserExperience, UserchangeExpInfo } = useProfileStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  function handleDeleteExperience(id: number) {
    const updatedExperiences = UserExperience.filter(
      (experience) => Number(experience.id) !== id
    );
    UserchangeExpInfo(updatedExperiences);
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-10 w-24" />
        </div>
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div key={i} className="relative pl-8 pb-8 border-l-2 border-gray-200">
              <div className="absolute left-0 top-0 w-4 h-4 bg-gray-300 rounded-full -translate-x-[9px] ring-4 ring-white"></div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-12 h-12 rounded-lg" />
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-48" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  </div>
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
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
        <h3 className="text-xl font-bold text-gray-900">
          Expériences professionnelles
        </h3>
        <button
          onClick={setter}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      <div className="space-y-6">
        {UserExperience.map((exp, index) => (
          <div
            key={exp.id}
            className="relative pl-8 pb-8 border-l-2 border-gray-200 last:border-l-0 last:pb-0"
          >
            <div className="absolute left-0 top-0 w-4 h-4 bg-green-600 rounded-full -translate-x-[9px] ring-4 ring-white"></div>

            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <FasoBaraaLogo index={index} />
                  {/* <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                   {exp?.logo ?? ""} 

                  </div> */}
                  <div>
                    <h4 className="font-semibold text-gray-900">{exp.poste?.value}</h4>
                    <p className="text-gray-700">{exp.entreprise?.value}</p>

                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-white rounded transition">
                    <Edit2 className="w-4 h-4" onClick={setter} />
                  </button>
                  <button
                    onClick={() => handleDeleteExperience(Number(exp.id))}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-white rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {/* {exp.dateDebut && (
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {exp.dateDebut.value} -{" "}
                    {exp.EnCours.value ? "Actuellement" : exp.dateFin.value}
                  </span>
                  {exp.EnCours.value && (
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium">
                      En cours
                    </span>
                  )}
                </div>
              )} */}
              <p className="text-gray-700 mb-3">{exp.description?.value}</p>

              {/* <div className="flex flex-wrap gap-2">
                {exp?.SkillsAcquired.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-white text-gray-700 px-3 py-1 rounded-full text-xs font-medium border border-gray-200"
                  >
                    {skill.text}
                  </span>
                ))}
              </div> */}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
