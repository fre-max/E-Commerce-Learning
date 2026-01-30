"use client";
import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Download,
  Eye,
  Edit3,
  Sparkles,
} from "lucide-react";

export default function EditeurLettreMotivation() {
  const [formData, setFormData] = useState({
    nom: "Sophie Robert",
    prenom: "Sophie",
    metier: "Assistante en Communication",
    adresse: "351 Cours de la Libération",
    ville: "33400 Talence, France",
    email: "sophie@emploidakar.com",
    telephone: "+33 5 10 20 30 40",
    destinataireVille: "Paris",
    destinataireDate: "15 janvier 2025",
    destinataire: "Mme Dupont",
    destinataireAdresse: "Direction des Ressources Humaines",
    objet: "Candidature au poste de Stagiaire Assistant en Communication",
    paragraphe1:
      "Après avoir pris connaissance de votre offre de stage pour le poste d'Assistant en Communication, je me suis empressé de soumettre ma candidature pour votre considération. En tant que professionnel enthousiaste, féru de technologie avec de solides compétences en soutien administratif, en relations publiques et en promotion des missions, programmes et services de l'organisation, je suis convaincu que je dépasserai rapidement vos attentes pour ce rôle.",
    paragraphe2:
      "Au cours de ma formation, j'ai acquis une connaissance approfondie de toutes les disciplines du marketing et de la communication, des meilleures pratiques des médias sociaux à la rédaction d'un communiqué de presse ou d'un article de blog convaincant. Je maîtrise l'utilisation des principes majeurs du marketing pour atteindre les clients en ligne et hors ligne et générer des résultats.",
    paragraphe3:
      "Grâce à mes compétences dans la coordination de vastes programmes et initiatives de communication, ainsi qu'à mon expertise dans les médias sociaux et les outils Web, je suis convaincu que je serai un ajout précieux à votre équipe. J'ai hâte de discuter plus en détail du poste et de mes qualifications au cours d'un entretien. Merci pour votre temps et votre considération.",
    photoUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDownload = () => {
    alert("Fonctionnalité de téléchargement PDF à implémenter");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
              <Edit3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Éditeur de Lettre
              </h1>
              <p className="text-xs text-gray-500">
                Créez votre lettre de motivation parfaite
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="md:hidden px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              {showPreview ? "Éditer" : "Aperçu"}
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Télécharger PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Form Section */}
          <div
            className={`${showPreview ? "hidden md:block" : "block"} space-y-4`}
          >
            <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
              {/* Section: Informations personnelles */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-lg font-bold text-gray-900">
                    Informations personnelles
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Métier / Titre
                    </label>
                    <input
                      type="text"
                      name="metier"
                      value={formData.metier}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Adresse
                      </label>
                      <input
                        type="text"
                        name="adresse"
                        value={formData.adresse}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Ville
                      </label>
                      <input
                        type="text"
                        name="ville"
                        value={formData.ville}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      URL de la photo
                    </label>
                    <input
                      type="text"
                      name="photoUrl"
                      value={formData.photoUrl}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Section: Destinataire */}
              <div className="pt-6 border-t">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <h2 className="text-lg font-bold text-gray-900">
                    Destinataire
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Ville
                      </label>
                      <input
                        type="text"
                        name="destinataireVille"
                        value={formData.destinataireVille}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date
                      </label>
                      <input
                        type="text"
                        name="destinataireDate"
                        value={formData.destinataireDate}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nom du destinataire
                    </label>
                    <input
                      type="text"
                      name="destinataire"
                      value={formData.destinataire}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Adresse destinataire
                    </label>
                    <input
                      type="text"
                      name="destinataireAdresse"
                      value={formData.destinataireAdresse}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Section: Contenu */}
              <div className="pt-6 border-t">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-pink-600" />
                  <h2 className="text-lg font-bold text-gray-900">
                    Contenu de la lettre
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Objet
                    </label>
                    <input
                      type="text"
                      name="objet"
                      value={formData.objet}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Paragraphe 1
                    </label>
                    <textarea
                      name="paragraphe1"
                      value={formData.paragraphe1}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Paragraphe 2
                    </label>
                    <textarea
                      name="paragraphe2"
                      value={formData.paragraphe2}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Paragraphe 3 (Conclusion)
                    </label>
                    <textarea
                      name="paragraphe3"
                      value={formData.paragraphe3}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div
            className={`${
              showPreview ? "block" : "hidden md:block"
            } sticky top-24 h-fit`}
          >
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Aperçu en temps réel
                  </span>
                </div>
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
              </div>

              <div
                className="p-8 bg-white relative overflow-hidden"
                style={{ minHeight: "800px" }}
              >
                {/* Decorative elements */}
                <div
                  className="absolute top-0 left-0 w-32 h-32 bg-indigo-500 rounded-full opacity-10"
                  style={{
                    transform: "translate(-30%, -30%)",
                    filter: "blur(20px)",
                  }}
                ></div>
                <div
                  className="absolute top-0 right-0 w-48 h-48 bg-purple-300 rounded-full opacity-10"
                  style={{
                    transform: "translate(40%, -50%)",
                    filter: "blur(30px)",
                  }}
                ></div>
                <div className="absolute bottom-0 right-0 w-full h-16 bg-indigo-500 opacity-80"></div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="inline-block mb-4">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                        <img
                          src={formData.photoUrl}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <h1 className="text-3xl font-bold text-indigo-600 tracking-wider mb-2">
                      {formData.nom.toUpperCase()}
                    </h1>
                    <p className="text-base text-gray-700 mb-6">
                      {formData.metier}
                    </p>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-3 text-xs">
                      <div className="flex items-center justify-center gap-2">
                        <div className="bg-indigo-600 p-1.5 rounded">
                          <MapPin className="w-3 h-3 text-white" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold">{formData.adresse}</p>
                          <p className="text-gray-600">{formData.ville}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <div className="bg-indigo-600 p-1.5 rounded">
                            <Mail className="w-3 h-3 text-white" />
                          </div>
                          <p className="font-semibold">{formData.email}</p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <div className="bg-indigo-600 p-1.5 rounded">
                            <Phone className="w-3 h-3 text-white" />
                          </div>
                          <p className="font-semibold">{formData.telephone}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Letter Content */}
                  <div className="space-y-4 text-gray-800 text-xs">
                    <div className="text-right text-xs mb-6">
                      <p>
                        {formData.destinataireVille},{" "}
                        {formData.destinataireDate}
                      </p>
                      <p>{formData.destinataire}</p>
                      <p>{formData.destinataireAdresse}</p>
                    </div>

                    <p className="font-bold text-sm">
                      Objet : {formData.objet}
                    </p>
                    <p>{formData.destinataire},</p>
                    <p className="text-justify leading-relaxed">
                      {formData.paragraphe1}
                    </p>
                    <p className="text-justify leading-relaxed">
                      {formData.paragraphe2}
                    </p>
                    <p className="text-justify leading-relaxed">
                      {formData.paragraphe3}
                    </p>

                    <div className="text-right mt-8">
                      <p className="font-semibold">{formData.prenom}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
