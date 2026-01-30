" use client";
import { EmailDecorative } from "@/app/Candidat/Mon_Email/Creation/_Creation/Email_Frame";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SwitchDemo } from "@/components/ui/Toogle";
import { db } from "@/lib/db";
import { prepareEmailAttachmentsFromStore } from "@/lib/email-helpers";
import auth from "@/lib/Firebase/Firebase.config";
import { downloadSignatureHTML, generateEmailSignature } from "@/lib/utils/emailSignature";
import { cn } from "@/lib/utils/utils";
import { useApplicationDocumentStore } from "@/lib/zustand/ApplicationDocumentStore";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { useBaaraStore } from "@/lib/zustand/Job_Store/Baara_Store";
import { useProfileStore } from "@/lib/zustand/StoreContext";
import Mail_4 from "@/Template Store/Email_Templates/Mail_4";
import { render } from "@react-email/render";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { ChevronDown, ChevronUp, Download, FileText, Loader2, Mail, Send } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { EmailAuthStatusFirebase } from "./EmailAuthStatusFirebase";
import { EmailPreview } from "./EmailPreview";

import { BlockingIssuesModal, Issue } from "../BlockingIssuesModal";

export default function Step4() {
  const params = useParams();
  const jobId = Number(params.Job);

  const {
    emailTemplate,
    setEmailTemplate,
    emailContent,
    updateEmailContent,
    emailSubject
  } = useApplicationStore();

  const { Baara } = useBaaraStore();
  const currentJob = useMemo(() => Baara.find(j => j.id === jobId), [Baara, jobId]);
  const recipientEmail = currentJob?.company ? `recrutement@${currentJob.company.toLowerCase().replace(/\s+/g, '')}.com` : 'recruteur@example.com';

  const { getApplicationDocuments } = useApplicationDocumentStore();
  const applicationDocs = getApplicationDocuments(jobId);

  const profile = useProfileStore((state) => state?.UserPersonal_Info);
  const emailSignatureHTML = useMemo(() => {
    return profile ? generateEmailSignature(profile) : '';
  }, [profile]);

  const [state, setstate] = useState(emailTemplate === 'modern');
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState<{ success: boolean; message: string } | null>(null);
  const [currentUser, setCurrentUser] = useState(auth.currentUser);
  const [showSignaturePreview, setShowSignaturePreview] = useState(false);
  const [showAttachmentsPreview, setShowAttachmentsPreview] = useState(true);

  const [showBlockingModal, setShowBlockingModal] = useState(false);
  const [issues, setIssues] = useState<Issue[]>([]);

  const { sender, recipient, content } = useEmailStore();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleToggle = () => {
    const newState = !state;
    setstate(newState);
    setEmailTemplate(newState ? 'modern' : 'classic');
  };

  const handlePostuler = async () => {
    if (emailTemplate === 'modern') {
      const validationErrors: Issue[] = [];

      if (!currentUser) {
        validationErrors.push({
          id: 'auth-required',
          title: 'Connexion Requise',
          description: 'Pour envoyer un email moderne authentifié, vous devez vous connecter avec Google.',
          severity: 'error',
          actionLabel: 'Me connecter',
          onAction: async () => {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
          }
        });
      }

      if (applicationDocs.length === 0) {
        validationErrors.push({
          id: 'no-docs',
          title: 'Aucun document',
          description: 'Veuillez ajouter au moins un document (CV, Lettre) avant d\'envoyer.',
          severity: 'error',
          actionLabel: 'Retourner aux documents',
          onAction: () => {
            // Ideally navigate to Step 3, but Step4 is isolated. 
            // We leave it to user to click 'Previous' in navigation.
          }
        });
      }

      if (validationErrors.length > 0) {
        setIssues(validationErrors);
        setShowBlockingModal(true);
        return;
      }

      setSending(true);
      setSendResult(null);

      try {
        // Incremental Auth: Request Gmail scope
        const provider = new GoogleAuthProvider();
        provider.addScope('https://www.googleapis.com/auth/gmail.send');

        // We force a popup to get the access token with the new scope
        const result = await signInWithPopup(auth, provider);
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const accessToken = credential?.accessToken;

        if (!accessToken) {
          throw new Error("Impossible d'obtenir le jeton d'accès Google.");
        }

        // Prepare attachments from ApplicationDocumentStore
        console.log("📎 [STEP4] Préparation des pièces jointes...");
        const attachments = await prepareEmailAttachmentsFromStore(applicationDocs, db);

        if (attachments.length === 0) {
          throw new Error("Impossible de préparer les pièces jointes");
        }

        const htmlBody = await render(<Mail_4 sender={sender} recipient={recipient} content={content} />);

        const response = await fetch('/api/send-email-firebase', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            to: recipientEmail,
            subject: emailSubject || `Candidature - ${currentJob?.title || 'Poste'}`,
            htmlBody,
            attachments
          })
        });

        const apiResult = await response.json();

        if (response.ok) {
          setSendResult({ success: true, message: "Email envoyé avec succès via Gmail !" });
          toast.success("Candidature envoyée !");
        } else {
          const errorMessage = apiResult.details
            ? `${apiResult.error}: ${apiResult.details}`
            : (apiResult.error || "Erreur lors de l'envoi");
          throw new Error(errorMessage);
        }
      } catch (error: any) {
        console.error('Error sending email:', error);
        setSendResult({ success: false, message: error.message || "Une erreur s'est produite" });
        toast.error("Erreur lors de l'envoi de l'email");
      } finally {
        setSending(false);
      }
    } else {
      // Fallback to mailto
      const subject = emailSubject || "Candidature - [Titre du poste]";
      const body = emailContent || "Veuillez trouver ci-joint ma candidature.";
      window.location.href = `mailto:${recipientEmail || 'recruteur@example.com'}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSendResult({ success: true, message: "Client email ouvert" });
    }
  };


  return (
    <div className="w-full flex flex-col pb-10 max-w-7xl mx-auto px-4">
      {/* Blocking Issues Modal for Submit */}
      <BlockingIssuesModal
        isOpen={showBlockingModal}
        onClose={() => setShowBlockingModal(false)}
        issues={issues}
      />

      {/* Header with toggle */}
      <div className="w-full flex gap-2.5 justify-center items-center mb-6">
        <p
          className={cn(
            "text-xl text-gray-600",
            !state && "text-xl text-black font-bold underline "
          )}
        >
          Email Classic
        </p>
        <SwitchDemo state={state} setter={handleToggle} />
        <p
          className={cn(
            "text-xl text-gray-600",
            state && "text-xl text-black font-bold underline "
          )}
        >
          Nos Models
        </p>
      </div>

      {/* Main Content Grid - 2 colonnes sur desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

        {/* Left Column - Attachments & Signature */}
        <div className="space-y-4">

          {/* Attachments Recap */}
          {applicationDocs.length > 0 && (
            <div className="bg-white border-2 border-blue-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setShowAttachmentsPreview(!showAttachmentsPreview)}
                className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">
                      Pièces jointes ({applicationDocs.length})
                    </h3>
                    <p className="text-sm text-gray-600">
                      {(applicationDocs.reduce((sum, doc) => {
                        const size = parseFloat(doc.fileSize || '0');
                        return sum + size;
                      }, 0)).toFixed(2)} MB total
                    </p>
                  </div>
                </div>
                {showAttachmentsPreview ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {showAttachmentsPreview && (
                <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                  {applicationDocs.map((doc, index) => (
                    <div
                      key={doc.id}
                      className="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-lg"
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xs">
                        {index + 1}
                      </div>
                      <FileText className="w-4 h-4 text-gray-600 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate text-xs">
                          {doc.fileName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {doc.documentType} • {doc.fileSize}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Email Signature Section */}
          {profile && emailSignatureHTML && (
            <div className="bg-white border-2 border-purple-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setShowSignaturePreview(!showSignaturePreview)}
                className="w-full flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-purple-600" />
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">
                      Signature email
                    </h3>
                    <p className="text-sm text-gray-600">
                      Générée depuis votre profil
                    </p>
                  </div>
                </div>
                {showSignaturePreview ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {showSignaturePreview && (
                <div className="p-3">
                  <div
                    className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm max-h-48 overflow-y-auto"
                    dangerouslySetInnerHTML={{ __html: emailSignatureHTML }}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadSignatureHTML(emailSignatureHTML, `signature-${profile.prenom?.value || 'email'}`)}
                    className="mt-2 w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger la signature HTML
                  </Button>
                  <p className="mt-2 text-xs text-gray-500 text-center">
                    ℹ️ Ouvrez le fichier dans votre navigateur, puis copiez dans Gmail/Outlook
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Firebase Auth Section - Compact */}
          {state && (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-800 mb-3 font-medium">
                📧 Connexion Google requise pour envoi stylisé
              </p>
              <EmailAuthStatusFirebase />
            </div>
          )}
        </div>

        {/* Right Column - Email Preview/Content */}
        <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-gray-50 border-b-2 border-gray-200 p-4">
            <h3 className="font-bold text-lg text-gray-900">
              {state ? "Aperçu de l'email" : "Contenu de l'email"}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              À: <span className="font-medium">{recipientEmail}</span>
            </p>
            <p className="text-sm text-gray-600">
              Objet: <span className="font-medium">{emailSubject || `Candidature - ${currentJob?.title || 'Poste'}`}</span>
            </p>
          </div>

          <div className="p-4 max-h-[500px] overflow-y-auto">
            {state ? (
              <Mail_Moderne />
            ) : (
              <Mail_Classic content={emailContent} setContent={updateEmailContent} />
            )}
          </div>
        </div>
      </div>

      {/* Send Result */}
      {sendResult && (
        <div className={cn(
          "mb-4 p-4 rounded-lg w-full",
          sendResult.success ? "bg-green-50 border-2 border-green-200 text-green-800" : "bg-red-50 border-2 border-red-200 text-red-800"
        )}>
          {sendResult.message}
        </div>
      )}

      {/* Send Button - Centered and prominent */}
      <div className="flex justify-center">
        <Button
          size="lg"
          className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-12 py-6 text-lg rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition-all"
          onClick={handlePostuler}
          disabled={sending || (state && !currentUser) || applicationDocs.length === 0}
        >
          {sending ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send className="w-6 h-6" />
              Postuler maintenant
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

function Mail_Moderne() {

  return (
    <div className="flex justify-center items-center">
      <div className="transform scale-90 origin-top">
        <EmailDecorative>
          <EmailPreview id="Mail_4" />
        </EmailDecorative>
      </div>
    </div>
  );
}

function Mail_Classic({ content, setContent }: { content: string, setContent: (c: string) => void }) {
  return (
    <div className="w-full h-full flex flex-col">
      <Textarea
        placeholder="Madame, Monsieur, Je souhaite candidater au poste de..."
        className="min-h-[350px] text-base p-4 border-0 focus:ring-0"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </div>
  );
}
