import { Personal_Info } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";

/**
 * Génère une signature email HTML professionnelle basée sur les informations du profil
 * @param personalInfo - Informations personnelles de l'utilisateur
 * @returns HTML de la signature email
 */
export function generateEmailSignature(personalInfo: Personal_Info): string {
  const prenom = personalInfo.prenom?.value || '';
  const nom = personalInfo.nom?.value || '';
  const profession = personalInfo.profession?.value || '';
  const email = personalInfo.email?.value || '';
  const telephone = personalInfo.telephone?.value || '';
  const adresse = personalInfo.adresse?.value || '';

  const fullName = `${prenom} ${nom}`.trim();

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Signature Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table cellpadding="0" cellspacing="0" border="0" style="max-width: 500px; border-collapse: collapse;">
    <!-- Separator Line -->
    <tr>
      <td style="padding: 16px 0 12px 0;">
        <div style="height: 2px; background: linear-gradient(90deg, #3b82f6 0%, #06b6d4 100%); border-radius: 2px;"></div>
      </td>
    </tr>
    
    <!-- Main Content -->
    <tr>
      <td style="padding: 0;">
        <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
          <tr>
            <td style="padding: 0; vertical-align: top;">
              <!-- Name and Title -->
              <div style="margin-bottom: 8px;">
                <h3 style="margin: 0; font-size: 18px; font-weight: 700; color: #1e293b; line-height: 1.3;">
                  ${fullName}
                </h3>
                ${profession ? `
                <p style="margin: 4px 0 0 0; font-size: 14px; color: #64748b; line-height: 1.4;">
                  ${profession}
                </p>
                ` : ''}
              </div>

              <!-- Contact Information -->
              <table cellpadding="0" cellspacing="0" border="0" style="margin-top: 12px;">
                ${email ? `
                <tr>
                  <td style="padding: 4px 0;">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding-right: 8px; vertical-align: middle;">
                          <span style="font-size: 16px;">📧</span>
                        </td>
                        <td style="vertical-align: middle;">
                          <a href="mailto:${email}" style="color: #3b82f6; text-decoration: none; font-size: 14px; font-weight: 500;">
                            ${email}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                
                ${telephone ? `
                <tr>
                  <td style="padding: 4px 0;">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding-right: 8px; vertical-align: middle;">
                          <span style="font-size: 16px;">📱</span>
                        </td>
                        <td style="vertical-align: middle;">
                          <a href="tel:${telephone.replace(/\s/g, '')}" style="color: #475569; text-decoration: none; font-size: 14px;">
                            ${telephone}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                
                ${adresse ? `
                <tr>
                  <td style="padding: 4px 0;">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding-right: 8px; vertical-align: middle;">
                          <span style="font-size: 16px;">📍</span>
                        </td>
                        <td style="vertical-align: middle;">
                          <span style="color: #475569; font-size: 14px;">
                            ${adresse}
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
              </table>

              <!-- Footer Text -->
              <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #e2e8f0;">
                <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                  Cette signature a été générée par <strong style="color: #64748b;">Faso Baraa</strong>
                </p>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

/**
 * Télécharge une signature email HTML comme fichier
 * @param html - Le HTML de la signature
 * @param filename - Nom du fichier (sans extension)
 */
export function downloadSignatureHTML(html: string, filename: string = 'ma-signature-email'): void {
  console.log("⬇️ [SIGNATURE] Téléchargement de la signature:", filename);

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${filename}.html`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);

  console.log("✅ [SIGNATURE] Téléchargement lancé");
}

/**
 * Génère une signature email en texte brut (fallback)
 * @param personalInfo - Informations personnelles de l'utilisateur  
 * @returns Signature en texte brut
 */
export function generatePlainTextSignature(personalInfo: Personal_Info): string {
  const prenom = personalInfo.prenom?.value || '';
  const nom = personalInfo.nom?.value || '';
  const profession = personalInfo.profession?.value || '';
  const email = personalInfo.email?.value || '';
  const telephone = personalInfo.telephone?.value || '';
  const adresse = personalInfo.adresse?.value || '';

  const fullName = `${prenom} ${nom}`.trim();

  let signature = '\n\n───────────────────────\n';
  signature += `${fullName}\n`;

  if (profession) {
    signature += `${profession}\n`;
  }

  if (email || telephone || adresse) {
    signature += '\n';
  }

  if (email) {
    signature += `📧 ${email}\n`;
  }

  if (telephone) {
    signature += `📱 ${telephone}\n`;
  }

  if (adresse) {
    signature += `📍 ${adresse}\n`;
  }

  signature += '───────────────────────\n';

  return signature;
}
