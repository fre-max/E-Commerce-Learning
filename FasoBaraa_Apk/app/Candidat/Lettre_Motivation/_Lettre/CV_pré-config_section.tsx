import { motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  Download,
  Edit2,
  Eye,
  Plus,
  Share2,
  Star,
} from "lucide-react";

const userLettres = [
  {
    id: 1,
    name: "Lettre Professionnelle",
    template: "Modèle Moderne",
    thumbnail: "📄",
    isActive: true,
    lastUpdate: "Il y a 2 jours",
    views: 120,
    downloads: 45,
    score: 85,
  },
];

export default function Lettre_pre_config() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-12"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Mes Lettres ({userLettres.length})
        </h2>
        <button className="flex items-center gap-2 px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition font-medium">
          <Plus className="w-5 h-5" />
          Créer une nouvelle Lettre
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userLettres.map((lettre, index) => (
          <motion.div
            key={lettre.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition group"
          >
            {/* Lettre Preview */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 aspect-[3/4] flex items-center justify-center">
              <span className="text-6xl">{lettre.thumbnail}</span>
              {lettre.isActive && (
                <div className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Actif
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
                  Aperçu rapide
                </button>
              </div>
            </div>

            {/* Lettre Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {lettre.name}
                  </h3>
                  <p className="text-sm text-gray-600">{lettre.template}</p>
                </div>
                {!lettre.isActive && (
                  <button className="p-1 text-gray-400 hover:text-yellow-500 transition">
                    <Star className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {lettre.lastUpdate}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {lettre.views}
                </span>
                <span className="flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  {lettre.downloads}
                </span>
              </div>

              {/* Score Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-600">Score de qualité</span>
                  <span
                    className={`font-semibold ${lettre.score >= 80
                        ? "text-green-600"
                        : lettre.score >= 60
                          ? "text-orange-600"
                          : "text-red-600"
                      }`}
                  >
                    {lettre.score}/100
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${lettre.score >= 80
                        ? "bg-green-600"
                        : lettre.score >= 60
                          ? "bg-orange-600"
                          : "bg-red-600"
                      }`}
                    style={{ width: `${lettre.score}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-4 gap-2">
                <button className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition">
                  <Edit2 className="w-4 h-4" />
                  <span className="text-xs">Éditer</span>
                </button>
                <button className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition">
                  <Eye className="w-4 h-4" />
                  <span className="text-xs">Voir</span>
                </button>
                <button className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded transition">
                  <Download className="w-4 h-4" />
                  <span className="text-xs">DL</span>
                </button>
                <button className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded transition">
                  <Share2 className="w-4 h-4" />
                  <span className="text-xs">Share</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add New Lettre Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 overflow-hidden hover:border-green-500 transition group cursor-pointer"
        >
          <div className="aspect-[3/4] flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition">
              <Plus className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Créer une nouvelle Lettre
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Choisissez un template et rédigez votre lettre en 10 minutes
            </p>
            <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition text-sm">
              Commencer
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Section() {
  return (
    <section className="max-w-7xl mx-auto py-16 px-6 bg-primary-50 rounded-2xl my-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Lettres pré-configurées : postulez en un éclair ⚡
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Créez une seule fois vos informations, expériences et préférences.
          <br />
          L’IA génère ensuite une lettre de motivation parfaitement adaptée à chaque offre en 30
          secondes.
        </p>
      </div>

      {/* <!-- Avantages rapides --> */}
      <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
        <div className="text-center">
          <div className="text-5xl mb-4">⏱️</div>
          <h3 className="font-semibold text-lg">10× plus rapide</h3>
          <p className="text-gray-600">
            Une base → des dizaines de lettres personnalisées
          </p>
        </div>
        <div className="text-center">
          <div className="text-5xl mb-4">🧠</div>
          <h3 className="font-semibold text-lg">IA qui adapte tout</h3>
          <p className="text-gray-600">
            Mots-clés de l’annonce injectés automatiquement
          </p>
        </div>
        <div className="text-center">
          <div className="text-5xl mb-4">✅</div>
          <h3 className="font-semibold text-lg">Toujours au top</h3>
          <p className="text-gray-600">Structure et mise en page garanties</p>
        </div>
      </div>

      {/* <!-- Liste des Lettres pré-configurées (exemple avec 3) --> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* <!-- Carte pré-configurée --> */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
          <div className="bg-primary-100 h-32 flex items-center justify-center">
            <img
              src="https://via.placeholder.com/300x200/2563eb/white?text=Lettre+Tech"
              alt="Aperçu"
              className="rounded-t-xl"
            />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-lg">Lettre Tech & Produit</h3>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                Pré-configuré
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Dernière utilisation il y a 2 j
            </p>
            <div className="flex gap-3">
              <a
                href="/Candidat/Lettre_Motivation/preconfig/1/generate"
                className="flex-1 bg-primary-500 hover:bg-primary-600 text-white text-center py-3 rounded-lg font-semibold"
              >
                Générer pour une offre
              </a>
              <a
                href="/Candidat/Lettre_Motivation/preconfig/1/edit"
                className="px-4 py-3 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50"
              >
                Éditer
              </a>
            </div>
          </div>
        </div>

        {/* <!-- Répétez la carte ci-dessus pour les autres pré-configurés --> */}
        {/* <!-- Carte 2 --> */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
          {/* … même structure … */}
          <div className="bg-primary-100 h-32 flex items-center justify-center">
            <img
              src="https://via.placeholder.com/300x200/2563eb/white?text=Lettre+Commerciale"
              alt="Aperçu"
              className="rounded-t-xl"
            />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-lg">Lettre Commerciale</h3>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                Pré-configuré
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Dernière utilisation il y a 5 j
            </p>
            <div className="flex gap-3">
              <a
                href="/Candidat/Lettre_Motivation/preconfig/2/generate"
                className="flex-1 bg-primary-500 hover:bg-primary-600 text-white text-center py-3 rounded-lg font-semibold"
              >
                Générer pour une offre
              </a>
              <a
                href="/Candidat/Lettre_Motivation/preconfig/2/edit"
                className="px-4 py-3 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50"
              >
                Éditer
              </a>
            </div>
          </div>
        </div>

        {/* <!-- Carte "Nouveau" --> */}
        <div className="bg-white border-2 border-dashed border-primary-300 rounded-xl flex flex-col items-center justify-center p-10 hover:border-primary-500 transition">
          <div className="text-6xl mb-4">+</div>
          <p className="text-lg font-semibold text-gray-700 mb-4">
            Créer une nouvelle Lettre pré-configurée
          </p>
          <a
            href="/Candidat/Lettre_Motivation/preconfig/new"
            className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg"
          >
            Commencer
          </a>
        </div>
      </div>

      {/* <!-- CTA final --> */}
      <div className="text-center mt-12">
        <a
          href="/Candidat/Lettre_Motivation/preconfig/new"
          className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-10 rounded-lg text-lg shadow-lg"
        >
          ✚ Créer ma première Lettre pré-configurée gratuitement
        </a>
      </div>
    </section>
  );
}
