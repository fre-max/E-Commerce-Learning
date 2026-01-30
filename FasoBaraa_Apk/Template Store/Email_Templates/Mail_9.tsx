// Finance
// <!DOCTYPE html>
// <html lang="fr">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Email de Candidature</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }

//         body {
//             font-family: 'Arial', 'Helvetica', sans-serif;
//             background: #f5f7fa;
//             padding: 40px 20px;
//             min-height: 100vh;
//         }

//         .document-container {
//             max-width: 800px;
//             margin: 0 auto;
//             background: white;
//             box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
//         }

//         .letterhead {
//             background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
//             padding: 40px 50px;
//             color: white;
//             position: relative;
//         }

//         .letterhead::after {
//             content: '';
//             position: absolute;
//             bottom: 0;
//             left: 0;
//             right: 0;
//             height: 4px;
//             background: linear-gradient(90deg, #d4af37 0%, #f4d03f 50%, #d4af37 100%);
//         }

//         .header-top {
//             display: flex;
//             justify-content: space-between;
//             align-items: flex-start;
//             margin-bottom: 25px;
//         }

//         .candidate-info h1 {
//             font-size: 32px;
//             font-weight: 600;
//             margin-bottom: 5px;
//             letter-spacing: 0.5px;
//         }

//         .candidate-title {
//             font-size: 16px;
//             opacity: 0.95;
//             font-weight: 300;
//         }

//         .date-ref {
//             text-align: right;
//             font-size: 13px;
//             opacity: 0.9;
//         }

//         .date-ref div {
//             margin-bottom: 5px;
//         }

//         .position-applying {
//             background: rgba(255, 255, 255, 0.15);
//             padding: 15px 20px;
//             border-left: 4px solid #d4af37;
//             margin-top: 20px;
//         }

//         .position-applying .label {
//             font-size: 11px;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//             opacity: 0.8;
//             margin-bottom: 5px;
//         }

//         .position-applying .value {
//             font-size: 18px;
//             font-weight: 500;
//         }

//         .document-body {
//             padding: 50px;
//         }

//         .recipient-block {
//             margin-bottom: 35px;
//             color: #333;
//         }

//         .recipient-label {
//             font-size: 12px;
//             text-transform: uppercase;
//             color: #1e3c72;
//             font-weight: 600;
//             letter-spacing: 1px;
//             margin-bottom: 10px;
//         }

//         .recipient-info {
//             font-size: 15px;
//             line-height: 1.6;
//             color: #555;
//         }

//         .editable-field {
//             background: transparent;
//             border: none;
//             font-family: inherit;
//             font-size: inherit;
//             color: inherit;
//             width: 100%;
//             padding: 5px;
//             outline: none;
//             transition: background 0.2s;
//         }

//         .editable-field:focus {
//             background: #f0f4f8;
//         }

//         textarea.editable-field {
//             resize: vertical;
//             line-height: 1.8;
//         }

//         .salutation {
//             font-size: 16px;
//             color: #333;
//             margin-bottom: 25px;
//             font-weight: 500;
//         }

//         .paragraph {
//             font-size: 15px;
//             line-height: 1.8;
//             color: #444;
//             margin-bottom: 20px;
//             text-align: justify;
//         }

//         .key-points {
//             background: #f8f9fb;
//             border: 1px solid #e1e8ed;
//             padding: 30px;
//             margin: 35px 0;
//         }

//         .key-points-title {
//             font-size: 16px;
//             color: #1e3c72;
//             font-weight: 600;
//             margin-bottom: 20px;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             border-bottom: 2px solid #d4af37;
//             padding-bottom: 10px;
//         }

//         .points-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//             gap: 20px;
//         }

//         .point-item {
//             display: flex;
//             align-items: flex-start;
//             gap: 12px;
//         }

//         .point-icon {
//             width: 24px;
//             height: 24px;
//             background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: white;
//             font-size: 12px;
//             font-weight: bold;
//             flex-shrink: 0;
//             margin-top: 2px;
//         }

//         .point-text {
//             font-size: 14px;
//             color: #555;
//             line-height: 1.6;
//         }

//         .metrics-section {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin: 35px 0;
//         }

//         .metric-card {
//             background: white;
//             border: 2px solid #e1e8ed;
//             padding: 25px;
//             text-align: center;
//             transition: all 0.3s;
//         }

//         .metric-card:hover {
//             border-color: #1e3c72;
//             box-shadow: 0 5px 15px rgba(30, 60, 114, 0.1);
//         }

//         .metric-value {
//             font-size: 36px;
//             color: #1e3c72;
//             font-weight: 700;
//             margin-bottom: 8px;
//         }

