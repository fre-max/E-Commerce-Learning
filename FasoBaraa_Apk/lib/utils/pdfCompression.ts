import { PDFDocument } from 'pdf-lib';

/**
 * Compresse un fichier PDF en utilisant pdf-lib
 * @param file - Le fichier PDF à compresser
 * @returns Le fichier compressé ou le fichier original si la compression n'a pas réduit la taille
 */
export async function compressPDF(file: File): Promise<{
    file: File;
    compressed: boolean;
    originalSize: number;
    newSize: number
}> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);

        // Sauvegarder le PDF avec des options de compression
        const compressedBytes = await pdfDoc.save({
            useObjectStreams: true, // Compression des objets
        });

        const originalSize = file.size;
        const newSize = compressedBytes.byteLength;

        // Si la compression a réduit la taille d'au moins 5%, utiliser le fichier compressé
        if (newSize < originalSize * 0.95) {
            const compressedFile = new File([compressedBytes as any], file.name, {
                type: 'application/pdf',
            });

            return {
                file: compressedFile,
                compressed: true,
                originalSize,
                newSize
            };
        } else {
            // La compression n'a pas significativement réduit la taille, garder l'original
            return {
                file,
                compressed: false,
                originalSize,
                newSize: originalSize
            };
        }
    } catch (error) {
        console.error('Erreur lors de la compression du PDF:', error);
        // En cas d'erreur, retourner le fichier original
        return {
            file,
            compressed: false,
            originalSize: file.size,
            newSize: file.size
        };
    }
}
