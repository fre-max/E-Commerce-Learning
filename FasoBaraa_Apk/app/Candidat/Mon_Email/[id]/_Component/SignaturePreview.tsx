"use client";
import { EmailSender } from "@/lib/zustand/Email/EmailStore";
import { useEffect, useRef } from "react";

interface SignaturePreviewProps {
    sender: EmailSender;
    htmlSignature: string;
}

export default function SignaturePreview({ sender, htmlSignature }: SignaturePreviewProps) {
    const iframeRef = useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        if (iframeRef.current && htmlSignature) {
            const iframe = iframeRef.current;
            const doc = iframe.contentDocument || iframe.contentWindow?.document;

            if (doc) {
                doc.open();
                doc.write(htmlSignature);
                doc.close();
            }
        }
    }, [htmlSignature]);

    const initials = `${sender?.prenom?.[0] || ''}${sender?.nom?.[0] || ''}`.toUpperCase();

    return (
        <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <span>👁️</span>
                Prévisualisation de la signature
            </h3>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                {/* Affichage de la signature via iframe pour préserver les styles */}
                <iframe
                    ref={iframeRef}
                    title="Signature Preview"
                    className="w-full border-0"
                    style={{ minHeight: '300px', maxHeight: '400px' }}
                    sandbox="allow-same-origin"
                />
            </div>

            {/* Info */}
            <p className="text-xs text-gray-500 mt-3 text-center">
                Cette signature sera ajoutée automatiquement à vos emails
            </p>
        </div>
    );
}
