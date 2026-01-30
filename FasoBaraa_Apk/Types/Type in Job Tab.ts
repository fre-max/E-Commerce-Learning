
export type JobTab_Types = 
  {
    idOffre: string, // Identifiant unique de l'offre
    titrePoste: string, // Intitulé du poste
    nombrePostes: number, // Nombre de postes à pourvoir
    lieuAffectation: string, // Ville, pays ou région où le poste est basé
    structureRecruteur: string, // Nom de l'entreprise ou organisation qui recrute
    structureBeneficiaire: string, // Nom de l'entité bénéficiaire si différente du recruteur
    secteurActivite: string, // Secteur(s) d'activité, ex: "ONG, Coopération internationale"
    specialiteConcernee: string, // Spécialité(s) plus précise(s), ex: "Sciences de l'éducation, Monitoring"
    niveauDiplomeRequis: string, // Niveau de diplôme minimum requis, ex: "Licence", "BEPC", "BAC+5"
    optionDiplomeRequis: string, // Option ou spécialité du diplôme, ex: "Comptabilité", "Sécurité des Systèmes d’Information"
    experienceRequise: string, // Années d'expérience requises, ex: "2 ans", "10 ans minimum"
    descriptionPoste: string, // Description générale du poste (peut être longue)
    missionsPrincipales: string, // Résumé des missions principales (peut être une liste séparée par des virgules)
    profilRechercheID: string, // ID liant à l'objet détaillé dans `search_Profil`
    conditionsCandidatureGenerales: string, // Conditions légales ou administratives (moralité, droits civiques, etc.)
    documentsAFournirID: string, // ID liant à l'objet détaillé dans `documentAfournirTab`
    salaireRemuneration:string, // Information sur le salaire, ex: "50000 F", "À discuter", "Fixe + variable attractif"
    typeContrat: string, // Type de contrat, ex: "CDD", "CDI", "Stage", "Permanent"
    dureeContrat: string, // Durée spécifique du contrat si applicable, ex: "1 an", "9 mois renouvelable"
    dateLimiteDepot: string, // Date limite de dépôt des candidatures, format "YYYY-MM-DD" ou "JJ/MM/AAAA"
    moyenCandidature: string, // Comment postuler, ex: "Email", "WhatsApp", "Lien en ligne", "Dépôt physique"
    contactEmail: string, // Adresse e-mail de contact ou de dépôt
    contactTelephone: string, // Numéro de téléphone de contact (souvent WhatsApp)
    lienCandidature: string, // URL directe pour postuler en ligne
    lieuDepotPhysique: string, // Adresse pour le dépôt de dossiers physiques
    procedureRecrutement: string, // Étapes du processus de recrutement (présélection, tests, entretiens)
    autresAvantages: string, // Avantages supplémentaires (logement, transport, primes)
    datePublication: string, // Date de publication de l'offre
    lienSource: string // Référence aux sources utilisées pour cette offre
  }
;
export type search_Profil_type = 
  {
    profilRechercheID: "string", // Identifiant unique pour le profil de recherche
    profilRecherche: {
      competencesTechniques: "string", // Compétences techniques spécifiques, ex: "Sage Compta, Autocad"
      competencesBureautiques: "string", // Maîtrise des outils bureautiques, ex: "Word, Excel, PowerPoint, Outlook"
      langues: "string", // Langues requises ou souhaitées, ex: "Français (très bon), Anglais (bon), Mooré (un atout)"
      qualitesPersonnelles: "string", // Qualités comportementales, ex: "Rigueur, Esprit d’équipe, Autonomie"
      age: "string", // Critère d'âge, ex: "18-40 ans", "25-30 ans"
      nationalite: "string", // Nationalité requise, ex: "Burkinabè", "Canadien et résident"
      permisConduire: "string", // Type de permis de conduire, ex: "Oui (catégorie C)", "Valide (un atout)"
      autresCriteres: "string" // Tout autre critère spécifique, ex: "Logeant la zone de Pissy", "Immédiatement disponible"
    }
  }
  // ... autres profils
;

export type documentAfournirTab_type = [
  {
    documentsAFournirID: "string", // Identifiant unique pour les documents à fournir
    documentsAFournir: {
      curriculumVitae: {
        estRequis: "boolean",
        details: "string", // Ex: "Détaillé et signé", "avec 3 références professionnelles"
      },
      lettreDeMotivation: {
        estRequis: "boolean",
        details: "string", // Ex: "adressée à Monsieur le Directeur Général", "précisant le salaire minimum"
      },
      diplomesEtAttestations: {
        copiesLegaliseesDiplomes: "boolean",
        copiesSimplesDiplomes: "boolean",
        attestationsDeFormation: "boolean",
        details: "string", // Ex: "Copies des diplômes et attestations/certificats de travail (en un seul document)"
      },
      piecesIdentite: {
        cnibLegalisee: "boolean",
        passeportLegalise: "boolean",
        cnibSimple: "boolean",
        extraitActeNaissance: "boolean",
        certificatNationalite: "boolean", // Souvent après présélection
        certificatResidence: "boolean" // Souvent après présélection
      },
      attestationsTravail: {
        copiesLegalisees: "boolean",
        copiesSimples: "boolean",
      },
      documentsSpecifiques: {
        demandeManuscrite: {
          estRequis: "boolean",
          details: "string" // Ex: "timbrée à 200F CFA", "adressée à Monsieur le Directeur Général du CHR"
        },
        carteDemandeurEmploi: "boolean",
        casierJudiciaire: "boolean",     // Souvent après présélection
        certificatMedical: "boolean",    // Souvent après présélection
        engagementDeService: "boolean",
        documentJustifiantPositionActuelle: "boolean", // Pour les agents de l'État
        portfolioProjets: "boolean"
      },
      autresDocuments: {
        lettreDePresentation: "boolean",
        reponseQuestionsPreselection: "boolean",
        photoIdentite: "boolean",
        recueDepotDossier: "boolean" // Récépissé pour accès aux tests
      }
    }
  }
  // ... autres documents
];
