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

export default function Mail_4({ sender, recipient, content }: MailProps) {
  const initials = `${sender?.prenom?.[0] || ''}${sender?.nom?.[0] || ''}`.toUpperCase();

  return (
    <Html>
      <Preview>{content?.objet || "Candidature"}</Preview>
      <Tailwind>
        <Head />
        <Body className="bg-gray-50 p-4 font-sans">
          <Section className="max-w-xl mx-auto my-8 bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* <!-- Mini Header --> */}
            <Section className="bg-gradient-to-r from-rose-500 to-pink-600 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <Text className="text-2xl font-black text-white m-0">
                    {sender?.prenom} {sender?.nom}
                  </Text>
                  <Text className="text-rose-100 text-xs m-0">
                    {content?.objet || "Candidature"}
                  </Text>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Text className="text-2xl font-black text-white m-0">{initials}</Text>
                </div>
              </div>
            </Section>

            {/* <!-- Contenu ultra compact --> */}
            <Section className="p-6">
              <Text className="text-sm text-gray-700 leading-relaxed mb-4">
                <span className="font-bold">{content?.salutation || "Bonjour,"}</span>
                <br />
                {content?.introduction}
              </Text>

              {/* <!-- Motivation / Compétences combinées --> */}
              {(content?.motivation || content?.competences) && (
                <Section className="bg-rose-50 rounded-lg p-3 border border-rose-100 mb-4">
                  <Text className="text-sm text-gray-700 m-0">
                    {content?.motivation} {content?.competences}
                  </Text>
                </Section>
              )}

              {/* <!-- CTA --> */}
              <Link
                href="#"
                className="block text-center bg-gradient-to-r from-rose-500 to-pink-600 text-white px-5 py-3 rounded-xl font-bold text-sm mb-4 hover:shadow-lg transition no-underline"
              >
                📄 Voir mon CV complet
              </Link>

              {/* <!-- Quick contact --> */}
              <Section className="text-center border-t pt-4">
                <Text className="text-sm font-bold text-gray-900 mb-1 m-0">
                  {sender?.prenom} {sender?.nom}
                </Text>
                <div className="text-xs text-gray-600 space-x-2">
                  {sender?.telephone && <span>📞 {sender.telephone}</span>}
                  {sender?.email && <span> • 📧 {sender.email}</span>}
                </div>
              </Section>
            </Section>

            {/* <!-- Footer --> */}
            <Section className="bg-rose-50 py-2 text-center">
              <Text className="text-xs text-gray-600 m-0">📎 CV et Lettre joints</Text>
            </Section>
          </Section>
        </Body>
      </Tailwind>
    </Html>
  );
}
