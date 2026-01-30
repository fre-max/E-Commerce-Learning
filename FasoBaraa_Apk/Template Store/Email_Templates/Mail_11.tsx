//Éducation/Enseignement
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
//             font-family: 'Comic Sans MS', 'Trebuchet MS', sans-serif;
//             background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 50%, #fab1a0 100%);
//             padding: 30px 20px;
//             min-height: 100vh;
//         }

//         .notebook-container {
//             max-width: 820px;
//             margin: 0 auto;
//             background: white;
//             border-radius: 10px;
//             box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
//             position: relative;
//         }

//         .notebook-rings {
//             position: absolute;
//             left: 40px;
//             top: 20px;
//             bottom: 20px;
//             width: 30px;
//             display: flex;
//             flex-direction: column;
//             justify-content: space-evenly;
//             z-index: 10;
//         }

//         .ring {
//             width: 15px;
//             height: 15px;
//             background: #e74c3c;
//             border-radius: 50%;
//             box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.3);
//         }

//         .notebook-header {
//             background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
//             padding: 40px 50px 40px 90px;
//             border-radius: 10px 10px 0 0;
//             position: relative;
//             overflow: hidden;
//         }

//         .notebook-header::before {
//             content: '';
//             position: absolute;
//             top: -50px;
//             right: -50px;
//             width: 200px;
//             height: 200px;
//             background: rgba(255, 255, 255, 0.1);
//             border-radius: 50%;
//         }

//         .notebook-header::after {
//             content: '';
//             position: absolute;
//             bottom: -30px;
//             left: -30px;
//             width: 150px;
//             height: 150px;
//             background: rgba(255, 255, 255, 0.08);
//             border-radius: 50%;
//         }

//         .header-content {
//             position: relative;
//             z-index: 2;
//             display: flex;
//             align-items: center;
//             gap: 25px;
//         }

//         .apple-icon {
//             width: 80px;
//             height: 80px;
//             background: white;
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 45px;
//             box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
//             flex-shrink: 0;
//         }

//         .teacher-info h1 {
//             color: white;
//             font-size: 36px;
//             margin-bottom: 8px;
//             font-weight: bold;
//             text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
//         }

//         .teacher-info .subject {
//             color: rgba(255, 255, 255, 0.95);
//             font-size: 18px;
//             font-weight: 500;
//         }

//         .lined-paper {
//             padding: 50px 50px 50px 90px;
//             background:
//                 repeating-linear-gradient(
//                     transparent,
//                     transparent 31px,
//                     #e8f4f8 31px,
//                     #e8f4f8 32px
//                 ),
//                 linear-gradient(90deg, #ffebee 0, #ffebee 80px, white 80px);
//             position: relative;
//         }

//         .red-margin {
//             position: absolute;
//             left: 80px;
//             top: 0;
//             bottom: 0;
//             width: 2px;
//             background: #e74c3c;
//             opacity: 0.3;
//         }

//         .section-header {
//             display: inline-block;
//             background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
//             color: white;
//             padding: 10px 25px;
//             border-radius: 20px;
//             font-size: 18px;
//             font-weight: bold;
//             margin: 30px 0 20px;
//             box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
//             position: relative;
//         }

//         .section-header::before {
//             content: '📚';
//             margin-right: 8px;
//         }

//         .greeting {
//             font-size: 18px;
//             color: #2c3e50;
//             margin-bottom: 20px;
//             font-weight: 600;
//         }

//         .editable-text {
//             background: transparent;
//             border: none;
//             font-family: 'Comic Sans MS', 'Trebuchet MS', sans-serif;
//             font-size: inherit;
//             color: inherit;
//             width: 100%;
//             padding: 5px;
//             outline: none;
//             transition: all 0.2s;
//         }

//         .editable-text:focus {
//             background: rgba(255, 235, 59, 0.2);
//             border-radius: 5px;
//         }

//         textarea.editable-text {
//             resize: vertical;
//             line-height: 2;
//             min-height: 130px;
//         }

//         .paragraph {
//             font-size: 16px;
//             line-height: 2;
//             color: #34495e;
//             margin-bottom: 20px;
//         }

//         .highlighted-quote {
//             background: linear-gradient(135deg, #fff9c4 0%, #fff59d 100%);
//             padding: 25px;
//             border-radius: 15px;
//             border-left: 5px solid #fbc02d;
//             margin: 30px 0;
//             font-size: 17px;
//             color: #f57f17;
//             font-style: italic;
//             line-height: 1.7;
//             box-shadow: 0 3px 10px rgba(251, 192, 45, 0.2);
//         }

//         .highlighted-quote::before {
//             content: '💡';
//             font-size: 30px;
//             display: block;
//             margin-bottom: 10px;
//         }

//         .sticker-section {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//             gap: 20px;
//             margin: 30px 0;
//         }

//         .sticker-card {
//             background: white;
//             padding: 20px;
//             border-radius: 15px;
//             text-align: center;
//             border: 3px dashed #3498db;
//             transition: all 0.3s;
//             cursor: default;
//         }

