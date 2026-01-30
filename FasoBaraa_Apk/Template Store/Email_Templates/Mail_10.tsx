// Santé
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
//             font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//             background: linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%);
//             padding: 30px 20px;
//             min-height: 100vh;
//         }

//         .medical-container {
//             max-width: 850px;
//             margin: 0 auto;
//             background: white;
//             border-radius: 15px;
//             overflow: hidden;
//             box-shadow: 0 10px 40px rgba(0, 150, 136, 0.15);
//         }

//         .header-band {
//             background: linear-gradient(135deg, #00897b 0%, #00acc1 100%);
//             padding: 5px;
//         }

//         .main-header {
//             background: white;
//             padding: 40px 50px 30px;
//             border-bottom: 3px solid #e0f2f1;
//         }

//         .profile-header {
//             display: flex;
//             align-items: center;
//             gap: 25px;
//             margin-bottom: 25px;
//         }

//         .profile-badge {
//             width: 90px;
//             height: 90px;
//             background: linear-gradient(135deg, #00897b 0%, #00acc1 100%);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             box-shadow: 0 5px 20px rgba(0, 137, 123, 0.3);
//             position: relative;
//             flex-shrink: 0;
//         }

//         .profile-badge::before {
//             content: '+';
//             color: white;
//             font-size: 50px;
//             font-weight: 300;
//         }

//         .profile-info h1 {
//             font-size: 32px;
//             color: #00695c;
//             margin-bottom: 8px;
//             font-weight: 600;
//         }

//         .profile-info .specialty {
//             font-size: 16px;
//             color: #00897b;
//             font-weight: 500;
//             margin-bottom: 5px;
//         }

//         .profile-info .credentials {
//             font-size: 13px;
//             color: #666;
//             font-style: italic;
//         }

//         .application-banner {
//             background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
//             padding: 20px 25px;
//             border-radius: 10px;
//             border-left: 5px solid #00897b;
//         }

//         .application-banner .label {
//             font-size: 11px;
//             color: #00695c;
//             text-transform: uppercase;
//             letter-spacing: 1.5px;
//             font-weight: 600;
//             margin-bottom: 8px;
//         }

//         .application-banner .position {
//             font-size: 20px;
//             color: #004d40;
//             font-weight: 600;
//         }

//         .content-area {
//             padding: 40px 50px;
//         }

//         .section-title {
//             display: flex;
//             align-items: center;
//             gap: 12px;
//             font-size: 20px;
//             color: #00695c;
//             margin-bottom: 20px;
//             font-weight: 600;
//             padding-bottom: 12px;
//             border-bottom: 2px solid #b2dfdb;
//         }

//         .section-icon {
//             width: 30px;
//             height: 30px;
//             background: linear-gradient(135deg, #00897b 0%, #00acc1 100%);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: white;
//             font-size: 16px;
//         }

//         .greeting {
//             font-size: 16px;
//             color: #333;
//             margin-bottom: 25px;
//         }

//         .editable-input {
//             background: transparent;
//             border: none;
//             font-family: inherit;
//             font-size: inherit;
//             color: inherit;
//             width: 100%;
//             padding: 8px;
//             outline: none;
//             transition: all 0.2s;
//             border-bottom: 2px solid transparent;
//         }

//         .editable-input:focus {
//             background: #e0f2f1;
//             border-bottom-color: #00897b;
//             border-radius: 5px;
//         }

//         textarea.editable-input {
//             resize: vertical;
//             line-height: 1.8;
//             min-height: 120px;
//         }

//         .content-paragraph {
//             font-size: 15px;
//             line-height: 1.8;
//             color: #444;
//             margin-bottom: 25px;
//             text-align: justify;
//         }

//         .highlight-box {
//             background: linear-gradient(135deg, #f1f8f6 0%, #e8f5e9 100%);
//             padding: 25px;
//             border-radius: 10px;
//             margin: 30px 0;
//             border-left: 5px solid #4caf50;
//         }

