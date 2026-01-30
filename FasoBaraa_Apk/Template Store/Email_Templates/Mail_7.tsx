// Dev Candidature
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
//             font-family: 'Courier New', monospace;
//             background: #0a0a0a;
//             padding: 20px;
//             min-height: 100vh;
//             color: #00ff00;
//         }

//         .terminal-container {
//             max-width: 900px;
//             margin: 0 auto;
//             background: #1a1a1a;
//             border: 2px solid #00ff00;
//             border-radius: 5px;
//             box-shadow: 0 0 30px rgba(0, 255, 0, 0.3);
//         }

//         .terminal-header {
//             background: #0d0d0d;
//             padding: 10px 15px;
//             border-bottom: 2px solid #00ff00;
//             display: flex;
//             align-items: center;
//             gap: 8px;
//         }

//         .terminal-button {
//             width: 12px;
//             height: 12px;
//             border-radius: 50%;
//             border: 1px solid #00ff00;
//         }

//         .terminal-button.close { background: #ff0000; border-color: #ff0000; }
//         .terminal-button.minimize { background: #ffff00; border-color: #ffff00; }
//         .terminal-button.maximize { background: #00ff00; }

//         .terminal-title {
//             margin-left: 15px;
//             color: #00ff00;
//             font-size: 12px;
//         }

//         .terminal-content {
//             padding: 30px;
//             line-height: 1.8;
//         }

//         .prompt {
//             color: #00ff00;
//             margin-bottom: 10px;
//         }

//         .prompt::before {
//             content: '$ ';
//             color: #00ff00;
//             font-weight: bold;
//         }

//         .command-line {
//             margin: 25px 0;
//             padding-left: 20px;
//             border-left: 3px solid #00ff00;
//         }

//         .label {
//             color: #00ff00;
//             font-weight: bold;
//             text-transform: uppercase;
//             font-size: 11px;
//             letter-spacing: 2px;
//             margin-bottom: 8px;
//             display: block;
//         }

//         .editable-field {
//             background: transparent;
//             border: none;
//             color: #00ff00;
//             font-family: 'Courier New', monospace;
//             width: 100%;
//             padding: 8px 0;
//             outline: none;
//             border-bottom: 1px dashed #003300;
//             transition: all 0.3s;
//         }

//         .editable-field:focus {
//             border-bottom-color: #00ff00;
//             background: rgba(0, 255, 0, 0.05);
//         }

//         textarea.editable-field {
//             resize: vertical;
//             min-height: 150px;
//         }

//         .ascii-art {
//             color: #00ff00;
//             font-size: 10px;
//             text-align: center;
//             margin: 30px 0;
//             opacity: 0.6;
//         }

//         .data-block {
//             background: rgba(0, 255, 0, 0.05);
//             border: 1px solid #003300;
//             padding: 15px;
//             margin: 20px 0;
//             position: relative;
//         }

//         .data-block::before {
//             content: '[DATA]';
//             position: absolute;
//             top: -10px;
//             left: 10px;
//             background: #1a1a1a;
//             padding: 0 10px;
//             color: #00ff00;
//             font-size: 10px;
//         }

//         .stats-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
//             gap: 20px;
//             margin: 25px 0;
//         }

//         .stat-item {
//             text-align: center;
//             padding: 20px;
//             border: 1px solid #003300;
//             position: relative;
//             background: rgba(0, 255, 0, 0.02);
//         }

//         .stat-item::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             height: 2px;
//             background: linear-gradient(90deg, transparent, #00ff00, transparent);
//         }

//         .stat-value {
//             font-size: 32px;
//             color: #00ff00;
//             font-weight: bold;
//             margin-bottom: 5px;
//             text-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
//         }

//         .stat-label {
//             font-size: 11px;
//             color: #00ff00;
//             opacity: 0.7;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//         }

//         .skills-container {
//             margin: 25px 0;
//         }

//         .skill-item {
//             display: flex;
//             align-items: center;
//             margin: 10px 0;
//             padding: 10px;
//             background: rgba(0, 255, 0, 0.02);
//             border-left: 3px solid #00ff00;
//         }

//         .skill-item::before {
//             content: '>';
//             color: #00ff00;
//             margin-right: 15px;
//             font-weight: bold;
//         }

//         .skill-name {
//             color: #00ff00;
//             font-size: 14px;
//         }

//         .download-section {
//             margin: 30px 0;
//             text-align: center;
//         }

//         .terminal-button-download {
//             display: inline-block;
//             padding: 15px 40px;
//             background: transparent;
//             border: 2px solid #00ff00;
//             color: #00ff00;
//             text-decoration: none;
//             font-family: 'Courier New', monospace;
//             font-weight: bold;
//             text-transform: uppercase;
//             letter-spacing: 2px;
//             transition: all 0.3s;
//             cursor: pointer;
//             position: relative;
//             overflow: hidden;
//         }

//         .terminal-button-download::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: -100%;
//             width: 100%;
//             height: 100%;
//             background: rgba(0, 255, 0, 0.2);
//             transition: left 0.3s;
//         }

//         .terminal-button-download:hover::before {
//             left: 100%;
//         }

//         .terminal-button-download:hover {
//             box-shadow: 0 0 20px rgba(0, 255, 0, 0.5);
//             background: rgba(0, 255, 0, 0.1);
//         }

