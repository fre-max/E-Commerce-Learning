// "use client";
import { FileText, Mail, User } from "lucide-react";
import React from "react";
import Mail_3 from "../../../../../Template Store/Email_Templates/Mail_3";

import { pretty, render } from "@react-email/render";

export async function EmailPreviewFrame({
  Mail = <Mail_3 {...({} as any)} />,
  SetMail,
}: {
  Mail?: React.JSX.Element;
  SetMail?: () => void;
}) {
  const htmlContent = await pretty(await render(Mail));
  //   const [html, setHtml] = useState("");

  //   // Générer le HTML à partir du composant React Email

  //   setHtml(htmlContent);

  return (
    <EmailDecorative>
      {/* <div dangerouslySetInnerHTML={{ __html: htmlContent }} /> */}
      {Mail}
      {/* <div
        dangerouslySetInnerHTML={{ __html: htmlContent }}
        suppressHydrationWarning
      /> */}
      {/* <iframe
          srcDoc={htmlContent}
          className="w-full h-full bg-white"
          title="Email Preview"
          sandbox="allow-scripts allow-same-origin"
        /> */}
    </EmailDecorative>
  );
}

export function EmailDecorative({ children }: { children: React.ReactNode }) {
  //   const handleCopy = () => {
  //     navigator.clipboard.writeText(emailContent);
  //     setCopied(true);
  //     setTimeout(() => setCopied(false), 2000);
  //   };

  return (
    <div className="min-h-screen  flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* Email Client Interface */}
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
          {/* Email Header */}
          <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Mail className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">
                  Nouveau message
                </h1>
                <p className="text-blue-100 text-xs">
                  Email de candidature professionnel
                </p>
              </div>
            </div>
          </div>

          {/* Email Fields */}
          <div className="border-b border-gray-200">
            <div className="p-4 space-y-3">
              {/* From */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">
                  De :
                </label>
                <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                  <User size={16} className="text-blue-600" />
                  <span className="text-sm text-gray-800">Sacha Dubois</span>
                  <span className="text-sm text-gray-500">
                    &lt;hello@reallygreatsite.com&gt;
                  </span>
                </div>
              </div>

              {/* To */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">
                  À :
                </label>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="recruteur@entreprise.com"
                    className="w-full bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">
                  Objet :
                </label>
                <div className="flex-1">
                  <input
                    type="text"
                    value="Candidature au poste de [Intitulé du poste] - Sacha Dubois"
                    className="w-full bg-blue-50 rounded-lg px-3 py-2 text-sm text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                    readOnly
                  />
                </div>
              </div>

              {/* Attachments */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">
                  Pièces :
                </label>
                <div className="flex-1 flex gap-2">
                  <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2 flex items-center gap-2">
                    <FileText size={16} className="text-green-600" />
                    <span className="text-xs font-medium text-green-700">
                      CV_Sacha_Dubois.pdf
                    </span>
                    <span className="text-xs text-green-600">240 KB</span>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg px-3 py-2 flex items-center gap-2">
                    <FileText size={16} className="text-purple-600" />
                    <span className="text-xs font-medium text-purple-700">
                      Lettre_Motivation.pdf
                    </span>
                    <span className="text-xs text-purple-600">180 KB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Email Body */}
          <div className="p-6 bg-linear-to-b from-white to-gray-50">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <pre className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-sans">
                {children}
              </pre>
            </div>

            {/* Tips Section */}
            {/* <div className="mt-6 bg-blue-50 rounded-xl p-5 border border-blue-100">
              <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                <Building2 size={18} />
                Conseils pour un email efficace
              </h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-blue-600"
                  />
                  <span>
                    <strong>Objet clair :</strong> Incluez le titre du poste et
                    votre nom
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-blue-600"
                  />
                  <span>
                    <strong>Concision :</strong> 150-200 mots maximum, le
                    recruteur doit comprendre rapidement
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-blue-600"
                  />
                  <span>
                    <strong>Personnalisation :</strong> Mentionnez le nom de
                    l'entreprise et du poste spécifique
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-blue-600"
                  />
                  <span>
                    <strong>Résultats chiffrés :</strong> Ajoutez 2-3
                    réalisations concrètes avec des chiffres
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-blue-600"
                  />
                  <span>
                    <strong>Signature complète :</strong> Nom, fonction,
                    téléphone, email, LinkedIn
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-blue-600"
                  />
                  <span>
                    <strong>Relecture :</strong> Zéro faute d'orthographe,
                    vérifiez tout avant d'envoyer
                  </span>
                </li>
              </ul>
            </div>

            {/* Variations Section */}
            {/*<div className="mt-6 grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100">
                <h4 className="font-bold text-green-900 mb-2 text-sm">
                  ✅ Version Courte (Candidature spontanée)
                </h4>
                <p className="text-xs text-green-800 leading-relaxed">
                  "Madame, Monsieur,
                  <br />
                  <br />
                  Passionné(e) par [domaine], je souhaite rejoindre [entreprise]
                  en tant que [poste]. Mon expérience en [compétence] et mes
                  résultats chez [entreprise précédente] ([réalisation
                  chiffrée]) me permettront de contribuer efficacement à vos
                  projets.
                  <br />
                  <br />
                  Mon CV et lettre de motivation sont en pièces jointes. Je
                  reste disponible pour échanger.
                  <br />
                  <br />
                  Cordialement, [Votre nom]"
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-100">
                <h4 className="font-bold text-orange-900 mb-2 text-sm">
                  🎯 Version Réseau (Recommandation)
                </h4>
                <p className="text-xs text-orange-800 leading-relaxed">
                  "Bonjour [Prénom],
                  <br />
                  <br />
                  [Nom du contact] m'a recommandé de vous contacter concernant
                  le poste de [poste] chez [entreprise]. Avec [X ans]
                  d'expérience en [domaine], j'ai contribué à [réalisation]. Je
                  serais ravi(e) d'échanger sur cette opportunité.
                  <br />
                  <br />
                  CV et lettre joints. Merci pour votre considération.
                  <br />
                  <br />
                  Bien cordialement, [Votre nom]"
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
            {/*<div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-300 transition flex items-center gap-2">
                <Paperclip size={16} />
                Joindre
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition flex items-center gap-2"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copié !" : "Copier le texte"}
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-bold hover:from-blue-700 hover:to-indigo-700 transition flex items-center gap-2 shadow-lg">
                <Send size={16} />
                Envoyer
              </button>
            </div>
          </div> */}
          </div>

          {/* Footer Note */}
          <div className="mt-4 text-center text-sm text-gray-600">
            <p>
              💡 <strong>Astuce :</strong> Envoyez votre email en début de
              semaine (mardi-mercredi) entre 8h-10h pour maximiser vos chances
              d'être lu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
