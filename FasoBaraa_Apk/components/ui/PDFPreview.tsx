"use client";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
// import "react-pdf/dist/esm/Page/AnnotationLayer.css";
// import "react-pdf/dist/esm/Page/TextLayer.css";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFPreviewProps {
    isOpen: boolean;
    onClose: () => void;
    documentName: string;
    documentUrl: string;
}

export default function PDFPreview({
    isOpen,
    onClose,
    documentName,
    documentUrl,
}: PDFPreviewProps) {
    const [numPages, setNumPages] = useState<number>(0);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [scale, setScale] = useState<number>(1.0);

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages);
        setPageNumber(1);
    }

    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = documentUrl;
        link.download = documentName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent side="right" className="w-full sm:max-w-4xl p-0 flex flex-col">
                <SheetHeader className="px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <SheetTitle className="text-xl">{documentName}</SheetTitle>
                            <SheetDescription className="mt-1">
                                Page {pageNumber} sur {numPages}
                            </SheetDescription>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={handleDownload}
                                title="Télécharger"
                            >
                                <Download className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={onClose}
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </SheetHeader>

                {/* Zoom Controls */}
                <div className="px-6 py-3 border-b border-slate-200 flex items-center gap-2 bg-slate-50">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setScale((s) => Math.max(0.5, s - 0.2))}
                        disabled={scale <= 0.5}
                    >
                        <ZoomOut className="w-4 h-4 mr-1" />
                        Zoom -
                    </Button>
                    <span className="text-sm text-slate-600 px-3">
                        {Math.round(scale * 100)}%
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setScale((s) => Math.min(2.0, s + 0.2))}
                        disabled={scale >= 2.0}
                    >
                        <ZoomIn className="w-4 h-4 mr-1" />
                        Zoom +
                    </Button>

                    {/* Page Navigation */}
                    <div className="ml-auto flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                            disabled={pageNumber <= 1}
                        >
                            Précédent
                        </Button>
                        <span className="text-sm text-slate-600 px-2">
                            {pageNumber} / {numPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                            disabled={pageNumber >= numPages}
                        >
                            Suivant
                        </Button>
                    </div>
                </div>

                {/* PDF Viewer */}
                <div className="flex-1 overflow-auto bg-slate-100 p-6">
                    <div className="flex justify-center">
                        <Document
                            file={documentUrl}
                            onLoadSuccess={onDocumentLoadSuccess}
                            loading={
                                <div className="flex items-center justify-center p-12">
                                    <div className="text-center">
                                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                                        <p className="text-slate-600">Chargement du PDF...</p>
                                    </div>
                                </div>
                            }
                            error={
                                <div className="flex items-center justify-center p-12">
                                    <div className="text-center">
                                        <p className="text-red-600 font-semibold">
                                            Erreur lors du chargement du PDF
                                        </p>
                                        <p className="text-slate-600 mt-2">
                                            Le fichier est peut-être corrompu ou inaccessible
                                        </p>
                                    </div>
                                </div>
                            }
                        >
                            <Page
                                pageNumber={pageNumber}
                                scale={scale}
                                className="shadow-lg"
                                loading={
                                    <div className="flex items-center justify-center p-8">
                                        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                                    </div>
                                }
                            />
                        </Document>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