//         .footer-info {
//             margin-top: 40px;
//             padding-top: 20px;
//             border-top: 1px solid #003300;
//             text-align: center;
//         }

//         .contact-line {
//             color: #00ff00;
//             margin: 8px 0;
//             font-size: 13px;
//             opacity: 0.8;
//         }

//         .contact-line::before {
//             content: '>> ';
//             color: #00ff00;
//         }

//         .blink {
//             animation: blink 1s infinite;
//         }

//         @keyframes blink {
//             0%, 50% { opacity: 1; }
//             51%, 100% { opacity: 0; }
//         }

//         .typing-cursor::after {
//             content: '▊';
//             animation: blink 1s infinite;
//         }

//         @media (max-width: 768px) {
//             .terminal-content {
//                 padding: 20px;
//             }

//             .stats-grid {
//                 grid-template-columns: 1fr;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="terminal-container">
//         <div class="terminal-header">
//             <div class="terminal-button close"></div>
//             <div class="terminal-button minimize"></div>
//             <div class="terminal-button maximize"></div>
//             <span class="terminal-title">candidature@terminal:~</span>
//         </div>

//         <div class="terminal-content">
//             <div class="prompt">ssh candidat@recrutement --init</div>
//             <div style="color: #00ff00; margin-bottom: 30px;">Connection established... Initializing profile...</div>

//             <div class="ascii-art">
//     _______________________________________________
//    |  _________________________________________  |
//    | |                                         | |
//    | |  > CANDIDATURE_PROTOCOL v2.0           | |
//    | |  > STATUS: READY_TO_DEPLOY             | |
//    | |_________________________________________| |
//    |_______________________________________________|
//             </div>

//             <div class="command-line">
//                 <span class="label">--name</span>
//                 <input type="text" class="editable-field" value="Jean Dupont" placeholder="Votre nom">
//             </div>

//             <div class="command-line">
//                 <span class="label">--poste</span>
//                 <input type="text" class="editable-field" value="Développeur Full Stack" placeholder="Poste visé">
//             </div>

//             <div class="command-line">
//                 <span class="label">--entreprise</span>
//                 <input type="text" class="editable-field" value="Tech Corp" placeholder="Nom de l'entreprise">
//             </div>

//             <div class="data-block">
//                 <span class="label">--message</span>
//                 <textarea class="editable-field" placeholder="Votre message de motivation...">Bonjour,

// J'initie cette connexion pour soumettre ma candidature au poste de [Poste] au sein de [Entreprise].

// Système d'expérience: [X] années dans [domaine]
// Protocole de compétences: Optimisé et opérationnel
// Status de disponibilité: Immédiate

// Mon parcours m'a permis de développer une architecture de compétences solide, avec des déploiements réussis sur des projets critiques. Mon approche analytique et ma capacité d'adaptation rapide font de moi un candidat optimal pour votre écosystème.

// Prêt pour intégration et contribution immédiate à vos objectifs.</textarea>
//             </div>

//             <div class="prompt">cat performance_metrics.json</div>

//             <div class="stats-grid">
//                 <div class="stat-item">
//                     <div class="stat-value" contenteditable="true">[X]</div>
//                     <div class="stat-label">Projets</div>
//                 </div>
//                 <div class="stat-item">
//                     <div class="stat-value" contenteditable="true">[X%]</div>
//                     <div class="stat-label">Succès Rate</div>
//                 </div>
//                 <div class="stat-item">
//                     <div class="stat-value" contenteditable="true">[X]</div>
//                     <div class="stat-label">Team Size</div>
//                 </div>
//             </div>

//             <div class="prompt">ls -la /skills/</div>

//             <div class="skills-container">
//                 <div class="skill-item">
//                     <span class="skill-name" contenteditable="true">Compétence_technique_1.exe</span>
//                 </div>
//                 <div class="skill-item">
//                     <span class="skill-name" contenteditable="true">Compétence_technique_2.dll</span>
//                 </div>
//                 <div class="skill-item">
//                     <span class="skill-name" contenteditable="true">Soft_skill_1.sys</span>
//                 </div>
//                 <div class="skill-item">
//                     <span class="skill-name" contenteditable="true">Soft_skill_2.cfg</span>
//                 </div>
//             </div>

//             <div class="prompt">wget curriculum_vitae.pdf --download</div>

//             <div class="download-section">
//                 <button class="terminal-button-download" onclick="alert('Redirection vers votre CV')">
//                     [ TÉLÉCHARGER CV COMPLET ]
//                 </button>
//             </div>

//             <div class="prompt">echo $CONTACT_INFO</div>

//             <div class="footer-info">
//                 <div class="contact-line" contenteditable="true">EMAIL: contact@example.com</div>
//                 <div class="contact-line" contenteditable="true">PHONE: +33 6 12 34 56 78</div>
//                 <div class="contact-line" contenteditable="true">LINKEDIN: /in/jeandupont</div>
//                 <div class="contact-line" contenteditable="true">GITHUB: @jeandupont</div>
//             </div>

//             <div style="margin-top: 40px; color: #00ff00; opacity: 0.5; text-align: center;">
//                 <span class="typing-cursor">Awaiting response...</span>
//             </div>
//         </div>
//     </div>
// </body>
// </html>
