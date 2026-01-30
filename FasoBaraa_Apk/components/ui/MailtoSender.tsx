// components/SendOptions.tsx
interface props { destEmail?:string, subject?:string, message?:string, pdfUrls?:string[] }

export default function Mailto_Compo({ destEmail="alfrkiemde2@gmail.com", subject="Candidature", message='Test du mail feature', pdfUrls }:props) {
//   const pdfLinks = pdfUrls.map(url => `📎 ${url}`).join("%0A");
  const pdfLinks = "url"
  const mailto = `mailto:${destEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${pdfLinks}`)}`;
 return (
      <a href={mailto}>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 w-full">
          ✉️ Envoyer depuis mon propre email
        </button>
      </a>

  );
}
