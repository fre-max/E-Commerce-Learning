import { EmailContent, EmailRecipient, EmailSender } from "@/lib/zustand/Email/EmailStore";
import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Section,
  Tailwind,
  Text
} from '@react-email/components';

interface MailProps {
  sender: EmailSender;
  recipient: EmailRecipient;
  content: EmailContent;
}

export default function Mail_1({ sender, recipient, content }: MailProps) {
  // Générer les initiales si pas de photo
  const initials = `${sender?.prenom?.[0] || ''}${sender?.nom?.[0] || ''}`.toUpperCase();

  return (
    <Html>
      <Tailwind>
        <Head />
        <Body className="bg-gray-50 font-sans">
          <Container className="mx-auto my-8 max-w-2xl">


            {/* Contenu principal */}
            <Section className="bg-white p-8 rounded-b-xl border border-gray-200">

              <div>
                {/* Header avec photo/initiales */}
                <Section className="text-center mb-8">
                  <div className="inline-block mb-4">
                    {sender?.photoProfil ? (
                      <Img
                        src={sender.photoProfil}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-indigo-600 flex items-center justify-center">
                        <Text className="text-4xl font-bold text-white m-0">{initials}</Text>
                      </div>
                    )}
                  </div>

                  <Text className="text-3xl font-bold text-indigo-600 tracking-wider mb-2 m-0">
                    {`${sender?.prenom || ''} ${sender?.nom || ''}`.toUpperCase()}
                  </Text>
                  <Text className="text-base text-gray-700 mb-6 m-0">
                    {sender?.profession || ''}
                  </Text>

                  {/* Contact Info */}
                  <div className="flex flex-col gap-3 text-xs">
                    {sender?.adresse && (
                      <div className="flex items-center justify-center gap-2">
                        <div className="bg-indigo-600 p-1.5 rounded">
                          <Text className="text-white m-0">📍</Text>
                        </div>
                        <div className="text-left">
                          <Text className="font-semibold m-0">{sender.adresse}</Text>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-4">
                      {sender?.email && (
                        <div className="flex items-center gap-1.5">
                          <div className="bg-indigo-600 p-1.5 rounded">
                            <Text className="text-white m-0">✉️</Text>
                          </div>
                          <Text className="font-semibold m-0">{sender.email}</Text>
                        </div>
                      )}

                      {sender?.telephone && (
                        <div className="flex items-center gap-1.5">
                          <div className="bg-indigo-600 p-1.5 rounded">
                            <Text className="text-white m-0">📞</Text>
                          </div>
                          <Text className="font-semibold m-0">{sender.telephone}</Text>
                        </div>
                      )}
                    </div>
                  </div>
                </Section>

                {/* Contenu de la lettre */}
                <Section className="space-y-4 text-gray-800 text-xs">
                  {/* Destinataire */}
                  {recipient?.nom && (
                    <div className="text-right text-xs mb-6">
                      <Text className="m-0">
                        {new Date().toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </Text>
                      {recipient.entreprise && <Text className="m-0">{recipient.entreprise}</Text>}
                      <Text className="m-0">{recipient.nom}</Text>
                      {recipient.adresse && <Text className="m-0">{recipient.adresse}</Text>}
                    </div>
                  )}

                  {/* Objet */}
                  {content?.objet && (
                    <Text className="font-bold text-sm m-0">
                      Objet : {content.objet}
                    </Text>
                  )}

                  {/* Salutation */}
                  <Text className="m-0">{content?.salutation || 'Madame, Monsieur,'}</Text>

                  {/* Introduction */}
                  {content?.introduction && (
                    <Text className="text-justify leading-relaxed m-0">
                      {content.introduction}
                    </Text>
                  )}

                  {/* Motivation */}
                  {content?.motivation && (
                    <Text className="text-justify leading-relaxed m-0">
                      {content.motivation}
                    </Text>
                  )}

                  {/* Compétences */}
                  {content?.competences && (
                    <Text className="text-justify leading-relaxed m-0">
                      {content.competences}
                    </Text>
                  )}

                  {/* Valeur Ajoutée */}
                  {content?.valeurAjoutee && (
                    <Text className="text-justify leading-relaxed m-0">
                      {content.valeurAjoutee}
                    </Text>
                  )}

                  {/* Conclusion */}
                  {content?.conclusion && (
                    <Text className="text-justify leading-relaxed m-0">
                      {content.conclusion}
                    </Text>
                  )}

                  {/* Signature */}
                  <div className="text-right mt-8">
                    <Text className="font-semibold m-0">
                      {sender?.prenom || ''} {sender?.nom || ''}
                    </Text>
                    <Text className="m-0">
                      {content?.signature || ''}
                    </Text>
                  </div>
                </Section>
              </div>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
