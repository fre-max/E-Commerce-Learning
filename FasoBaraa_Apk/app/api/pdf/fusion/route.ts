import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    // On récupère les fichiers PDF envoyés en multipart/form-data
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (files.length < 2) {
      return NextResponse.json({ error: "Ajoutez au moins 2 fichiers PDF." }, { status: 400 });
    }

    // Nouveau document qui contiendra la fusion
    const mergedPdf = await PDFDocument.create();

    // Boucle sur chaque fichier PDF
    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    // On génère le PDF fusionné
    const mergedPdfBytes = await mergedPdf.save();

    // On le renvoie en réponse
    // if(mergedPdfBytes)
    return new NextResponse( mergedPdfBytes as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=merged.pdf",
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erreur lors de la fusion" }, { status: 500 });
  }
}
