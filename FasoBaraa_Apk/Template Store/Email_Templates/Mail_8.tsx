// Artiste candidature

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
//             font-family: 'Georgia', serif;
//             background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
//             padding: 40px 20px;
//             min-height: 100vh;
//         }

//         .magazine-container {
//             max-width: 850px;
//             margin: 0 auto;
//             background: #fff;
//             box-shadow: 0 30px 80px rgba(0, 0, 0, 0.2);
//         }

//         .magazine-header {
//             background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
//             padding: 60px 50px;
//             position: relative;
//             overflow: hidden;
//         }

//         .magazine-header::before {
//             content: '';
//             position: absolute;
//             top: -50%;
//             right: -10%;
//             width: 400px;
//             height: 400px;
//             background: rgba(255, 255, 255, 0.1);
//             border-radius: 50%;
//         }

//         .magazine-header::after {
//             content: '';
//             position: absolute;
//             bottom: -30%;
//             left: -5%;
//             width: 300px;
//             height: 300px;
//             background: rgba(255, 255, 255, 0.08);
//             border-radius: 50%;
//         }

//         .header-content {
//             position: relative;
//             z-index: 2;
//         }

//         .profile-section {
//             display: flex;
//             align-items: center;
//             gap: 30px;
//             margin-bottom: 30px;
//         }

//         .profile-image {
//             width: 120px;
//             height: 120px;
//             background: white;
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 48px;
//             font-weight: bold;
//             color: #ff6b6b;
//             box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
//             flex-shrink: 0;
//         }

//         .profile-text h1 {
//             color: white;
//             font-size: 42px;
//             margin-bottom: 10px;
//             font-weight: 300;
//             letter-spacing: 2px;
//         }

//         .profile-text .tagline {
//             color: rgba(255, 255, 255, 0.95);
//             font-size: 18px;
//             font-style: italic;
//         }

//         .date-location {
//             color: rgba(255, 255, 255, 0.9);
//             font-size: 14px;
//             text-align: right;
//         }

//         .article-content {
//             padding: 50px;
//         }

//         .section-title {
//             font-size: 28px;
//             color: #ff6b6b;
//             margin-bottom: 20px;
//             font-weight: 300;
//             letter-spacing: 1px;
//             border-bottom: 2px solid #ff6b6b;
//             padding-bottom: 10px;
//             display: inline-block;
//         }

//         .lead-paragraph {
//             font-size: 20px;
//             line-height: 1.8;
//             color: #333;
//             margin-bottom: 30px;
//             font-style: italic;
//             border-left: 4px solid #ff6b6b;
//             padding-left: 25px;
//             background: linear-gradient(90deg, rgba(255, 107, 107, 0.05) 0%, transparent 100%);
//             padding: 20px 25px;
//         }

//         .body-text {
//             font-size: 16px;
//             line-height: 1.9;
//             color: #444;
//             margin-bottom: 25px;
//             text-align: justify;
//         }

//         .editable-content {
//             background: transparent;
//             border: none;
//             font-family: 'Georgia', serif;
//             color: inherit;
//             font-size: inherit;
//             line-height: inherit;
//             width: 100%;
//             padding: 5px;
//             outline: none;
//             transition: background 0.3s;
//         }

//         .editable-content:focus {
//             background: rgba(255, 107, 107, 0.05);
//         }

//         textarea.editable-content {
//             resize: vertical;
//             min-height: 150px;
//         }

//         .pullquote {
//             background: linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%);
//             padding: 30px;
//             margin: 40px 0;
//             border-left: 5px solid #ff6b6b;
//             font-size: 22px;
//             font-style: italic;
//             color: #ff6b6b;
//             position: relative;
//         }

//         .pullquote::before {
//             content: '"';
//             font-size: 80px;
//             position: absolute;
//             top: -10px;
//             left: 20px;
//             color: #ff6b6b;
//             opacity: 0.3;
//             font-family: Georgia, serif;
//         }

