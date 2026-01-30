"use client";
import { Email_Templates } from "@/Template Store/Templete_Import";
import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { FileText, Mail, User } from "lucide-react";
import React, { useEffect, useState } from "react";

export function EmailPreview({ id }: { id: string }) {
  const { sender, recipient, content } = useEmailStore();
  const [TemplateComponent, setTemplateComponent] = useState<any>(null);

  useEffect(() => {
    const loadTemplate = async () => {
      const templateConfig = Email_Templates.find((t) => t.nom === id);
      if (templateConfig) {
        const mod = await templateConfig.adress();
        setTemplateComponent(() => mod.default);
      } else {
        // Fallback
        const mod = await import("@/Template Store/Email_Templates/Mail_1");
        setTemplateComponent(() => mod.default);
      }
    };
    loadTemplate();
  }, [id]);

  if (!TemplateComponent) {
    return <div>Chargement du modèle...</div>;
  }

  return (
    <div className="w-full h-full bg-white">
      <TemplateComponent
        sender={sender}
        recipient={recipient}
        content={content}
      />
    </div>
  );
}

export function EmailDecorative({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
          <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Mail className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">Nouveau message</h1>
                <p className="text-blue-100 text-xs">Email de candidature professionnel</p>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200">
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">De :</label>
                <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                  <User size={16} className="text-blue-600" />
                  <span className="text-sm text-gray-800">Candidat</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">À :</label>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="recruteur@entreprise.com"
                    className="w-full bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none"
                    readOnly
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">Objet :</label>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Candidature..."
                    className="w-full bg-blue-50 rounded-lg px-3 py-2 text-sm text-gray-800 font-medium focus:outline-none"
                    readOnly
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-gray-600 w-20">Pièces :</label>
                <div className="flex-1 flex gap-2">
                  <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2 flex items-center gap-2">
                    <FileText size={16} className="text-green-600" />
                    <span className="text-xs font-medium text-green-700">CV.pdf</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-linear-to-b from-white to-gray-50">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
