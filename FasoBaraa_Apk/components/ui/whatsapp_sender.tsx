interface props { destEmail?:string, subject?:string, message?:string, pdfUrls?:string[] }

export default function whatsapp_Compo({ destEmail="alfrkiemde2@gmail.com", subject="Candidature", message='Test du mail feature', pdfUrls }:props) {
//   const pdfLinks = pdfUrls.map(url => `📎 ${url}`).join("%0A");
  const pdfLinks = "url"
 
  const phone = "22661010282"; // Numéro WhatsApp du destinataire
const nom = "Alfred";
const dossierUrl = "https://f005.backblazeb2.com/file/fasobaraa/docs/cv.pdf";

const message_w = `Bonjour ${nom}, voici mon dossier : ${dossierUrl}`;
const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(message_w)}`;

//console.log(whatsappLink);
// 👉 Ouvre : https://wa.me/22670112233?text=Bonjour%20Alfred%2C%20voici%20mon%20dossier%20%3A%20https%3A%2F%2Ff005.backblazeb2.com%2Ffile%2Ffasobaraa%2Fdocs%2Fcv.pdf

  return (
      <a href={whatsappLink}>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 w-full">
          ✉️ Envoyer depuis whatsapp
        </button>
      </a>

  );
}
