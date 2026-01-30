import { PDFDocument } from 'pdf-lib';

/**
 * Fusionne plusieurs fichiers PDF en un seul
 * @param files - Tableau de fichiers PDF à fusionner
 * @param customOrder - Ordre personnalisé des fichiers (indices)
 * @returns Blob du PDF fusionné
 */
export async function mergePDFs(
    files: File[],
    customOrder?: number[]
): Promise<Blob> {
    console.log("📦 [MERGE] Début de la fusion de", files.length, "documents");

    if (!files || files.length === 0) {
        throw new Error("Aucun fichier à fusionner");
    }

    try {
        // Créer un nouveau document PDF
        const mergedPdf = await PDFDocument.create();
        console.log("✅ [MERGE] Document PDF créé");

        // Déterminer l'ordre de fusion
        const order = customOrder || files.map((_, index) => index);
        console.log("📋 [MERGE] Ordre de fusion:", order);

        // Fusionner chaque fichier dans l'ordre spécifié
        for (let i = 0; i < order.length; i++) {
            const fileIndex = order[i];
            const file = files[fileIndex];

            console.log(`📄 [MERGE] Traitement du fichier ${i + 1}/${order.length}: ${file.name}`);

            try {
                // Lire le fichier comme ArrayBuffer
                const arrayBuffer = await file.arrayBuffer();

                // Charger le PDF
                const pdf = await PDFDocument.load(arrayBuffer);
                const pageCount = pdf.getPageCount();
                console.log(`  ✅ ${pageCount} page(s) chargée(s)`);

                // Copier toutes les pages du PDF dans le document fusionné
                const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

                copiedPages.forEach((page) => {
                    mergedPdf.addPage(page);
                });

                console.log(`  ✅ Pages ajoutées au document fusionné`);
            } catch (fileError) {
                console.error(`❌ [MERGE] Erreur avec le fichier "${file.name}":`, fileError);
                throw new Error(`Impossible de traiter le fichier "${file.name}". Assurez-vous qu'il s'agit d'un PDF valide.`);
            }
        }

        // Sauvegarder le PDF fusionné
        console.log("💾 [MERGE] Sauvegarde du PDF fusionné...");
        const mergedPdfBytes = await mergedPdf.save();

        // Créer un Blob
        const blob = new Blob([mergedPdfBytes as any], { type: 'application/pdf' });
        console.log("✅ [MERGE] Fusion terminée avec succès!");
        console.log(`📊 [MERGE] Taille finale: ${(blob.size / (1024 * 1024)).toFixed(2)} MB`);

        return blob;
    } catch (error) {
        console.error("❌ [MERGE] Erreur globale:", error);
        throw error;
    }
}

/**
 * Télécharge un Blob comme fichier
 * @param blob - Le Blob à télécharger
 * @param filename - Nom du fichier
 */
export function downloadBlob(blob: Blob, filename: string): void {
    console.log("⬇️ [DOWNLOAD] Téléchargement de:", filename);

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Libérer l'URL
    URL.revokeObjectURL(url);

    console.log("✅ [DOWNLOAD] Téléchargement lancé");
}