//         .infographic {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//             gap: 25px;
//             margin: 40px 0;
//         }

//         .info-card {
//             background: #fff;
//             padding: 30px;
//             text-align: center;
//             border: 2px solid #ffeaea;
//             transition: all 0.3s;
//             position: relative;
//         }

//         .info-card:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 10px 30px rgba(255, 107, 107, 0.2);
//             border-color: #ff6b6b;
//         }

//         .info-card::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             height: 4px;
//             background: linear-gradient(90deg, #ff6b6b 0%, #ee5a6f 100%);
//         }

//         .info-number {
//             font-size: 48px;
//             color: #ff6b6b;
//             font-weight: bold;
//             margin-bottom: 10px;
//         }

//         .info-label {
//             font-size: 14px;
//             color: #666;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//         }

//         .skills-section {
//             margin: 40px 0;
//         }

//         .skills-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
//             gap: 15px;
//             margin-top: 20px;
//         }

//         .skill-badge {
//             background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
//             color: white;
//             padding: 15px 20px;
//             text-align: center;
//             border-radius: 30px;
//             font-size: 14px;
//             font-weight: 500;
//             box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
//             transition: all 0.3s;
//             cursor: default;
//         }

//         .skill-badge:hover {
//             transform: scale(1.05);
//             box-shadow: 0 8px 20px rgba(255, 107, 107, 0.4);
//         }

//         .cta-section {
//             background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
//             padding: 40px;
//             text-align: center;
//             margin: 40px -50px -50px -50px;
//             color: white;
//         }

//         .cta-title {
//             font-size: 24px;
//             margin-bottom: 20px;
//             font-weight: 300;
//         }

//         .cta-button {
//             display: inline-block;
//             padding: 18px 45px;
//             background: white;
//             color: #ff6b6b;
//             text-decoration: none;
//             font-size: 16px;
//             font-weight: bold;
//             border-radius: 50px;
//             transition: all 0.3s;
//             box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
//             border: none;
//             cursor: pointer;
//             font-family: 'Georgia', serif;
//         }

//         .cta-button:hover {
//             transform: translateY(-3px);
//             box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
//         }

//         .contact-footer {
//             background: #2c3e50;
//             padding: 30px;
//             color: white;
//             text-align: center;
//         }

//         .contact-grid {
//             display: flex;
//             justify-content: center;
//             gap: 40px;
//             flex-wrap: wrap;
//             margin-top: 20px;
//         }

//         .contact-item {
//             display: flex;
//             align-items: center;
//             gap: 10px;
//             font-size: 14px;
//         }

//         .contact-icon {
//             width: 20px;
//             height: 20px;
//             fill: #ff6b6b;
//         }

//         @media (max-width: 768px) {
//             .magazine-header {
//                 padding: 40px 30px;
//             }

//             .profile-section {
//                 flex-direction: column;
//                 text-align: center;
//             }

//             .profile-text h1 {
//                 font-size: 32px;
//             }

//             .article-content {
//                 padding: 30px 25px;
//             }

//             .cta-section {
//                 margin: 40px -25px -30px -25px;
//             }

//             .infographic {
//                 grid-template-columns: 1fr;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="magazine-container">
//         <div class="magazine-header">
//             <div class="header-content">
//                 <div class="profile-section">
//                     <div class="profile-image">JD</div>
//                     <div class="profile-text">
//                         <h1 contenteditable="true">Marie Laurent</h1>
//                         <div class="tagline" contenteditable="true">Designer · Créative · Passionnée</div>
//                     </div>
//                 </div>
//                 <div class="date-location">Novembre 2025 • Paris, France</div>
//             </div>
//         </div>

//         <div class="article-content">
//             <h2 class="section-title">Ma Lettre de Motivation</h2>

//             <div class="lead-paragraph">
//                 <input type="text" class="editable-content" value="Une opportunité unique de rejoindre une équipe qui partage mes valeurs" style="font-style: italic;">
//             </div>

