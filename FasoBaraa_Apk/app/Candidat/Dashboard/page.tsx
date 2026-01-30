import { Construction, Hammer } from "lucide-react";
import Link from "next/link";

/**
 * Page temporaire du tableau de bord
 * Affiche un message indiquant que la page est en construction
 */
function page() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-linear-to-br from-gray-50 via-gray-100 to-gray-200">
      <div className="text-center space-y-6 p-8 max-w-2xl mx-auto">
        {/* Icône animée */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <Construction
            className="w-16 h-16 text-yellow-500 animate-bounce"
            strokeWidth={1.5}
          />
          <Hammer
            className="w-14 h-14 text-gray-700 animate-pulse"
            strokeWidth={1.5}
          />
        </div>

        {/* Titre principal */}
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Page en Construction
        </h1>

        {/* Message secondaire */}
        <p className="text-xl text-gray-600 mb-8">
          Cette page n&apos;est pas disponible pour l&apos;instant
        </p>

        {/* Carte d'information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-yellow-600">
              <Construction className="w-5 h-5" />
              <span className="font-semibold">Travaux en cours</span>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Nous travaillons actuellement sur le tableau de bord pour vous offrir
              une meilleure expérience.
            </p>
            <div className="pt-4 border-t border-gray-200">
              <Link href="/Candidat/Parrainage" className="block w-full bg-linear-to-r from-purple-500 to-indigo-600 text-white text-center py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                Découvrir le Programme Parrainage 🚀
              </Link>
            </div>
          </div>
        </div>

        {/* Animation de chargement */}
        <div className="flex items-center justify-center gap-2 pt-6">
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
        </div>
      </div>
    </div>
  );
}

export default page;
