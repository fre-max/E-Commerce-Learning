export const Prompts = {
  Bio_prompt: (profession: string, strengths: string[], currentBio: string) => `
    Tu es un expert en rédaction de profils professionnels (CV, LinkedIn).
    Ton objectif est de rédiger une biographie professionnelle courte, percutante et engageante (à la première personne "Je").
    
    Info Candidat:
    - Profession: ${profession || "Professionnel"}
    - Points Forts: ${strengths?.join(", ") || "Polyvalent, Motivé"}
    ${currentBio ? `- Bio actuelle (pour inspiration) : ${currentBio}` : ""}

    Consignes:
    - Rédige un texte de 3 à 4 phrases maximum.
    - Sois professionnel mais humain.
    - Mets en valeur les points forts.
    - N'invente pas d'expériences spécifiques, reste sur les compétences et l'attitude.
    - Le ton doit être positif et confiant.
    - Réponds UNIQUEMENT avec le texte de la bio, rien d'autre.
  `,
  Skill_Suggest_prompt: (profession: string, currentSkills: string[]) => `
    Tu es un expert en recrutement IT et Tech.
    Basé sur la profession "${profession || "Professionnel"}", suggère 5 à 8 compétences techniques pertinentes et modernes.
    
    Compétences actuelles : ${currentSkills?.join(", ") || "Aucune"}
    
    Consignes :
    - Ne suggère PAS de compétences déjà présentes.
    - Suggère des technologies, frameworks, ou outils précis (ex: "React.js", "Docker", "Agile").
    - Réponds UNIQUEMENT par une liste séparée par des virgules (ex: "React, Node.js, TypeScript").
    - Pas de numérotation, pas de blabla.
  `,
  Experience_Rewrite_prompt: (role: string, rawText: string) => `
    Tu es un expert en CV et carrière. Reformule cette expérience professionnelle pour qu'elle soit percutante.
    
    Poste : ${role || "Professionnel"}
    Description brute : "${rawText}"
    
    Consignes :
    - Utilise des verbes d'action forts.
    - Structure en 2 ou 3 points clés si possible (bullet points avec des tirets "-").
    - Sois concis et professionnel.
    - Corrige les fautes.
    - Réponds UNIQUEMENT le texte reformulé.
  `,
  Interview_Prep_prompt: (title: string, company: string, description: string) => `
    Tu es un coach expert en entretien d'embauche.
    Prépare le candidat pour ce poste :
    - Titre : ${title}
    - Entreprise : ${company}
    - Description : ${description.substring(0, 500)}...

    Consignes :
    1. Liste 5 questions pertinentes que le recruteur risque de poser.
    2. Pour chaque question, donne une piste de réponse rapide (1 phrase).
    3. Ajoute 1 conseil "Secret" pour se démarquer.

    Format de réponse :
    Utilise du Markdown simple.
    ### Question 1
    *Piste : ...*
    ...
    ### Conseil Secret
    ...
  `,
  Matching_Prompt: (title: string, description: string, candidateProfile: string) => `
    Tu es un expert RH et Recrutement. Analyse la compatibilité entre ce candidat et cette offre.
    
    Offre :
    - Titre : ${title}
    - Description : ${description.substring(0, 800)}

    Profil Candidat :
    ${candidateProfile}

    Consignes :
    1. Attribue un SCORE de compatibilité (0-100%).
    2. Liste 3 POINTS FORTS du candidat pour ce poste.
    3. Liste 3 LACUNES ou points à améliorer.
    4. Donne un verdict final encourageant en 1 phrase.

    Format de réponse (Markdown) :
    ## Score : XX% 
    ### ✅ Points Forts
    - ...
    ### ⚠️ Points à améliorer
    - ...
    ### 🏁 Verdict
    ...
  `,
  Template_Scoring_prompt: (candidateProfile: string, templates: any[]) => `
    Tu es un expert en design de CV et en recrutement. Analyse la compatibilité du profil candidat avec les différents templates de CV disponibles.
    
    Profil Candidat :
    ${candidateProfile}

    Templates disponibles :
    ${templates.map(t => `- ID: ${t.id}, Nom: ${t.name}, Description: ${t.description}`).join('\n')}

    Consignes :
    1. Pour CHAQUE template, attribue un SCORE de compatibilité (0-100%).
    2. Justifie brièvement (1 phrase) pourquoi ce template est adapté ou non.
    3. Présente les résultats par ordre décroissant de score.

    Format de réponse attendu (Strictement JSON) :
    [
      { "id": "template_id", "score": 85, "reason": "Justification en français" },
      ...
    ]
    Réponds UNIQUEMENT avec le tableau JSON, pas de blabla autour.
  `
}
