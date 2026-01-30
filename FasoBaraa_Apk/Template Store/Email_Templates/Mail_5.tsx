import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface JobApplicationEmailProps {
  applicantName?: string;
  applicantEmail?: string;
  applicantPhone?: string;
  jobTitle?: string;
  companyName?: string;
  coverLetter?: string;
  resumeLink?: string;
  portfolioLink?: string;
  linkedInUrl?: string;
  yearsOfExperience?: number;
  applicationDate?: string;
}

export const Mail_5 = ({
  applicantName = "Jean Dupont",
  applicantEmail = "jean.dupont@example.com",
  applicantPhone = "+33 6 12 34 56 78",
  jobTitle = "Développeur Full Stack Senior",
  companyName = "TechCorp",
  coverLetter = "Je suis très intéressé par le poste de Développeur Full Stack au sein de votre entreprise. Avec plus de 5 ans d'expérience en React, Node.js et TypeScript, je suis convaincu de pouvoir apporter une réelle valeur ajoutée à votre équipe.",
  resumeLink = "https://example.com/resume.pdf",
  portfolioLink = "https://portfolio.example.com",
  linkedInUrl = "https://linkedin.com/in/jeandupont",
  yearsOfExperience = 5,
  applicationDate = new Date().toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
}: JobApplicationEmailProps) => {
  const previewText = `Candidature de ${applicantName} pour le poste de ${jobTitle}`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Tailwind>
        <Body className="bg-gray-50 font-sans">
          <Container className="mx-auto my-10 max-w-[600px] bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Header avec dégradé */}
            <Section className="bg-linear-to-r from-blue-600 to-blue-800 px-8 py-10">
              <Heading className="text-white text-3xl font-bold m-0 text-center">
                Candidature
              </Heading>
              <Text className="text-blue-100 text-center text-lg mt-2 mb-0">
                {jobTitle}
              </Text>
            </Section>

            {/* Contenu principal */}
            <Section className="px-8 py-6">
              <Text className="text-gray-700 text-base leading-relaxed mb-4">
                Bonjour,
              </Text>

              <Text className="text-gray-700 text-base leading-relaxed mb-4">
                Je me permets de vous adresser ma candidature pour le poste de{" "}
                <Text>{jobTitle}</Text> au sein de <Text>{companyName}</Text>.
              </Text>

              <Text className="text-gray-700 text-base leading-relaxed mb-6">
                {coverLetter}
              </Text>

              {/* Informations du candidat */}

              {/* Boutons d'action */}

              <Text className="text-gray-700 text-base leading-relaxed mb-4">
                Je reste à votre disposition pour tout complément d'information
                et serais ravi de vous rencontrer pour discuter de cette
                opportunité.
              </Text>

              <Text className="text-gray-700 text-base leading-relaxed mb-0">
                Cordialement,
                <br />
                <strong>{applicantName}</strong>
              </Text>
            </Section>

            <Hr className="border-gray-200 my-0" />

            {/* Footer */}
            <Section className="px-8 py-6 bg-gray-100">
              <Text className="text-gray-500 text-sm text-center mb-2">
                Candidature envoyée le {applicationDate}
              </Text>
              <Text className="text-gray-400 text-xs text-center m-0">
                Cet email est une candidature professionnelle. Merci de ne pas
                répondre directement à cet email automatique.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

// Props par défaut pour la prévisualisation
Mail_5.PreviewProps = {
  applicantName: "Sophie Martin",
  applicantEmail: "sophie.martin@example.com",
  applicantPhone: "+33 6 98 76 54 32",
  jobTitle: "Designer UI/UX Senior",
  companyName: "CreativeStudio",
  coverLetter:
    "Passionnée par le design centré utilisateur et forte de 6 ans d'expérience, je suis convaincue que mes compétences en Figma, prototypage et recherche utilisateur correspondent parfaitement aux besoins de votre équipe. Mon approche collaborative et ma capacité à transformer des concepts complexes en interfaces intuitives ont permis d'augmenter l'engagement utilisateur de 40% dans mes précédents projets.",
  resumeLink: "https://example.com/cv-sophie-martin.pdf",
  portfolioLink: "https://sophiemartin.design",
  linkedInUrl: "https://linkedin.com/in/sophiemartin",
  yearsOfExperience: 6,
  applicationDate: "15 janvier 2025",
} as JobApplicationEmailProps;

export default Mail_5;
