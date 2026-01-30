// components/SendOptions.tsx
interface props { destEmail?:string, subject? :string, message?:string, pdfUrls?:string[] }

export default function Local_Send_Compo({ destEmail="alfrkiemde2@gmail.com", subject="Candidature", message='Test du mail feature', pdfUrls }:props) {
//   const pdfLinks = pdfUrls.map(url => `📎 ${url}`).join("%0A");

  const sendViaPlatform = async () => {
    const res = await fetch("/api/Email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destEmail, subject, message, pdfUrls }),
    });
    if (res.ok) alert("📨 Dossier envoyé depuis votre plateforme !");
    else alert("Erreur lors de l’envoi du dossier.");
  };

  return (

      <button
        onClick={sendViaPlatform}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 w-full"
      >
        🚀 Envoyer via FasoBaraa
      </button>
  );
}
