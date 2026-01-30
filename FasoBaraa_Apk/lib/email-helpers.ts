export const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const base64 = reader.result as string;
            // Remove data:mime/type;base64, prefix
            resolve(base64.split(',')[1]);
        };
        reader.onerror = reject;
    });
};

export const convertBlobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onload = () => {
            const base64 = reader.result as string;
            // Remove data:mime/type;base64, prefix
            resolve(base64.split(',')[1]);
        };
        reader.onerror = reject;
    });
};

export interface EmailAttachment {
    filename: string;
    mimeType: string;
    data: string; // Base64 string
}

export const prepareEmailAttachments = async (
    cv: File | null,
    coverLetter: File | null,
    additionalDocs: Record<string, File>
): Promise<EmailAttachment[]> => {
    const attachments: EmailAttachment[] = [];

    if (cv) {
        const base64 = await convertFileToBase64(cv);
        attachments.push({
            filename: cv.name,
            mimeType: cv.type,
            data: base64,
        });
    }

    if (coverLetter) {
        const base64 = await convertFileToBase64(coverLetter);
        attachments.push({
            filename: coverLetter.name,
            mimeType: coverLetter.type,
            data: base64,
        });
    }

    for (const file of Object.values(additionalDocs)) {
        const base64 = await convertFileToBase64(file);
        attachments.push({
            filename: file.name,
            mimeType: file.type,
            data: base64,
        });
    }

    return attachments;
};

/**
 * Prépare les pièces jointes email depuis ApplicationDocumentStore
 * Récupère les fichiers depuis IndexedDB ou URL
 */
export const prepareEmailAttachmentsFromStore = async (
    documents: Array<{ fileName: string; file?: Blob; url?: string }>,
    db: any // IndexedDB instance
): Promise<EmailAttachment[]> => {
    const attachments: EmailAttachment[] = [];

    console.log("📎 [EMAIL] Préparation de", documents.length, "pièces jointes");

    for (const doc of documents) {
        console.log(`📄 [EMAIL] Traitement: ${doc.fileName}`);

        let blob: Blob | null = null;

        // Try to get from provided file first
        if (doc.file) {
            blob = doc.file;
            console.log("  ✅ Depuis store direct");
        }
        // Otherwise try IndexedDB or URL
        else {
            // Try IndexedDB
            try {
                const record = await db.applicationDocuments.get(doc.fileName);
                if (record && record.file) {
                    blob = record.file;
                    console.log("  ✅ Depuis IndexedDB");
                }
            } catch (err) {
                console.warn("  ⚠️ Pas dans IndexedDB");
            }

            // Try URL if still no file
            if (!blob && doc.url) {
                try {
                    console.log("  🌐 Tentative URL...");
                    const response = await fetch(doc.url);
                    if (response.ok) {
                        blob = await response.blob();
                        console.log("  ✅ Depuis URL");
                    }
                } catch (err) {
                    console.error("  ❌ Échec URL:", err);
                }
            }
        }

        if (blob) {
            const base64 = await convertBlobToBase64(blob);
            attachments.push({
                filename: doc.fileName,
                mimeType: blob.type || 'application/pdf',
                data: base64,
            });
            console.log(`  ✅ Ajouté: ${doc.fileName}`);
        } else {
            console.error(`  ❌ Impossible de récupérer: ${doc.fileName}`);
        }
    }

    console.log("✅ [EMAIL]", attachments.length, "pièces jointes préparées");
    return attachments;
};
