"use client";

import { motion } from "framer-motion";
import {
  Bookmark,
  Briefcase,
  Calendar,
  Clock,
  DollarSign,
  GraduationCap,
  Heart,
  MapPin,
  Share2,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { AnimatedGradientText } from "../AnimeText";
import { Button } from "../button";

const job = {
  id: 1,
  title: "Développeur Full Stack Senior",
  company: {
    name: "TechBF Solutions",
    logo: "TB",
    size: "50-100 employés",
    sector: "Technologie & Innovation",
    website: "www.techbf.com",
    verified: true,
  },
  location: "Ouagadougou, Burkina Faso",
  type: "CDI",
  salary: "600K - 900K FCFA",
  posted: "Il y a 3 jours",
  deadline: "15 novembre 2025",
  urgent: true,
  applications: 24,
  responseRate: "Élevé (85%)",
  matchScore: 87,

  summary:
    "Rejoignez une équipe passionnée pour développer des solutions web innovantes qui transforment le paysage numérique du Burkina Faso.",

  missions: [
    "Concevoir et développer des applications web full-stack avec React et Node.js",
    "Participer à l'architecture technique et aux choix technologiques",
    "Collaborer avec les équipes produit et design pour créer des expériences utilisateur exceptionnelles",
    "Assurer la qualité du code via les tests et code reviews",
    "Mentorer les développeurs juniors de l'équipe",
  ],

  requirements: {
    education: "Bac+3/5 en Informatique ou équivalent",
    experience: "5+ années d'expérience",
    technical: [
      "React.js & Next.js",
      "Node.js & Express",
      "MongoDB / PostgreSQL",
      "Git & CI/CD",
      "Docker",
      "API REST & GraphQL",
    ],
    soft: [
      "Esprit d'équipe",
      "Autonomie",
      "Capacité d'adaptation",
      "Communication claire",
    ],
    languages: [
      { name: "Français", level: "Courant" },
      { name: "Anglais", level: "Professionnel" },
    ],
  },

  benefits: [
    { icon: DollarSign, text: "Salaire compétitif + primes" },
    { icon: Heart, text: "Assurance maladie familiale" },
    { icon: Clock, text: "Horaires flexibles" },
    { icon: GraduationCap, text: "Formation continue" },
    { icon: TrendingUp, text: "Évolution de carrière" },
    { icon: Users, text: "Équipe jeune et dynamique" },
  ],

  process: [
    { step: "Candidature", status: "current", duration: "24h" },
    { step: "Présélection", status: "pending", duration: "2-3 jours" },
    { step: "Entretien technique", status: "pending", duration: "1 semaine" },
    { step: "Entretien final", status: "pending", duration: "3 jours" },
    { step: "Décision", status: "pending", duration: "2 jours" },
  ],
};

export function Postulation_Card() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-8"
    >
      <div className="flex items-start gap-4 mb-6">
        <AnimatedGradientText className="text-7xl">☆</AnimatedGradientText>
        {/* <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          { {job.company.logo} }
         
        </div> */}
        <div className="flex-1">
          {/* <div className="flex items-center gap-2 mb-2">
            {job.urgent && (
              <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded">
                URGENT
              </span>
            )}
            {job.company.verified && (
              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Vérifié
              </span>
            )}
          </div> */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <AnimatedGradientText>{job.title}</AnimatedGradientText>
          </h1>
          <p className="text-lg text-gray-700 font-medium mb-4">
            {job.company.name}
          </p>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              {job.type}
            </span>
            <span className="flex items-center gap-1 font-semibold text-green-600">
              <DollarSign className="w-4 h-4" />
              {job.salary}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {job.posted}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button>
          <Zap className="w-5 h-5" />
          Postuler maintenant
        </Button>
        <Button>
          <Bookmark className={`w-5 h-5 `} />
        </Button>
        <Button className="px-4 py-3 rounded-lg border-2 border-gray-300 hover:border-green-600 text-gray-600 transition">
          <Share2 className="w-5 h-5" />
        </Button>
      </div>

      {/* Match Score */}
      {/* <div className="mt-6 bg-gradient-to-r from-green-50 to-orange-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Compatibilité avec votre profil
          </span>
          <span className="text-2xl font-bold text-green-600">
            {job.matchScore}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${job.matchScore}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-gradient-to-r from-green-500 to-orange-500 h-3 rounded-full"
          />
        </div>
        <p className="text-xs text-gray-600 mt-2">
          Excellent match ! Vos compétences correspondent parfaitement.
        </p>
      </div> */}
    </motion.div>
  );
}
