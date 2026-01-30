"use client";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  ChevronRight,
  Clock,
  DollarSign,
  Globe,
  GraduationCap,
  Heart,
  Linkedin,
  MessageCircle,
  Star,
  TrendingUp,
  Users
} from "lucide-react";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

const JobDetailPage = () => {
  const [isSaved, setIsSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  // Données de l'offre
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

  const similarJobs = [
    {
      id: 2,
      title: "Développeur Backend",
      company: "StartupBF",
      salary: "500K - 700K",
      match: 82,
    },
    {
      id: 3,
      title: "Lead Developer",
      company: "Orange BF",
      salary: "700K - 1M",
      match: 78,
    },
    {
      id: 4,
      title: "Full Stack JS",
      company: "Digital Hub",
      salary: "550K - 800K",
      match: 85,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Retour aux offres</span>
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition">
              Postuler maintenant
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Section */}

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                À propos du poste
              </h2>
              <p className="text-gray-700 leading-relaxed">{job.summary}</p>
            </motion.div>

            {/* Missions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Missions principales
              </h2>
              <ul className="space-y-3">
                {job.missions.map((mission, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{mission}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Profil recherché
              </h2>

              <div className="space-y-6">
                {/* Education & Experience */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-green-600" />
                    Formation & Expérience
                  </h3>
                  <p className="text-gray-700 mb-1">
                    {job.requirements.education}
                  </p>
                  <p className="text-gray-700">{job.requirements.experience}</p>
                </div>

                {/* Technical Skills */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Compétences techniques
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.technical.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Soft Skills */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Qualités personnelles
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.soft.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Langues</h3>
                  <div className="space-y-2">
                    {job.requirements.languages.map((lang, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <span className="text-gray-700">{lang.name}</span>
                        <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Avantages du poste
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {job.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                À propos de {job.company.name}
              </h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  TechBF Solutions est une entreprise innovante spécialisée dans
                  le développement de solutions digitales pour les entreprises
                  burkinabè. Nous sommes passionnés par la technologie et
                  déterminés à transformer le paysage numérique du Burkina Faso.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Secteur</p>
                    <p className="font-medium text-gray-900">
                      {job.company.sector}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Taille</p>
                    <p className="font-medium text-gray-900">
                      {job.company.size}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <a
                    href="#"
                    className="flex items-center gap-2 text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    <Globe className="w-4 h-4" />
                    Site web
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Application Process */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Processus de recrutement
              </h2>
              <div className="space-y-4">
                {job.process.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${step.status === "current"
                          ? "bg-green-600 text-white"
                          : "bg-gray-200 text-gray-600"
                        }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{step.step}</p>
                      <p className="text-sm text-gray-600">
                        Durée estimée : {step.duration}
                      </p>
                    </div>
                    {index < job.process.length - 1 && (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Durée totale estimée :</strong> 2-3 semaines du dépôt
                  de candidature à la décision finale
                </p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Quick Info Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
              >
                <h3 className="font-bold text-gray-900 mb-4">
                  Informations clés
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Salaire</span>
                    <span className="font-semibold text-green-600">
                      {job.salary}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">
                      Type de contrat
                    </span>
                    <span className="font-semibold text-gray-900">
                      {job.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Localisation</span>
                    <span className="font-semibold text-gray-900 text-right text-sm">
                      {job.location}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Date limite</span>
                    <span className="font-semibold text-red-600 text-sm">
                      {job.deadline}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Candidatures</span>
                    <span className="font-semibold text-gray-900">
                      {job.applications} reçues
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="bg-green-50 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-5 h-5 text-green-600 fill-current" />
                      <span className="font-semibold text-green-900">
                        Taux de réponse élevé
                      </span>
                    </div>
                    <p className="text-sm text-green-800">
                      Cette entreprise répond généralement en moins de 48h
                    </p>
                  </div>

                  <button className="w-full bg-gradient-to-r from-green-600 to-orange-600 hover:from-green-700 hover:to-orange-700 text-white py-3 rounded-lg font-semibold transition mb-3">
                    Postuler maintenant
                  </button>
                  <button className="w-full border-2 border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Poser une question
                  </button>
                </div>
              </motion.div>

              {/* Similar Jobs */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className=" rounded-xl shadow-sm border border-gray-100 p-6"
              >
                <Card className="bg-transparent">
                  <CardHeader>
                    <CardTitle>
                      <h3 className="font-bold text-gray-900 mb-4">
                        Offres similaires
                      </h3>
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      {similarJobs.map((similar) => (
                        <Card>
                          <CardTitle>
                            <h4 className="font-semibold text-gray-900 text-sm mb-1">
                              {similar.title}
                            </h4>
                            <CardContent>
                              <p className="text-xs text-gray-600 mb-2">
                                {similar.company}
                              </p>
                            </CardContent>
                          </CardTitle>
                          <CardDescription>
                            <span className="text-xs text-green-600 font-medium">
                              {similar.salary}
                            </span>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                              {similar.match}% match
                            </span>
                          </CardDescription>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* <div className="space-y-3">
                   {similarJobs.map((similar) => ( */}

              {/* //     <div key={similar.id} className="p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:shadow-md transition cursor-pointer">
                //       <h4 className="font-semibold text-gray-900 text-sm mb-1">{similar.title}</h4>
                //       <p className="text-xs text-gray-600 mb-2">{similar.company}</p>
                //       <div className="flex items-center justify-between">
                //         <span className="text-xs text-green-600 font-medium">{similar.salary}</span>
                //         <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                //           {similar.match}% match
                //         </span>
                //       </div>
                //     </div>
                //   ))}
                // </div>
              </motion.div> */}
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal (Simple version) */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Postuler à cette offre
            </h2>
            <p className="text-gray-600 mb-6">
              Choisissez comment vous souhaitez postuler :
            </p>
            <div className="space-y-3">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition">
                Postuler avec mon CV existant
              </button>
              <button className="w-full border-2 border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-lg font-medium transition">
                Créer une nouvelle candidature
              </button>
              <button
                onClick={() => setShowApplyModal(false)}
                className="w-full text-gray-600 hover:text-gray-800 py-2 font-medium transition"
              >
                Annuler
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default JobDetailPage;