//         .metric-label {
//             font-size: 13px;
//             color: #666;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             font-weight: 500;
//         }

//         .competencies {
//             margin: 35px 0;
//         }

//         .competencies-title {
//             font-size: 16px;
//             color: #1e3c72;
//             font-weight: 600;
//             margin-bottom: 20px;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//         }

//         .competencies-list {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 12px;
//         }

//         .competency-tag {
//             padding: 10px 20px;
//             background: white;
//             border: 2px solid #1e3c72;
//             color: #1e3c72;
//             font-size: 13px;
//             font-weight: 600;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             transition: all 0.3s;
//         }

//         .competency-tag:hover {
//             background: #1e3c72;
//             color: white;
//         }

//         .closing {
//             margin-top: 35px;
//         }

//         .closing-text {
//             font-size: 15px;
//             line-height: 1.8;
//             color: #444;
//             margin-bottom: 35px;
//         }

//         .signature-block {
//             margin-top: 40px;
//         }

//         .signature-line {
//             font-size: 15px;
//             color: #333;
//             margin-bottom: 8px;
//         }

//         .signature-name {
//             font-size: 18px;
//             font-weight: 600;
//             color: #1e3c72;
//             margin-top: 30px;
//         }

//         .attachments {
//             background: #f8f9fb;
//             padding: 20px 30px;
//             margin-top: 40px;
//             border-left: 4px solid #d4af37;
//         }

//         .attachments-title {
//             font-size: 12px;
//             text-transform: uppercase;
//             color: #1e3c72;
//             font-weight: 600;
//             letter-spacing: 1px;
//             margin-bottom: 10px;
//         }

//         .attachment-item {
//             font-size: 14px;
//             color: #555;
//             margin: 5px 0;
//             display: flex;
//             align-items: center;
//             gap: 8px;
//         }

//         .attachment-item::before {
//             content: '📎';
//             font-size: 14px;
//         }

//         .footer {
//             background: #1e3c72;
//             padding: 30px 50px;
//             color: white;
//         }

//         .footer-content {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             flex-wrap: wrap;
//             gap: 20px;
//         }

//         .contact-list {
//             display: flex;
//             gap: 30px;
//             flex-wrap: wrap;
//         }

//         .contact-detail {
//             font-size: 13px;
//             display: flex;
//             align-items: center;
//             gap: 8px;
//         }

//         .contact-detail::before {
//             content: '●';
//             color: #d4af37;
//         }

//         .cta-button {
//             padding: 12px 30px;
//             background: #d4af37;
//             color: #1e3c72;
//             border: none;
//             font-weight: 600;
//             font-size: 14px;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//             cursor: pointer;
//             transition: all 0.3s;
//         }

//         .cta-button:hover {
//             background: #f4d03f;
//             box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
//         }

//         @media (max-width: 768px) {
//             .document-body {
//                 padding: 30px 25px;
//             }

//             .letterhead {
//                 padding: 30px 25px;
//             }

//             .header-top {
//                 flex-direction: column;
//                 gap: 20px;
//             }

//             .date-ref {
//                 text-align: left;
//             }

//             .metrics-section {
//                 grid-template-columns: 1fr;
//             }

//             .footer-content {
//                 flex-direction: column;
//                 text-align: center;
//             }

//             .contact-list {
//                 flex-direction: column;
//                 gap: 10px;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="document-container">
//         <div class="letterhead">
//             <div class="header-top">
//                 <div class="candidate-info">
//                     <h1 contenteditable="true">Alexandre Martin</h1>
//                     <div class="candidate-title" contenteditable="true">Expert en Gestion Financière</div>
//                 </div>
//                 <div class="date-ref">
//                     <div>Paris, le 15 novembre 2025</div>
//                     <div>Réf: CAND-2025-1115</div>
//                 </div>
//             </div>

//             <div class="position-applying">
//                 <div class="label">Poste visé</div>
//                 <div class="value" contenteditable="true">Directeur Financier - [Entreprise]</div>
//             </div>
//         </div>

//         <div class="document-body">
//             <div class="recipient-block">
//                 <div class="recipient-label">Destinataire</div>
//                 <div class="recipient-info">
//                     <input type="text" class="editable-field" value="Madame/Monsieur [Nom]" placeholder="Titre et nom"><br>
//                     <input type="text" class="editable-field" value="Directeur des Ressources Humaines" placeholder="Fonction"><br>
//                     <input type="text" class="editable-field" value="[Nom de l'entreprise]" placeholder="Entreprise"><br>
//                     <input type="text" class="editable-field" value="[Adresse]" placeholder="Adresse">
//                 </div>
//             </div>