//         .sticker-card:hover {
//             transform: rotate(-2deg) scale(1.05);
//             box-shadow: 0 8px 20px rgba(52, 152, 219, 0.3);
//         }

//         .sticker-emoji {
//             font-size: 40px;
//             margin-bottom: 10px;
//         }

//         .sticker-number {
//             font-size: 32px;
//             color: #e74c3c;
//             font-weight: bold;
//             margin-bottom: 5px;
//         }

//         .sticker-label {
//             font-size: 13px;
//             color: #7f8c8d;
//             font-weight: 600;
//             text-transform: uppercase;
//         }

//         .skills-board {
//             background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
//             padding: 30px;
//             border-radius: 15px;
//             margin: 30px 0;
//             border: 3px solid #81c784;
//         }

//         .skills-title {
//             font-size: 20px;
//             color: #2e7d32;
//             font-weight: bold;
//             margin-bottom: 20px;
//             text-align: center;
//         }

//         .skills-title::before {
//             content: '⭐ ';
//         }

//         .skills-title::after {
//             content: ' ⭐';
//         }

//         .skills-list {
//             display: flex;
//             flex-wrap: wrap;
//             gap: 12px;
//             justify-content: center;
//         }

//         .skill-tag {
//             background: white;
//             padding: 10px 20px;
//             border-radius: 25px;
//             font-size: 15px;
//             color: #2e7d32;
//             font-weight: 600;
//             border: 2px solid #66bb6a;
//             box-shadow: 0 3px 8px rgba(46, 125, 50, 0.2);
//         }

//         .grade-section {
//             background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
//             padding: 25px;
//             border-radius: 15px;
//             margin: 30px 0;
//             border: 3px solid #ffb74d;
//             text-align: center;
//         }

//         .grade-label {
//             font-size: 16px;
//             color: #e65100;
//             font-weight: 600;
//             margin-bottom: 15px;
//         }

//         .grade-display {
//             font-size: 60px;
//             color: #ff6f00;
//             font-weight: bold;
//             text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
//         }

//         .grade-comment {
//             font-size: 14px;
//             color: #e65100;
//             font-style: italic;
//             margin-top: 10px;
//         }

//         .download-section {
//             text-align: center;
//             margin: 35px 0;
//         }

//         .download-button {
//             display: inline-block;
//             padding: 18px 40px;
//             background: linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%);
//             color: white;
//             border: none;
//             border-radius: 30px;
//             font-size: 18px;
//             font-weight: bold;
//             cursor: pointer;
//             transition: all 0.3s;
//             box-shadow: 0 5px 20px rgba(155, 89, 182, 0.4);
//             font-family: 'Comic Sans MS', 'Trebuchet MS', sans-serif;
//         }

//         .download-button:hover {
//             transform: translateY(-3px) scale(1.05);
//             box-shadow: 0 8px 25px rgba(155, 89, 182, 0.5);
//         }

//         .download-button::before {
//             content: '📎 ';
//         }

//         .footer-section {
//             background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
//             padding: 35px 50px 35px 90px;
//             border-radius: 0 0 10px 10px;
//             color: white;
//         }

//         .contact-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//             gap: 20px;
//         }

//         .contact-item {
//             display: flex;
//             align-items: center;
//             gap: 12px;
//             background: rgba(255, 255, 255, 0.15);
//             padding: 15px;
//             border-radius: 10px;
//         }

//         .contact-emoji {
//             font-size: 28px;
//         }

//         .contact-text {
//             flex: 1;
//         }

//         .contact-label {
//             font-size: 11px;
//             opacity: 0.9;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//             margin-bottom: 3px;
//         }

//         .contact-value {
//             font-size: 14px;
//             font-weight: 600;
//         }

//         .footer-note {
//             text-align: center;
//             margin-top: 25px;
//             font-size: 14px;
//             opacity: 0.9;
//         }

//         @media (max-width: 768px) {
//             .lined-paper, .footer-section {
//                 padding: 40px 30px 40px 70px;
//             }

//             .notebook-header {
//                 padding: 30px 30px 30px 70px;
//             }

//             .header-content {
//                 flex-direction: column;
//                 text-align: center;
//             }

//             .sticker-section {
//                 grid-template-columns: 1fr;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="notebook-container">
//         <div class="notebook-rings">
//             <div class="ring"></div>
//             <div class="ring"></div>
//             <div class="ring"></div>
//             <div class="ring"></div>
//             <div class="ring"></div>
//             <div class="ring"></div>
//         </div>

//         <div class="notebook-header">
//             <div class="header-content">
//                 <div class="apple-icon">🍎</div>
//                 <div class="teacher-info">
//                     <h1 contenteditable="true">Claire Dubois</h1>
//                     <div class="subject" contenteditable="true">Professeure de Français & Littérature</div>
//                 </div>
//             </div>
//         </div>

//         <div class="lined-paper">
//             <div class="red-margin"></div>

//             <div style="text-align: right; color: #7f8c8d; font-size: 14px; margin-bottom: 30px;">
//                 📅 Le 15 novembre 2025
//             </div>