//         .highlight-box .quote {
//             font-size: 17px;
//             color: #2e7d32;
//             font-style: italic;
//             line-height: 1.7;
//         }

//         .stats-section {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//             gap: 20px;
//             margin: 30px 0;
//         }

//         .stat-card {
//             background: white;
//             padding: 25px;
//             border-radius: 12px;
//             text-align: center;
//             border: 2px solid #e0f2f1;
//             transition: all 0.3s;
//             position: relative;
//             overflow: hidden;
//         }

//         .stat-card::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             height: 4px;
//             background: linear-gradient(90deg, #00897b 0%, #00acc1 100%);
//         }

//         .stat-card:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 10px 25px rgba(0, 137, 123, 0.15);
//             border-color: #00897b;
//         }

//         .stat-number {
//             font-size: 40px;
//             color: #00897b;
//             font-weight: 700;
//             margin-bottom: 8px;
//         }

//         .stat-label {
//             font-size: 13px;
//             color: #666;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//         }

//         .expertise-section {
//             margin: 30px 0;
//         }

//         .expertise-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
//             gap: 15px;
//             margin-top: 20px;
//         }

//         .expertise-item {
//             background: linear-gradient(135deg, #ffffff 0%, #f1f8f6 100%);
//             padding: 20px;
//             border-radius: 10px;
//             border: 2px solid #e0f2f1;
//             display: flex;
//             align-items: center;
//             gap: 15px;
//             transition: all 0.3s;
//         }

//         .expertise-item:hover {
//             border-color: #00897b;
//             box-shadow: 0 5px 15px rgba(0, 137, 123, 0.1);
//         }

//         .expertise-icon {
//             width: 45px;
//             height: 45px;
//             background: linear-gradient(135deg, #00897b 0%, #00acc1 100%);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: white;
//             font-size: 20px;
//             flex-shrink: 0;
//         }

//         .expertise-text {
//             font-size: 14px;
//             color: #333;
//             font-weight: 500;
//         }

//         .values-section {
//             background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
//             padding: 30px;
//             border-radius: 12px;
//             margin: 30px 0;
//         }

//         .values-title {
//             font-size: 18px;
//             color: #2e7d32;
//             font-weight: 600;
//             margin-bottom: 20px;
//             text-align: center;
//         }

//         .values-list {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 15px;
//             justify-content: center;
//         }

//         .value-badge {
//             background: white;
//             padding: 12px 24px;
//             border-radius: 25px;
//             font-size: 14px;
//             color: #2e7d32;
//             font-weight: 600;
//             box-shadow: 0 3px 10px rgba(46, 125, 50, 0.15);
//             border: 2px solid #81c784;
//         }

//         .cta-section {
//             text-align: center;
//             margin: 40px 0 30px;
//         }

//         .cta-button {
//             display: inline-flex;
//             align-items: center;
//             gap: 10px;
//             padding: 18px 40px;
//             background: linear-gradient(135deg, #00897b 0%, #00acc1 100%);
//             color: white;
//             border: none;
//             border-radius: 30px;
//             font-size: 16px;
//             font-weight: 600;
//             cursor: pointer;
//             transition: all 0.3s;
//             box-shadow: 0 5px 20px rgba(0, 137, 123, 0.3);
//         }

//         .cta-button:hover {
//             transform: translateY(-3px);
//             box-shadow: 0 8px 25px rgba(0, 137, 123, 0.4);
//         }

//         .footer-section {
//             background: #f5f5f5;
//             padding: 35px 50px;
//             border-top: 3px solid #e0f2f1;
//         }

//         .contact-info {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//             gap: 20px;
//             margin-bottom: 25px;
//         }

//         .contact-card {
//             display: flex;
//             align-items: center;
//             gap: 12px;
//             padding: 15px;
//             background: white;
//             border-radius: 8px;
//             border-left: 4px solid #00897b;
//         }

