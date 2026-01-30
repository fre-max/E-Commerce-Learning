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
//             background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//             padding: 40px 20px;
//             min-height: 100vh;
//         }

//         .email-container {
//             max-width: 650px;
//             margin: 0 auto;
//             background: white;
//             border-radius: 20px;
//             overflow: hidden;
//             box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
//         }

//         .header {
//             background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//             padding: 40px 30px;
//             text-align: center;
//             position: relative;
//         }

//         .header::after {
//             content: '';
//             position: absolute;
//             bottom: -20px;
//             left: 0;
//             right: 0;
//             height: 40px;
//             background: white;
//             border-radius: 50% 50% 0 0 / 100% 100% 0 0;
//         }

//         .initials {
//             width: 80px;
//             height: 80px;
//             background: white;
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 32px;
//             font-weight: bold;
//             color: #667eea;
//             margin: 0 auto 15px;
//             box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
//         }

//         .header h1 {
//             color: white;
//             font-size: 28px;
//             margin-bottom: 8px;
//         }

//         .header p {
//             color: rgba(255, 255, 255, 0.9);
//             font-size: 16px;
//         }

//         .content {
//             padding: 50px 40px 40px;
//         }

//         .greeting {
//             font-size: 18px;
//             color: #333;
//             margin-bottom: 25px;
//         }

//         .input-group {
//             margin-bottom: 20px;
//         }

//         .input-group label {
//             display: block;
//             color: #667eea;
//             font-weight: 600;
//             margin-bottom: 8px;
//             font-size: 14px;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//         }

//         .input-group input,
//         .input-group textarea {
//             width: 100%;
//             padding: 12px 15px;
//             border: 2px solid #e0e0e0;
//             border-radius: 10px;
//             font-size: 15px;
//             transition: all 0.3s;
//             font-family: inherit;
//         }

//         .input-group input:focus,
//         .input-group textarea:focus {
//             outline: none;
//             border-color: #667eea;
//             box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//         }

//         .input-group textarea {
//             min-height: 120px;
//             resize: vertical;
//         }

//         .stats-container {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 15px;
//             margin: 30px 0;
//         }

//         .stat-card {
//             background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
//             padding: 20px;
//             border-radius: 15px;
//             text-align: center;
//             transition: transform 0.3s;
//         }

//         .stat-card:hover {
//             transform: translateY(-5px);
//         }

//         .stat-card .number {
//             font-size: 28px;
//             font-weight: bold;
//             color: #667eea;
//             margin-bottom: 5px;
//         }

//         .stat-card .label {
//             font-size: 12px;
//             color: #666;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//         }

//         .competences {
//             margin: 30px 0;
//         }

//         .competences-list {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 10px;
//             margin-top: 15px;
//         }

//         .competence-tag {
//             display: inline-flex;
//             align-items: center;
//             padding: 8px 15px;
//             background: #f0f4ff;
//             color: #667eea;
//             border-radius: 20px;
//             font-size: 14px;
//             font-weight: 500;
//         }

//         .competence-tag::before {
//             content: '✓';
//             margin-right: 6px;
//             font-weight: bold;
//         }

//         .cta-button {
//             display: inline-block;
//             width: 100%;
//             padding: 16px 30px;
//             background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//             color: white;
//             text-decoration: none;
//             border-radius: 12px;
//             font-weight: 600;
//             font-size: 16px;
//             text-align: center;
//             margin: 30px 0 20px;
//             transition: all 0.3s;
//             border: none;
//             cursor: pointer;
//             box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
//         }

//         .cta-button:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
//         }

//         .footer {
//             background: #f8f9fa;
//             padding: 30px;
//             text-align: center;
//             border-top: 2px solid #e9ecef;
//         }

//         .contact-info {
//             display: flex;
//             justify-content: center;
//             gap: 25px;
//             margin-bottom: 15px;
//             flex-wrap: wrap;
//         }

//         .contact-item {
//             display: flex;
//             align-items: center;
//             gap: 8px;
//             color: #666;
//             font-size: 14px;
//         }

//         .contact-item svg {
//             width: 18px;
//             height: 18px;
//             fill: #667eea;
//         }

//         .footer-note {
//             color: #999;
//             font-size: 13px;
//             margin-top: 15px;
//         }

//         @media (max-width: 600px) {
//             .content {
//                 padding: 40px 25px 30px;
//             }

//             .stats-container {
//                 grid-template-columns: 1fr;
//             }

//             .contact-info {
//                 flex-direction: column;
//                 gap: 12px;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="email-container">
//         <div class="header">
//             <div class="initials">JD</div>
//             <h1 contenteditable="true">Jean Dupont</h1>
//             <p contenteditable="true">Candidature [Poste] chez [Entreprise]</p>
//         </div>

//         <div class="content">
//             <div class="greeting">
//                 Bonjour,
//             </div>

//             <div class="input-group">
//                 <label>Votre message de motivation</label>
//                 <textarea placeholder="Je me permets de vous adresser ma candidature pour le poste de... Mon expérience et mes compétences...">Je me permets de vous adresser ma candidature pour le poste de [Poste] au sein de [Entreprise].

// Fort(e) de [X] années d'expérience dans [domaine], j'ai développé une solide expertise en [compétences clés]. Mon parcours m'a permis de mener à bien des projets variés et de contribuer significativement aux objectifs de mes précédents employeurs.

// Ce qui m'attire particulièrement dans votre entreprise, c'est [raison spécifique]. Je suis convaincu(e) que mon profil correspond parfaitement à vos attentes et que je pourrais apporter une réelle valeur ajoutée à votre équipe.</textarea>
//             </div>

//             <div class="stats-container">
//                 <div class="stat-card">
//                     <div class="number" contenteditable="true">[X]</div>
//                     <div class="label">Projets</div>
//                 </div>
//                 <div class="stat-card">
//                     <div class="number" contenteditable="true">[X%]</div>
//                     <div class="label">Impact</div>
//                 </div>
//                 <div class="stat-card">
//                     <div class="number" contenteditable="true">[X]</div>
//                     <div class="label">Équipe</div>
//                 </div>
//             </div>

//             <div class="competences">
//                 <label style="display: block; color: #667eea; font-weight: 600; margin-bottom: 8px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Compétences clés</label>
//                 <div class="competences-list">
//                     <span class="competence-tag" contenteditable="true">Compétence 1</span>
//                     <span class="competence-tag" contenteditable="true">Compétence 2</span>
//                     <span class="competence-tag" contenteditable="true">Compétence 3</span>
//                 </div>
//             </div>

//             <button class="cta-button" onclick="alert('Lien vers votre CV en ligne ou portfolio')">
//                 📄 Voir mon CV complet
//             </button>
//         </div>

//         <div class="footer">
//             <div class="contact-info">
//                 <div class="contact-item">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
//                     <span contenteditable="true">email@example.com</span>
//                 </div>
//                 <div class="contact-item">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
//                     <span contenteditable="true">06 12 34 56 78</span>
//                 </div>
//                 <div class="contact-item">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
//                     <span contenteditable="true">LinkedIn</span>
//                 </div>
//             </div>
//             <div class="footer-note">
//                 📎 CV et Lettre de motivation joints
//             </div>
//         </div>
//     </div>
// </body>
// </html>
