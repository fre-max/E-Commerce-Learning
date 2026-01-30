import { EmailContent, EmailRecipient, EmailSender } from "@/lib/zustand/Email/EmailStore";
import {
  Body,
  Head,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface MailProps {
  sender: EmailSender;
  recipient: EmailRecipient;
  content: EmailContent;
}

export default function Mail_3({ sender, recipient, content }: MailProps) {
  const initials = `${sender?.prenom?.[0] || ''}${sender?.nom?.[0] || ''}`.toUpperCase();

  return (
    <Html>
      <Preview>{content?.objet || "Candidature"}</Preview>
      <Tailwind>
        <Head />
        <Body className="bg-gradient-to-br from-slate-100 to-gray-200 p-4 font-sans">
          <Section className="max-w-xl mx-auto my-8 bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* <!-- Header compact avec logo/initiales --> */}
            <Section className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 relative">
              <div className="flex items-center justify-between">
                <div>
                  <Text className="text-3xl font-black text-white mb-1 m-0">
                    {sender?.prenom} {sender?.nom}
                  </Text>
                  <Text className="text-emerald-100 text-sm font-medium m-0">
                    {sender?.profession}
                  </Text>
                </div>
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30">
                  <Text className="text-3xl font-black text-white m-0">{initials}</Text>
                </div>
              </div>
            </Section>

            {/* <!-- Contenu principal --> */}
            <Section className="p-6">
              {/* <!-- Salutation et intro rapide --> */}
              <Text className="text-gray-800 font-semibold mb-4">
                {content?.salutation || "Bonjour,"}
              </Text>

              {/* <!-- Message principal condensé --> */}
              <Section className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5 mb-6 border-l-4 border-emerald-500">
                <Text className="text-gray-700 leading-relaxed m-0">
                  {content?.introduction}
                </Text>
              </Section>

              {/* <!-- Motivation --> */}
              {content?.motivation && (
                <Text className="text-gray-700 leading-relaxed mb-6">
                  {content.motivation}
                </Text>
              )}

              {/* <!-- Compétences --> */}
              {content?.competences && (
                <Section className="bg-gray-50 rounded-xl p-5 mb-6">
                  <Text className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide m-0">
                    Compétences Clés
                  </Text>
                  <Text className="text-gray-700 leading-relaxed m-0">
                    {content.competences}
                  </Text>
                </Section>
              )}

              {/* <!-- Valeur Ajoutée --> */}
              {content?.valeurAjoutee && (
                <Section className="mb-6">
                  <Text className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                    Valeur Ajoutée
                  </Text>
                  <Text className="text-gray-700 leading-relaxed">
                    {content.valeurAjoutee}
                  </Text>
                </Section>
              )}

              {/* <!-- CTA compact --> */}
              <Section className="text-center mb-6">
                <Link
                  href="#"
                  className="inline-block bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg no-underline"
                >
                  Voir mon CV
                </Link>
              </Section>

              {/* <!-- Closing --> */}
              <Text className="text-sm text-gray-700 text-center mb-6">
                {content?.conclusion || "Disponible pour échanger à votre convenance. 🗓️"}
              </Text>

              {/* <!-- Signature compacte --> */}
              <Section className="border-t-2 border-gray-100 pt-6">
                <Section className="text-center">
                  <Text className="font-black text-gray-900 text-lg mb-1 m-0">
                    {sender?.prenom} {sender?.nom}
                  </Text>
                  <div className="flex items-center justify-center gap-4 text-xs text-gray-600 mb-3">
                    {sender?.telephone && (
                      <Link href={`tel:${sender.telephone}`} className="text-emerald-600 no-underline">
                        {sender.telephone}
                      </Link>
                    )}
                    {sender?.email && (
                      <>
                        <Text className="text-gray-400 m-0">•</Text>
                        <Link href={`mailto:${sender.email}`} className="text-emerald-600 no-underline">
                          Email
                        </Link>
                      </>
                    )}
                  </div>
                  <Text className="text-xs text-gray-500 italic m-0">
                    {content?.signature || "Cordialement"}
                  </Text>
                </Section>
              </Section>
            </Section>

            {/* <!-- Footer minimaliste --> */}
            <Section className="bg-gradient-to-r from-emerald-500 to-teal-600 py-3 text-center">
              <Text className="text-xs text-white/80 m-0">
                Candidature envoyée le {new Date().toLocaleDateString()}
              </Text>
            </Section>
          </Section>
        </Body>
      </Tailwind>
    </Html>
  );
}
