"use client";
import { CircularTestimonials } from "@/components/Carrousel2";
import HeroPulse from "@/components/HeroPulse";
import { HeroSection } from "@/components/feature-carousel";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bell,
  Bot,
  Briefcase,
  CheckCircle,
  ChevronDown,
  Clock,
  Coins,
  FileText,
  Lightbulb,
  Mail,
  MessageSquare,
  Rocket,
  Search,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ReactSVG } from "react-svg";

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // Templates CV pour le carrousel
  const cvTemplates = [
    {
      src: "/IMG/Tour_black_Img.png",
      alt: "Template CV Moderne",
    },
    {
      src: "/IMG/Tour_black_Img.png",
      alt: "Template CV Professionnel",
    },
    {
      src: "/IMG/Tour_black_Img.png",
      alt: "Template CV Créatif",
    },
    {
      src: "/IMG/Tour_black_Img.png",
      alt: "Template CV Minimaliste",
    },
    {
      src: "/IMG/Tour_black_Img.png",
      alt: "Template CV Premium",
    },
  ];

  // Témoignages pour le carrousel de lettres
  const letterTestimonials = [
    {
      quote:
        "Grâce à Faso Bara, j'ai trouvé mon premier emploi en tant que développeur en seulement 2 semaines. L'IA m'a aidé à créer des candidatures parfaites !",
      name: "Abdoul Karim Ouédraogo",
      designation: "Développeur Full Stack chez TechBF",
      src: "/IMG/Tour_black_Img.png",
    },
    {
      quote:
        "Le système de CV pré-configurés est génial ! Je peux adapter mon CV à chaque offre en 30 secondes. J'ai économisé des heures de travail.",
      name: "Aminata Traoré",
      designation: "Chef de Projet Digital",
      src: "/IMG/Tour_black_Img.png",
    },
    {
      quote:
        "Les notifications personnalisées m'ont permis de ne rater aucune opportunité dans mon domaine. Je recommande à tous les jeunes diplômés !",
      name: "Ibrahim Sawadogo",
      designation: "Ingénieur Commercial",
      src: "/IMG/Tour_black_Img.png",
    },
  ];

  // Fonctionnalités IA
  const aiFeatures = [
    {
      icon: Search,
      title: "Recherche d'opportunités assistée par IA",
      description:
        "Notre IA analyse des milliers d'offres et vous recommande celles qui correspondent parfaitement à votre profil et vos aspirations.",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
    },
    {
      icon: FileText,
      title: "Création de CV par IA",
      description:
        "Générez un CV professionnel en quelques clics. L'IA optimise le contenu pour passer les systèmes ATS et impressionner les recruteurs.",
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: MessageSquare,
      title: "Lettres de motivation intelligentes",
      description:
        "L'IA rédige des lettres personnalisées et convaincantes adaptées à chaque offre d'emploi en 30 secondes.",
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Mail,
      title: "Emails de candidature optimisés",
      description:
        "Créez des emails professionnels et percutants qui captent l'attention des recruteurs dès la première ligne.",
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: Bell,
      title: "Notifications personnalisées",
      description:
        "Recevez des alertes instantanées sur les opportunités qui correspondent à vos critères. Ne ratez plus aucune chance !",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
    },
  ];

  // Packs de jetons
  const tokenPacks = [
    {
      name: "Starter",
      tokens: 50,
      price: "5,000 FCFA",
      features: [
        "50 jetons",
        "Création de CV",
        "Lettres de motivation",
        "Emails de candidature",
        "Support standard",
      ],
      popular: false,
    },
    {
      name: "Pro",
      tokens: 150,
      price: "12,000 FCFA",
      features: [
        "150 jetons",
        "Toutes les fonctionnalités Starter",
        "Recherche IA illimitée",
        "Notifications personnalisées",
        "Support prioritaire",
      ],
      popular: true,
    },
    {
      name: "Premium",
      tokens: 300,
      price: "20,000 FCFA",
      features: [
        "300 jetons",
        "Toutes les fonctionnalités Pro",
        "Coaching IA personnalisé",
        "Analyse de profil avancée",
        "Support VIP 24/7",
      ],
      popular: false,
    },
  ];

  // FAQ
  const faqs = [
    {
      question: "Qu'est-ce qu'un jeton et comment ça fonctionne ?",
      answer:
        "Un jeton est une unité de crédit qui vous permet d'utiliser nos fonctionnalités IA. Par exemple, créer un CV coûte 5 jetons, une lettre de motivation 3 jetons. Vous achetez un pack de jetons selon vos besoins.",
    },
    {
      question: "Est-ce que Faso Bara est vraiment adapté au marché burkinabé ?",
      answer:
        "Absolument ! Faso Bara signifie 'Travail au Burkina Faso'. Notre plateforme est spécialement conçue pour les jeunes diplômés burkinabés et africains, avec des offres locales et des conseils adaptés au contexte africain.",
    },
    {
      question: "Comment l'IA peut-elle m'aider à trouver un emploi ?",
      answer:
        "Notre IA analyse votre profil, vos compétences et vos aspirations pour vous recommander les meilleures opportunités. Elle optimise également vos documents de candidature pour maximiser vos chances de succès.",
    },
    {
      question: "Puis-je essayer gratuitement avant d'acheter des jetons ?",
      answer:
        "Oui ! Lors de votre inscription, vous recevez 10 jetons gratuits pour tester nos fonctionnalités et voir la qualité de nos services.",
    },
    {
      question: "Les jetons ont-ils une date d'expiration ?",
      answer:
        "Non, vos jetons n'expirent jamais. Vous pouvez les utiliser à votre rythme, quand vous en avez besoin.",
    },
  ];

  // Statistiques
  const stats = [
    { label: "Utilisateurs actifs", value: "5,000+", icon: Users },
    { label: "Temps économisé", value: "10,000h", icon: Clock },
    { label: "Taux de réussite", value: "85%", icon: TrendingUp },
    { label: "Opportunités trouvées", value: "2,500+", icon: Briefcase },
  ];

  return (
    <div className="min-h-screen w-full h-full relative bg-white">

      {/* Tour SVG en arrière-plan fixe (Wallpaper) */}
      <ReactSVG
        src="/SVG/Home_Tour.svg"
        className="fixed inset-0 w-screen h-screen pointer-events-none  [&_svg]:w-full [&_svg]:h-full [&_svg]:object-cover fill-transparent stroke-6 stroke-gray-400 opacity-20"
      />
      {/* Hero Section */}
      <HeroPulse />

      {/* Section Problème/Solution */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Le défi des jeunes diplômés burkinabés
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trouver un emploi au Burkina Faso est un parcours du combattant.
              Entre la rédaction de CV, les lettres de motivation et la recherche
              d'opportunités, vous perdez un temps précieux.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
                <h3 className="font-bold text-xl text-red-900 mb-2 flex items-center gap-2">
                  <Clock className="w-6 h-6" />
                  Sans Faso Bara
                </h3>
                <ul className="space-y-3 text-red-800">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>2-3 heures pour créer un CV de qualité</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Difficile de trouver les bonnes opportunités</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Lettres de motivation génériques et peu convaincantes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Vous ratez des opportunités par manque de temps</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                <h3 className="font-bold text-xl text-green-900 mb-2 flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  Avec Faso Bara
                </h3>
                <ul className="space-y-3 text-green-800">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>CV professionnel créé en 5 minutes avec l'IA</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Opportunités personnalisées livrées directement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Lettres sur-mesure générées automatiquement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Notifications pour ne rater aucune chance</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fonctionnalités IA */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-green-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                🤖 Propulsé par l'Intelligence Artificielle
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              5 fonctionnalités IA pour booster votre carrière
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Notre intelligence artificielle travaille pour vous 24/7 pour
              maximiser vos chances de décrocher l'emploi de vos rêves.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${feature.bgColor} rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 group cursor-pointer border-2 border-transparent hover:border-gray-200`}
              >
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-green-600 to-orange-500 rounded-2xl p-8 text-white flex flex-col justify-center items-center text-center"
            >
              <Bot className="w-16 h-16 mb-4" />
              <h3 className="text-2xl font-bold mb-3">
                Prêt à essayer l'IA ?
              </h3>
              <p className="mb-6 text-white/90">
                Inscrivez-vous et recevez 10 jetons gratuits pour tester toutes
                nos fonctionnalités !
              </p>
              <Link href="/Inscription">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100 font-bold"
                >
                  Commencer maintenant
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Showcase Templates CV */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              🎨 Des templates de CV professionnels
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choisissez parmi 11+ designs modernes et optimisés pour les
              systèmes de recrutement (ATS).
            </p>
          </motion.div>

          <HeroSection
            subtitle="Tous nos templates sont 100% ATS-friendly et personnalisables"
            images={cvTemplates}
            autoPlay={true}
            background_className="bg-gradient-to-br from-green-100 to-orange-100"
            Main_className="h-[400px] md:h-[500px]"
          />

          <div className="text-center mt-12">
            <Link href="/Candidat/Mon_CV">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-600 to-orange-500 hover:from-green-700 hover:to-orange-600 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-xl"
              >
                Voir tous les templates CV
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Showcase Templates Lettres */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              ✉️ Lettres de motivation qui impressionnent
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des templates de lettres variés pour tous les secteurs et tous les
              tons professionnels.
            </p>
          </motion.div>

          <div className="flex justify-center">
            <CircularTestimonials
              testimonials={letterTestimonials}
              autoplay={true}
              colors={{
                name: "#059669",
                designation: "#6b7280",
                testimony: "#4b5563",
                arrowBackground: "#059669",
                arrowForeground: "#ffffff",
                arrowHoverBackground: "#f97316",
              }}
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/Candidat/Lettre_Motivation">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-600 to-orange-500 hover:from-green-700 hover:to-orange-600 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-xl"
              >
                Créer ma lettre de motivation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Système de Jetons */}
      <div className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                <Coins className="w-4 h-4" />
                Système de Jetons Consommables
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Payez uniquement ce que vous utilisez
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Pas d'abonnement mensuel. Achetez des jetons et utilisez-les quand
              vous en avez besoin. Simple, flexible, économique.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {tokenPacks.map((pack, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white text-gray-900 rounded-2xl p-8 ${pack.popular
                  ? "ring-4 ring-orange-500 shadow-2xl scale-105"
                  : "shadow-lg"
                  } relative`}
              >
                {pack.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      ⭐ Plus populaire
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{pack.name}</h3>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Coins className="w-8 h-8 text-orange-500" />
                    <span className="text-4xl font-bold text-green-600">
                      {pack.tokens}
                    </span>
                    <span className="text-gray-600">jetons</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {pack.price}
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {pack.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${pack.popular
                    ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    : "bg-gray-900 hover:bg-gray-800"
                    } text-white font-bold py-6 text-lg rounded-xl`}
                >
                  Choisir ce pack
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center"
          >
            <Lightbulb className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              🎁 Offre de bienvenue
            </h3>
            <p className="text-xl text-gray-300">
              Inscrivez-vous maintenant et recevez{" "}
              <span className="text-yellow-400 font-bold">10 jetons gratuits</span>{" "}
              pour tester toutes nos fonctionnalités !
            </p>
          </motion.div>
        </div>
      </div>

      {/* Comment ça marche */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              🚀 Comment ça marche ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              4 étapes simples pour transformer votre recherche d'emploi
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                icon: Users,
                title: "Créez votre profil",
                description:
                  "Inscrivez-vous en 2 minutes et complétez votre profil professionnel",
              },
              {
                step: "2",
                icon: Bot,
                title: "L'IA analyse votre profil",
                description:
                  "Notre intelligence artificielle identifie vos forces et opportunités",
              },
              {
                step: "3",
                icon: FileText,
                title: "Créez vos documents",
                description:
                  "Générez CV, lettres et emails optimisés en quelques clics",
              },
              {
                step: "4",
                icon: Target,
                title: "Postulez et réussissez",
                description:
                  "Recevez des opportunités personnalisées et décrochez votre emploi",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-green-500 to-orange-500 -z-10"></div>
                )}
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-orange-500 text-white text-3xl font-bold flex items-center justify-center shadow-xl">
                    {item.step}
                  </div>
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-green-100 to-orange-100 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="py-20 bg-gradient-to-br from-green-600 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              📊 Notre impact en chiffres
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Rejoignez des milliers de jeunes burkinabés qui ont transformé leur
              carrière avec Faso Bara
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center text-white"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4" />
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-lg text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              ❓ Questions fréquentes
            </h2>
            <p className="text-xl text-gray-600">
              Tout ce que vous devez savoir sur Faso Bara
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-lg text-gray-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-600 transition-transform ${openFAQ === index ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Rocket className="w-16 h-16 mx-auto mb-6 text-orange-500" />
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Prêt à transformer votre carrière ?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Rejoignez Faso Bara aujourd'hui et bénéficiez de 10 jetons gratuits
              pour commencer votre succès professionnel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/Inscription">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-orange-500 hover:from-green-700 hover:to-orange-600 text-white font-bold px-10 py-7 text-xl rounded-xl shadow-2xl"
                >
                  Commencer gratuitement
                  <ArrowRight className="w-6 h-6 ml-2" />
                </Button>
              </Link>
              <Link href="/Connexion">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/50 font-bold px-10 py-7 text-xl rounded-xl"
                >
                  Se connecter
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-green-500" />
                Faso Bara
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                La première plateforme burkinabée d'intelligence artificielle
                pour la recherche d'emploi.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Fonctionnalités</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/Candidat/Mon_CV" className="hover:text-white transition">
                    Création de CV
                  </Link>
                </li>
                <li>
                  <Link href="/Candidat/Lettre_Motivation" className="hover:text-white transition">
                    Lettres de motivation
                  </Link>
                </li>
                <li>
                  <Link href="/Offres" className="hover:text-white transition">
                    Recherche d'emploi
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    À propos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Tarifs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Conditions d'utilisation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Politique de confidentialité
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2024 Faso Bara. Tous droits réservés.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-green-600 flex items-center justify-center transition"
              >
                <Star className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-green-600 flex items-center justify-center transition"
              >
                <Award className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
