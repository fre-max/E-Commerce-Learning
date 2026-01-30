import { EmailContent, EmailRecipient, EmailSender } from "@/lib/zustand/Email/EmailStore";
import {
  Body,
  Container,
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

export default function Mail_2({ sender, recipient, content }: MailProps) {
  const initials = `${sender?.prenom?.[0] || ''}${sender?.nom?.[0] || ''}`.toUpperCase();

  return (
    <Html>
      <Preview>{content?.objet || "Candidature"}</Preview>
      <Tailwind>
        <Head />
        <Body className="bg-gray-100 p-4 md:p-8 font-sans">
          <Container className="max-w-2xl mx-auto my-8 bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* <!-- Header avec dégradé --> */}
            <Section className="bg-linear-to-r from-purple-600 via-indigo-600 to-blue-600 p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full translate-x-32 translate-y-32"></div>
              </div>
              <div className="relative z-10">
                <Text className="text-4xl md:text-5xl font-black text-white mb-2 m-0">
                  {sender?.prenom} {sender?.nom}
                </Text>
                <Text className="text-lg text-purple-100 font-medium m-0">
                  {sender?.profession}
                </Text>
              </div>
            </Section>

            {/* <!-- Contenu principal --> */}
            <Section className="p-8 md:p-10">
              {/* <!-- Salutation --> */}
              <Text className="text-gray-800 font-semibold text-lg mb-6">
                {content?.salutation || "Madame, Monsieur,"}
              </Text>

              {/* <!-- Box d'introduction --> */}
              <Section className="bg-linear-to-br from-purple-50 to-blue-50 border-l-4 border-purple-600 rounded-r-xl p-6 mb-8">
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
                <Text className="text-gray-700 leading-relaxed mb-8">
                  {content.competences}
                </Text>
              )}

              {/* <!-- Valeur Ajoutée --> */}
              {content?.valeurAjoutee && (
                <Section className="mb-8">
                  <Text className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2 m-0">
                    <span className="text-purple-600">🎯</span>
                    Valeur Ajoutée
                  </Text>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <Text className="text-gray-700 leading-relaxed m-0">
                      {content.valeurAjoutee}
                    </Text>
                  </div>
                </Section>
              )}

              {/* <!-- Conclusion --> */}
              {content?.conclusion && (
                <Text className="text-gray-700 leading-relaxed mb-8">
                  {content.conclusion}
                </Text>
              )}

              {/* <!-- Call to Action --> */}
              <Section className="bg-linear-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-8 text-center mb-8">
                <Text className="text-white text-lg font-semibold mb-5 m-0">
                  Découvrez mon parcours complet
                </Text>
                <Link
                  href="#"
                  className="inline-block bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-base hover:shadow-lg hover:scale-105 transition-all no-underline"
                >
                  Voir mon CV en ligne →
                </Link>
              </Section>

              {/* <!-- Signature --> */}
              <Section className="border-t-2 border-gray-200 pt-8">
                <div className="flex items-center justify-between">
                  <div>
                    <Text className="text-xl font-black text-gray-900 mb-1 m-0">
                      {sender?.prenom} {sender?.nom}
                    </Text>
                    <Text className="text-sm text-gray-600 font-medium mb-4 m-0">
                      {sender?.profession}
                    </Text>

                    {/* <!-- Contacts --> */}
                    <div className="space-y-2">
                      {sender?.telephone && (
                        <Text className="text-sm text-gray-700 m-0">
                          📞 {sender.telephone}
                        </Text>
                      )}
                      {sender?.email && (
                        <Text className="text-sm text-gray-700 m-0">
                          📧 {sender.email}
                        </Text>
                      )}
                      {sender?.adresse && (
                        <Text className="text-sm text-gray-700 m-0">
                          📍 {sender.adresse}
                        </Text>
                      )}
                    </div>
                  </div>
                  {/* <!-- Avatar initiales --> */}
                  <div className="w-20 h-20 bg-linear-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg shrink-0">
                    <Text className="text-3xl font-black text-white m-0">{initials}</Text>
                  </div>
                </div>
              </Section>

              {/* <!-- Footer --> */}
              <Section className="bg-linear-to-r from-gray-50 to-blue-50 border-t border-gray-200 p-6 text-center mt-8">
                <Text className="text-sm font-semibold text-gray-800 mb-1 m-0">
                  {sender?.prenom} {sender?.nom} • {sender?.profession}
                </Text>
                <Text className="text-xs text-gray-600 mb-3 m-0">
                  Cet email a été envoyé dans le cadre d'une candidature professionnelle
                </Text>
              </Section>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
