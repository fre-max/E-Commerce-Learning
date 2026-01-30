import { EmailSender } from "@/lib/zustand/Email/EmailStore";
import { render } from "@react-email/render";

/**
 * Génère une signature email en HTML à partir des données de l'utilisateur
 */
/**
 * Génère une signature email en HTML à partir des données de l'utilisateur
 */
/**
 * Génère le HTML à partir d'un composant React (Template)
 */
export async function generateHTMLSignature(component: React.ReactElement): Promise<string> {
    return await render(component);
}


/**
 * Génère une version texte simple de la signature
 */
export function generatePlainTextSignature(sender: EmailSender): string {
    const lines: string[] = [];

    lines.push(`${sender?.prenom || ''} ${sender?.nom || ''}`);
    if (sender?.profession) lines.push(sender.profession);
    lines.push('---');
    if (sender?.email) lines.push(`✉️ ${sender.email}`);
    if (sender?.telephone) lines.push(`📞 ${sender.telephone}`);
    if (sender?.adresse) lines.push(`📍 ${sender.adresse}`);

    return lines.join('\n');
}

/**
 * Télécharge la signature en tant que fichier HTML
 */
export function downloadSignature(html: string, filename: string = 'signature.html') {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Copie le HTML dans le presse-papiers
 */
/**
 * Copie le HTML dans le presse-papiers de manière robuste
 */
export async function copyToClipboard(html: string): Promise<boolean> {
    try {
        // Méthode moderne avec Clipboard API
        if (navigator.clipboard && navigator.clipboard.write) {
            const text = new DOMParser().parseFromString(html, 'text/html').body.textContent || '';

            const typeHtml = "text/html";
            const typeText = "text/plain";

            const blobHtml = new Blob([html], { type: typeHtml });
            const blobText = new Blob([text], { type: typeText });

            const data = [new ClipboardItem({
                [typeHtml]: blobHtml,
                [typeText]: blobText
            })];

            await navigator.clipboard.write(data);
            return true;
        } else {
            throw new Error("Clipboard API not supported");
        }
    } catch (error) {
        console.warn('Clipboard API failed, trying fallback execCommand:', error);

        // Fallback pour les anciens navigateurs ou contextes non sécurisés
        try {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;
            tempDiv.style.position = 'fixed'; // Fixed pour éviter le scroll
            tempDiv.style.left = '-9999px';
            tempDiv.style.top = '0';
            document.body.appendChild(tempDiv);

            const range = document.createRange();
            range.selectNodeContents(tempDiv);
            const selection = window.getSelection();

            if (selection) {
                selection.removeAllRanges();
                selection.addRange(range);

                const success = document.execCommand('copy');

                selection.removeAllRanges();
                document.body.removeChild(tempDiv);

                return success;
            }
            return false;
        } catch (fallbackError) {
            console.error('Copy fallback failed:', fallbackError);
            return false;
        }
    }
}

/**
 * Types de clients email supportés
 */
export type EmailClient = 'gmail' | 'outlook' | 'apple' | 'thunderbird' | 'yahoo' | 'other';

/**
 * Informations sur les clients email
 */
export const emailClients: Record<EmailClient, {
    name: string;
    icon: string;
    format: 'html' | 'text';
    method: 'copy' | 'download';
    instructions: string[];
}> = {
    gmail: {
        name: 'Gmail',
        icon: '📧',
        format: 'html',
        method: 'copy',
        instructions: [
            'Cliquez sur "Copier la signature"',
            'Ouvrez Gmail > Paramètres > Tous les paramètres',
            'Descendez jusqu\'à "Signature"',
            'Collez (Ctrl+V) dans l\'éditeur de signature',
            'Cliquez sur "Enregistrer les modifications"'
        ]
    },
    outlook: {
        name: 'Outlook',
        icon: '📨',
        format: 'html',
        method: 'copy',
        instructions: [
            'Cliquez sur "Copier la signature"',
            'Ouvrez Outlook > Fichier > Options > Courrier',
            'Cliquez sur "Signatures..."',
            'Créez une nouvelle signature',
            'Collez (Ctrl+V) dans l\'éditeur',
            'Cliquez sur "OK"'
        ]
    },
    apple: {
        name: 'Apple Mail',
        icon: '✉️',
        format: 'html',
        method: 'copy',
        instructions: [
            'Cliquez sur "Copier la signature"',
            'Ouvrez Mail > Préférences > Signatures',
            'Créez une nouvelle signature',
            'Collez (Cmd+V) dans l\'éditeur',
            'Fermez la fenêtre pour enregistrer'
        ]
    },
    thunderbird: {
        name: 'Thunderbird',
        icon: '🦅',
        format: 'html',
        method: 'download',
        instructions: [
            'Téléchargez le fichier HTML',
            'Ouvrez Thunderbird > Paramètres du compte',
            'Sélectionnez votre compte',
            'Cochez "Joindre la signature d\'un fichier"',
            'Sélectionnez le fichier téléchargé',
            'Cliquez sur "OK"'
        ]
    },
    yahoo: {
        name: 'Yahoo Mail',
        icon: '💌',
        format: 'html',
        method: 'copy',
        instructions: [
            'Cliquez sur "Copier la signature"',
            'Ouvrez Yahoo Mail > Paramètres',
            'Cliquez sur "Rédaction d\'e-mails"',
            'Descendez jusqu\'à "Signature"',
            'Collez (Ctrl+V) dans l\'éditeur',
            'Cliquez sur "Enregistrer"'
        ]
    },
    other: {
        name: 'Autre',
        icon: '📬',
        format: 'text',
        method: 'copy',
        instructions: [
            'Cliquez sur "Copier la signature"',
            'Ouvrez les paramètres de votre client email',
            'Recherchez la section "Signature"',
            'Collez (Ctrl+V) la signature',
            'Enregistrez vos modifications'
        ]
    }
};