//         .contact-icon {
//             width: 40px;
//             height: 40px;
//             background: linear-gradient(135deg, #00897b 0%, #00acc1 100%);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: white;
//             font-size: 18px;
//             flex-shrink: 0;
//         }

//         .contact-details {
//             flex: 1;
//         }

//         .contact-label {
//             font-size: 11px;
//             color: #666;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             margin-bottom: 3px;
//         }

//         .contact-value {
//             font-size: 14px;
//             color: #333;
//             font-weight: 500;
//         }

//         .footer-note {
//             text-align: center;
//             font-size: 13px;
//             color: #666;
//             margin-top: 20px;
//             padding-top: 20px;
//             border-top: 1px solid #ddd;
//         }

//         @media (max-width: 768px) {
//             .main-header, .content-area, .footer-section {
//                 padding: 30px 25px;
//             }

//             .profile-header {
//                 flex-direction: column;
//                 text-align: center;
//             }

//             .stats-section {
//                 grid-template-columns: 1fr;
//             }

//             .expertise-grid {
//                 grid-template-columns: 1fr;
//             }

//             .contact-info {
//                 grid-template-columns: 1fr;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="medical-container">
//         <div class="header-band"></div>

//         <div class="main-header">
//             <div class="profile-header">
//                 <div class="profile-badge"></div>
//                 <div class="profile-info">
//                     <h1 contenteditable="true">Dr. Sophie Lefebvre</h1>
//                     <div class="specialty" contenteditable="true">Infirmière Spécialisée en Soins Intensifs</div>
//                     <div class="credentials" contenteditable="true">Diplôme d'État • [X] ans d'expérience</div>
//                 </div>
//             </div>

//             <div class="application-banner">
//                 <div class="label">Candidature au poste de</div>
//                 <div class="position">
//                     <input type="text" class="editable-input" value="Infirmière Coordinatrice - [Établissement]" style="font-size: 20px; font-weight: 600; color: #004d40;">
//                 </div>
//             </div>
//         </div>

//         <div class="content-area">
//             <div class="section-title">
//                 <div class="section-icon">✉</div>
//                 Lettre de Motivation
//             </div>

//             <div class="greeting">
//                 <input type="text" class="editable-input" value="Madame, Monsieur," style="font-weight: 500;">
//             </div>

//             <div class="content-paragraph">
//                 <textarea class="editable-input">C'est avec un profond engagement envers les soins de qualité et le bien-être des patients que je vous soumets ma candidature pour le poste de [Poste] au sein de [Établissement].

// Forte de [X] années d'expérience dans le secteur de la santé, j'ai eu l'opportunité de travailler dans des environnements variés et exigeants, ce qui m'a permis de développer une expertise solide et une approche centrée sur le patient. Mon parcours m'a appris l'importance d'une communication efficace, d'un travail d'équipe cohésif et d'une attention constante aux détails.</textarea>
//             </div>

//             <div class="highlight-box">
//                 <div class="quote" contenteditable="true">
//                     "Prendre soin des autres n'est pas seulement une profession, c'est une vocation qui demande compassion, compétence et dévouement quotidien."
//                 </div>
//             </div>

//             <div class="section-title">
//                 <div class="section-icon">📊</div>
//                 Mon Parcours en Chiffres
//             </div>

//             <div class="stats-section">
//                 <div class="stat-card">
//                     <div class="stat-number" contenteditable="true">[X]+</div>
//                     <div class="stat-label">Années d'Expérience</div>
//                 </div>
//                 <div class="stat-card">
//                     <div class="stat-number" contenteditable="true">[X]</div>
//                     <div class="stat-label">Patients Accompagnés</div>
//                 </div>
//                 <div class="stat-card">
//                     <div class="stat-number" contenteditable="true">[X]%</div>
//                     <div class="stat-label">Satisfaction Patients</div>
//                 </div>
//             </div>

//             <div class="section-title">
//                 <div class="section-icon">🎯</div>
//                 Domaines d'Expertise
//             </div>