//             <div class="body-text">
//                 <textarea class="editable-content">Madame, Monsieur,

// C'est avec un réel enthousiasme que je vous adresse ma candidature pour le poste de [Poste] au sein de [Entreprise]. Votre approche innovante et votre engagement envers [valeur/domaine] résonnent profondément avec ma vision professionnelle.

// Fort(e) de [X] années d'expérience dans [domaine], j'ai eu l'opportunité de travailler sur des projets variés qui ont nourri ma créativité et renforcé mes compétences. Chaque défi a été pour moi l'occasion de repousser les limites du possible et de créer quelque chose d'unique.

// Ce qui me passionne dans votre entreprise, c'est votre capacité à [qualité spécifique]. Je suis convaincu(e) que mon approche créative et mon attention au détail peuvent apporter une réelle valeur ajoutée à vos projets.</textarea>
//             </div>

//             <div class="pullquote">
//                 <span contenteditable="true">La créativité, c'est inventer, expérimenter, grandir, prendre des risques, briser les règles, faire des erreurs et s'amuser.</span>
//             </div>

//             <h2 class="section-title">En Quelques Chiffres</h2>

//             <div class="infographic">
//                 <div class="info-card">
//                     <div class="info-number" contenteditable="true">[X]+</div>
//                     <div class="info-label">Projets Réalisés</div>
//                 </div>
//                 <div class="info-card">
//                     <div class="info-number" contenteditable="true">[X]</div>
//                     <div class="info-label">Années d'Expérience</div>
//                 </div>
//                 <div class="info-card">
//                     <div class="info-number" contenteditable="true">[X]%</div>
//                     <div class="info-label">Satisfaction Client</div>
//                 </div>
//             </div>

//             <h2 class="section-title">Mes Compétences</h2>

//             <div class="skills-section">
//                 <div class="skills-grid">
//                     <div class="skill-badge" contenteditable="true">Créativité</div>
//                     <div class="skill-badge" contenteditable="true">Gestion de projet</div>
//                     <div class="skill-badge" contenteditable="true">Communication</div>
//                     <div class="skill-badge" contenteditable="true">Esprit d'équipe</div>
//                     <div class="skill-badge" contenteditable="true">Adaptabilité</div>
//                     <div class="skill-badge" contenteditable="true">Innovation</div>
//                 </div>
//             </div>

//             <div class="body-text">
//                 <textarea class="editable-content">Je serais ravi(e) de pouvoir échanger avec vous sur la manière dont mon profil pourrait s'intégrer à votre équipe et contribuer à vos futurs succès. Mon portfolio et mes réalisations témoignent de mon engagement et de ma passion pour l'excellence.

// Dans l'attente d'une réponse favorable, je reste à votre disposition pour tout complément d'information.

// Cordialement,</textarea>
//             </div>
//         </div>

//         <div class="cta-section">
//             <div class="cta-title">Découvrez mon parcours complet</div>
//             <button class="cta-button" onclick="alert('Lien vers votre CV/Portfolio')">
//                 📄 Télécharger mon CV & Portfolio
//             </button>
//         </div>

//         <div class="contact-footer">
//             <div style="font-size: 18px; margin-bottom: 15px; font-weight: 300;">Restons en Contact</div>
//             <div class="contact-grid">
//                 <div class="contact-item">
//                     <svg class="contact-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
//                     <span contenteditable="true">marie.laurent@email.com</span>
//                 </div>
//                 <div class="contact-item">
//                     <svg class="contact-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
//                     <span contenteditable="true">06 12 34 56 78</span>
//                 </div>
//                 <div class="contact-item">
//                     <svg class="contact-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
//                     <span contenteditable="true">linkedin.com/in/marielaurent</span>
//                 </div>
//             </div>
//         </div>
//     </div>
// </body>
// </html>