//             <div class="salutation">
//                 <input type="text" class="editable-field" value="Madame, Monsieur," placeholder="Formule d'appel">
//             </div>

//             <div class="paragraph">
//                 <textarea class="editable-field" rows="4">C'est avec un vif intérêt que je vous soumets ma candidature au poste de [Poste] au sein de [Entreprise]. Fort de [X] années d'expérience dans le secteur [secteur], j'ai développé une expertise approfondie en [domaines clés], me permettant de générer des résultats tangibles et mesurables pour mes employeurs précédents.</textarea>
//             </div>

//             <div class="key-points">
//                 <div class="key-points-title">Points Clés de Mon Profil</div>
//                 <div class="points-grid">
//                     <div class="point-item">
//                         <div class="point-icon">✓</div>
//                         <div class="point-text" contenteditable="true">Expertise reconnue en gestion stratégique et optimisation des processus</div>
//                     </div>
//                     <div class="point-item">
//                         <div class="point-icon">✓</div>
//                         <div class="point-text" contenteditable="true">Track record démontré de réduction des coûts et d'amélioration de la rentabilité</div>
//                     </div>
//                     <div class="point-item">
//                         <div class="point-icon">✓</div>
//                         <div class="point-text" contenteditable="true">Leadership d'équipes pluridisciplinaires dans des environnements complexes</div>
//                     </div>
//                     <div class="point-item">
//                         <div class="point-icon">✓</div>
//                         <div class="point-text" contenteditable="true">Maîtrise des réglementations et des meilleures pratiques du secteur</div>
//                     </div>
//                 </div>
//             </div>

//             <div class="paragraph">
//                 <textarea class="editable-field" rows="4">Mon parcours professionnel m'a permis de développer une vision stratégique tout en maintenant une attention constante aux détails opérationnels. J'ai notamment piloté [réalisations spécifiques] qui ont contribué significativement aux objectifs de croissance et de performance de mes précédentes organisations.</textarea>
//             </div>

//             <div class="metrics-section">
//                 <div class="metric-card">
//                     <div class="metric-value" contenteditable="true">[X]+</div>
//                     <div class="metric-label">Années d'Expérience</div>
//                 </div>
//                 <div class="metric-card">
//                     <div class="metric-value" contenteditable="true">[X]M€</div>
//                     <div class="metric-label">Budget Géré</div>
//                 </div>
//                 <div class="metric-card">
//                     <div class="metric-value" contenteditable="true">[X]%</div>
//                     <div class="metric-label">Croissance Réalisée</div>
//                 </div>
//             </div>

//             <div class="competencies">
//                 <div class="competencies-title">Compétences Clés</div>
//                 <div class="competencies-list">
//                     <div class="competency-tag" contenteditable="true">Analyse Financière</div>
//                     <div class="competency-tag" contenteditable="true">Management</div>
//                     <div class="competency-tag" contenteditable="true">Stratégie</div>
//                     <div class="competency-tag" contenteditable="true">Conformité</div>
//                     <div class="competency-tag" contenteditable="true">Reporting</div>
//                     <div class="competency-tag" contenteditable="true">Excellence Opérationnelle</div>
//                 </div>
//             </div>

//             <div class="closing">
//                 <div class="closing-text">
//                     <textarea class="editable-field" rows="3">Ce qui m'attire particulièrement dans votre organisation, c'est [raison spécifique]. Je suis convaincu que mon profil correspond parfaitement à vos exigences et que je pourrais contribuer efficacement à vos objectifs stratégiques. Je serais honoré de pouvoir discuter plus en détail de cette opportunité lors d'un entretien.</textarea>
//                 </div>

//                 <div class="signature-block">
//                     <div class="signature-line">Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.</div>
//                     <div class="signature-name" contenteditable="true">Alexandre Martin</div>
//                 </div>
//             </div>

//             <div class="attachments">
//                 <div class="attachments-title">Pièces Jointes</div>
//                 <div class="attachment-item">Curriculum Vitae détaillé (PDF)</div>
//                 <div class="attachment-item">Lettre de recommandation</div>
//                 <div class="attachment-item">Certifications professionnelles</div>
//             </div>
//         </div>

//         <div class="footer">
//             <div class="footer-content">
//                 <div class="contact-list">
//                     <div class="contact-detail" contenteditable="true">alexandre.martin@email.com</div>
//                     <div class="contact-detail" contenteditable="true">+33 6 12 34 56 78</div>
//                     <div class="contact-detail" contenteditable="true">LinkedIn: /in/alexandremartin</div>
//                 </div>
//                 <button class="cta-button" onclick="alert('Lien vers votre CV complet')">Consulter Mon CV</button>
//             </div>
//         </div>
//     </div>
// </body>
// </html>
