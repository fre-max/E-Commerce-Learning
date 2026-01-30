import { motion } from "framer-motion";
import { Calendar, Edit2, MapPin } from "lucide-react";
import { useProfileStore } from "../_Core/useProfileStore";

export default function Preference({ setter }: { setter: () => void }) {
  const {
    UserPreferences,
    UserNotifications,
    UserchangeNotifications,
    UserPrivacy,
    UserchangePrivacy
  } = useProfileStore();

  // Helper to handle notification toggles
  const toggleNotification = (id: string) => {
    const currentNotifs = UserNotifications || [];
    const exists = currentNotifs.find(n => n.id === id);

    let newNotifs;
    if (exists) {
      newNotifs = currentNotifs.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n);
    } else {
      // If it doesn't exist in store yet, find the default label we want (or just add it)
      // For simplicity, we assume we want to toggle it ON if it's missing (or OFF if we treat missing as ON?)
      // Let's assume missing means disabled.
      // We need labels. Let's define the default list here to map IDs to labels if needed, 
      // or just rely on the UI list and update the store if missing.
      newNotifs = [...currentNotifs, { id, label: "", enabled: true }];
    }
    UserchangeNotifications(newNotifs);
  };

  // Default notifications list to render
  const notificationOptions = [
    { id: "new_offers", label: "Nouvelles offres correspondant à mon profil" },
    { id: "app_status", label: "Mise à jour de statut de candidature" },
    { id: "messages", label: "Messages des recruteurs" },
    { id: "career_tips", label: "Conseils carrière hebdomadaires" },
  ];

  const isNotifEnabled = (id: string) => {
    return UserNotifications?.find(n => n.id === id)?.enabled ?? false;
  };

  const handlePrivacyChange = (value: "public" | "semi-private" | "private") => {
    UserchangePrivacy({ visibility: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Job Preferences */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">
            Préférences de recherche
          </h3>
          <button
            onClick={setter}
            className="flex items-center gap-2 px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition"
          >
            <Edit2 className="w-4 h-4" />
            Modifier
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">
              Postes recherchés
            </h4>
            <div className="flex flex-wrap gap-2">
              {UserPreferences?.positions && UserPreferences.positions.length > 0 ? (
                UserPreferences.positions.map((position, index) => (
                  <span
                    key={index}
                    className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {position}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 italic">Aucun poste renseigné</span>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">
              Secteurs d'activité
            </h4>
            <div className="flex flex-wrap gap-2">
              {UserPreferences?.sectors && UserPreferences.sectors.length > 0 ? (
                UserPreferences.sectors.map((sector, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {sector}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 italic">Aucun secteur renseigné</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">
                Type de contrat
              </h4>
              <div className="flex flex-wrap gap-2">
                {UserPreferences?.contractTypes && UserPreferences.contractTypes.length > 0 ? (
                  UserPreferences.contractTypes.map((type, index) => (
                    <span
                      key={index}
                      className="bg-orange-100 text-orange-700 px-3 py-1 rounded text-sm font-medium"
                    >
                      {type}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500 italic text-sm">Non renseigné</span>
                )}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">
                Mode de travail
              </h4>
              <div className="flex flex-wrap gap-2">
                {UserPreferences?.workMode && UserPreferences.workMode.length > 0 ? (
                  UserPreferences.workMode.map((mode, index) => (
                    <span
                      key={index}
                      className="bg-purple-100 text-purple-700 px-3 py-1 rounded text-sm font-medium"
                    >
                      {mode}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500 italic text-sm">Non renseigné</span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">
              Fourchette salariale
            </h4>
            <p className="text-lg font-bold text-green-600">
              {(UserPreferences?.salaryRange?.min || 0).toLocaleString()} -{" "}
              {(UserPreferences?.salaryRange?.max || 0).toLocaleString()} FCFA
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">
              Mobilité géographique
            </h4>
            <div className="flex flex-wrap gap-2">
              {UserPreferences?.locations && UserPreferences.locations.length > 0 ? (
                UserPreferences.locations.map((location, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-1 bg-white text-gray-700 px-3 py-1 rounded border border-gray-200"
                  >
                    <MapPin className="w-3 h-3" />
                    {location}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 italic text-sm">Non renseigné</span>
              )}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Disponibilité</h4>
            <p className="text-gray-700 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {UserPreferences?.availability ? `À partir du ${UserPreferences.availability}` : "Non renseignée"}
            </p>
          </div>
        </div>
      </div>

      {/* Notifications Settings */}
      {/* <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Notifications & Alertes
        </h3>
        <div className="space-y-4">
          {notificationOptions.map((notif, index) => {
            const enabled = isNotifEnabled(notif.id);
            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-gray-700">{notif.label}</span>
                <button
                  onClick={() => toggleNotification(notif.id)}
                  className={`relative w-12 h-6 rounded-full transition ${enabled ? "bg-green-600" : "bg-gray-300"
                    }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${enabled ? "translate-x-6" : ""
                      }`}
                  ></span>
                </button>
              </div>
            )
          })}
        </div>
      </div> */}

      {/* Privacy Settings */}
      {/* <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Visibilité du profil
        </h3>
        <div className="space-y-3">
          {[
            {
              label: "Profil public",
              description: "Visible par tous les recruteurs",
              value: "public",
            },
            {
              label: "Profil semi-privé",
              description: "Visible uniquement pour les offres où j'ai postulé",
              value: "semi-private",
            },
            {
              label: "Profil privé",
              description: "Invisible, mode recherche anonyme",
              value: "private",
            },
          ].map((option, index) => (
            <label
              key={index}
              className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition"
            >
              <input
                type="radio"
                name="visibility"
                value={option.value}
                checked={UserPrivacy?.visibility === option.value}
                onChange={() => handlePrivacyChange(option.value as any)}
                className="mt-1"
              />
              <div>
                <p className="font-semibold text-gray-900">{option.label}</p>
                <p className="text-sm text-gray-600">{option.description}</p>
              </div>
            </label>
          ))}
        </div>
      </div> */}
    </motion.div>
  );
}