//             <div class="expertise-section">
//                 <div class="expertise-grid">
//                     <div class="expertise-item">
//                         <div class="expertise-icon">💉</div>
//                         <div class="expertise-text" contenteditable="true">Soins techniques avancés</div>
//                     </div>
//                     <div class="expertise-item">
//                         <div class="expertise-icon">👥</div>
//                         <div class="expertise-text" contenteditable="true">Coordination d'équipe</div>
//                     </div>
//                     <div class="expertise-item">
//                         <div class="expertise-icon">📋</div>
//                         <div class="expertise-text" contenteditable="true">Gestion de dossiers médicaux</div>
//                     </div>
//                     <div class="expertise-item">
//                         <div class="expertise-icon">🩺</div>
//                         <div class="expertise-text" contenteditable="true">Surveillance clinique</div>
//                     </div>
//                     <div class="expertise-item">
//                         <div class="expertise-icon">💬</div>
//                         <div class="expertise-text" contenteditable="true">Communication patient/famille</div>
//                     </div>
//                     <div class="expertise-item">
//                         <div class="expertise-icon">🎓</div>
//                         <div class="expertise-text" contenteditable="true">Formation continue</div>
//                     </div>
//                 </div>
//             </div>

//             <div class="content-paragraph">
//                 <textarea class="editable-input">Mon approche du soin se fonde sur des valeurs fondamentales qui guident chacune de mes actions : l'empathie, le respect de la dignité du patient, et l'excellence professionnelle. Je suis particulièrement attirée par votre établissement en raison de [raison spécifique] et de votre réputation d'excellence dans les soins.

// Ma capacité à travailler sous pression, tout en maintenant la qualité des soins et une attitude positive, ainsi que mon engagement envers l'amélioration continue, font de moi une candidate idéale pour votre équipe.</textarea>
//             </div>

//             <div class="values-section">
//                 <div class="values-title">Mes Valeurs Professionnelles</div>
//                 <div class="values-list">
//                     <div class="value-badge" contenteditable="true">Compassion</div>
//                     <div class="value-badge" contenteditable="true">Excellence</div>
//                     <div class="value-badge" contenteditable="true">Intégrité</div>
//                     <div class="value-badge" contenteditable="true">Collaboration</div>
//                     <div class="value-badge" contenteditable="true">Professionnalisme</div>
//                 </div>
//             </div>

//             <div class="content-paragraph">
//                 <textarea class="editable-input" rows="3">Je serais honorée de pouvoir contribuer à la mission de votre établissement et de mettre mes compétences au service de vos patients. Je reste à votre disposition pour un entretien afin de discuter plus en détail de ma candidature.

// Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.</textarea>
//             </div>

//             <div class="cta-section">
//                 <button class="cta-button" onclick="alert('Lien vers votre CV et certifications')">
//                     📄 Consulter mon CV & Certifications
//                 </button>
//             </div>
//         </div>

//         <div class="footer-section">
//             <div class="contact-info">
//                 <div class="contact-card">
//                     <div class="contact-icon">📧</div>
//                     <div class="contact-details">
//                         <div class="contact-label">Email</div>
//                         <div class="contact-value" contenteditable="true">sophie.lefebvre@email.com</div>
//                     </div>
//                 </div>
//                 <div class="contact-card">
//                     <div class="contact-icon">📱</div>
//                     <div class="contact-details">
//                         <div class="contact-label">Téléphone</div>
//                         <div class="contact-value" contenteditable="true">06 12 34 56 78</div>
//                     </div>
//                 </div>
//                 <div class="contact-card">
//                     <div class="contact-icon">📍</div>
//                     <div class="contact-details">
//                         <div class="contact-label">Localisation</div>
//                         <div class="contact-value" contenteditable="true">Paris et Île-de-France</div>
//                     </div>
//                 </div>
//             </div>

//             <div class="footer-note">
//                 📎 Documents joints : CV détaillé • Diplômes & Certifications • Lettre de recommandation
//             </div>
//         </div>
//     </div>
// </body>
// </html>