//             <div class="section-header">Ma Lettre de Motivation</div>

//             <div class="greeting">
//                 <input type="text" class="editable-text" value="Madame la Directrice, Monsieur le Directeur," style="font-weight: 600;">
//             </div>

//             <div class="paragraph">
//                 <textarea class="editable-text">C'est avec un grand enthousiasme que je vous adresse ma candidature pour le poste de [Poste] au sein de [Établissement].

// Passionnée par l'enseignement et l'accompagnement des élèves dans leur développement, j'ai consacré les [X] dernières années à créer un environnement d'apprentissage stimulant et bienveillant. Mon approche pédagogique se fonde sur l'écoute, l'adaptation aux besoins de chaque élève et l'innovation dans les méthodes d'enseignement.</textarea>
//             </div>

//             <div class="highlighted-quote">
//                 <span contenteditable="true">"L'éducation n'est pas le remplissage d'un vase, mais l'allumage d'un feu." - Cette citation guide mon approche pédagogique au quotidien.</span>
//             </div>

//             <div class="section-header">Mon Parcours</div>

//             <div class="sticker-section">
//                 <div class="sticker-card">
//                     <div class="sticker-emoji">📚</div>
//                     <div class="sticker-number" contenteditable="true">[X]+</div>
//                     <div class="sticker-label">Années d'Enseignement</div>
//                 </div>
//                 <div class="sticker-card">
//                     <div class="sticker-emoji">👥</div>
//                     <div class="sticker-number" contenteditable="true">[X]</div>
//                     <div class="sticker-label">Élèves Accompagnés</div>
//                 </div>
//                 <div class="sticker-card">
//                     <div class="sticker-emoji">🎯</div>
//                     <div class="sticker-number" contenteditable="true">[X]%</div>
//                     <div class="sticker-label">Taux de Réussite</div>
//                 </div>
//             </div>

//             <div class="paragraph">
//                 <textarea class="editable-text">Mon expérience m'a permis de développer une pédagogie différenciée, adaptée aux différents profils d'apprentissage. J'accorde une importance particulière à la création d'un climat de classe positif où chaque élève se sent valorisé et encouragé à donner le meilleur de lui-même.

// Ce qui m'attire particulièrement dans votre établissement, c'est [raison spécifique]. Je partage vos valeurs éducatives et votre vision de l'enseignement.</textarea>
//             </div>

//             <div class="skills-board">
//                 <div class="skills-title">Mes Compétences Pédagogiques</div>
//                 <div class="skills-list">
//                     <div class="skill-tag" contenteditable="true">Pédagogie Différenciée</div>
//                     <div class="skill-tag" contenteditable="true">Gestion de Classe</div>
//                     <div class="skill-tag" contenteditable="true">Évaluation Formative</div>
//                     <div class="skill-tag" contenteditable="true">Outils Numériques</div>
//                     <div class="skill-tag" contenteditable="true">Communication Parents</div>
//                     <div class="skill-tag" contenteditable="true">Travail en Équipe</div>
//                 </div>
//             </div>

//             <div class="paragraph">
//                 <textarea class="editable-text" rows="3">Je suis convaincue que mon profil et mon approche pédagogique correspondent parfaitement à vos attentes. Je serais ravie de pouvoir contribuer à la réussite de vos élèves et de participer activement à la vie de votre établissement.

// Dans l'attente d'un retour favorable, je reste à votre disposition pour un entretien.

// Cordialement,</textarea>
//             </div>

//             <div class="grade-section">
//                 <div class="grade-label">Mon niveau d'engagement pour ce poste :</div>
//                 <div class="grade-display">20/20</div>
//                 <div class="grade-comment" contenteditable="true">Excellente motivation ! 🌟</div>
//             </div>

//             <div class="download-section">
//                 <button class="download-button" onclick="alert('Lien vers votre CV et Portfolio pédagogique')">
//                     Consulter mon Dossier Complet
//                 </button>
//             </div>
//         </div>

//         <div class="footer-section">
//             <div class="contact-grid">
//                 <div class="contact-item">
//                     <div class="contact-emoji">📧</div>
//                     <div class="contact-text">
//                         <div class="contact-label">Email</div>
//                         <div class="contact-value" contenteditable="true">claire.dubois@email.com</div>
//                     </div>
//                 </div>
//                 <div class="contact-item">
//                     <div class="contact-emoji">📱</div>
//                     <div class="contact-text">
//                         <div class="contact-label">Téléphone</div>
//                         <div class="contact-value" contenteditable="true">06 12 34 56 78</div>
//                     </div>
//                 </div>
//                 <div class="contact-item">
//                     <div class="contact-emoji">📍</div>
//                     <div class="contact-text">
//                         <div class="contact-label">Localisation</div>
//                         <div class="contact-value" contenteditable="true">Paris et banlieue</div>
//                     </div>
//                 </div>
//             </div>

//             <div class="footer-note">
//                 ✨ Documents joints : CV • Portfolio pédagogique • Diplômes • Recommandations ✨
//             </div>
//         </div>
//     </div>
// </body>
// </html>
