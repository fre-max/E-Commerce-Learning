"use client"
import { clsx, type ClassValue } from "clsx";
import ReactDOMServer from "react-dom/server";
import { twMerge } from "tailwind-merge";


//pour créé des class avec des variable
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export async function ComponentToHtml({ CV_Name, Composant }: { CV_Name: string, Composant: React.ReactNode | HTMLElement }) {
  // 🧩 1️⃣ Rendre ton composant React en HTML statique
  let html: string;

  if (Composant instanceof HTMLElement) {
    // If it's a DOM element, get its HTML directly
    html = Composant.innerHTML;
  } else {
    // If it's a React component, render it to string
    const result = (Composant)
    html = ReactDOMServer.renderToString(result);
  }

  // 🧠 2️⃣ Créer une page HTML complète à partir du rendu
  return (`
    <!DOCTYPE html>
    <html lang="fr">
      <head>
        <meta charset="UTF-8" />
         <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
        <title>${CV_Name}</title>
      </head>
      <body>${html}</body>
    </html>
  `)
};
