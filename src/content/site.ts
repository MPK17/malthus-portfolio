export type Locale = 'fr' | 'en';

export const content = {
 fr: {
  nav: [{label:'Accueil',href:'#home'},{label:'À propos',href:'#about'},{label:'Expériences',href:'#experience'},{label:'Expertises',href:'#expertise'},{label:'Projets',href:'#projects'},{label:'Formation',href:'#education'},{label:'Contact',href:'#contact'}],
  eyebrow:'ADMINISTRATION SYSTÈMES · PRODUCTION IT · GESTION DE TRANSITION',
  headline:'Relier la technique,
la production
et le pilotage
des services IT.',
  intro:'Administrateur Systèmes & Réseaux orienté cybersécurité et DevOps, avec une expérience en production informatique, coordination technique et gestion de transition. Je contribue à des environnements IT fiables, structurés et orientés qualité de service.',
  cta:'Découvrir mon parcours', cv:'Télécharger mon CV', available:'Ouvert aux opportunités professionnelles', location:'France · Mobilité internationale',
  aboutTitle:'Un profil entre expertise technique et pilotage opérationnel.',
  aboutText:'Mon parcours s’articule autour de l’administration des systèmes, des infrastructures et de la production informatique. Chez Norsys, j’ai administré un parc d’environ 120 utilisateurs, travaillé sur des environnements Linux et Windows, déployé des conteneurs Docker orchestrés avec Rancher et contribué à la migration d’applications vers une infrastructure DevOps.\n\nDepuis octobre 2025, chez Capgemini, j’interviens sur la production IT et l’ordonnancement VTOM. J’assure également la responsabilité de la transition du périmètre Altima vers MAIF : reprise des activités, intégration des outils et processus, coordination des parties prenantes, transfert de connaissances et sécurisation de la continuité opérationnelle.\n\nJe souhaite continuer à développer cette double dimension technique et opérationnelle, avec un intérêt particulier pour le pilotage des services IT, la gestion de projets et l’amélioration continue.',
  pillars:[{n:'01',title:'Infrastructure & systèmes',text:'Administration Linux et Windows Server, gestion de parc, sécurité des systèmes et environnements conteneurisés.'},{n:'02',title:'Production & exploitation IT',text:'Ordonnancement VTOM, suivi du plan de production, qualification des incidents et continuité de service.'},{n:'03',title:'Transition & coordination',text:'Reprise de périmètre, transfert de connaissances, coordination des parties prenantes et suivi opérationnel.'}],
  experienceTitle:'Expériences professionnelles', experienceSub:'De l’administration des infrastructures au pilotage de transition et à la production IT.',
  experiences:[
   {company:'Capgemini',role:'Administrateur Systèmes & Ordonnanceur VTOM | Responsable Transition',period:'Depuis octobre 2025',place:'Niort, France',summary:'Intervention en production informatique et responsabilité de la transition du périmètre Altima → MAIF, de la reprise des activités à la coordination des équipes et à la continuité opérationnelle.',bullets:['Pilotage de bout en bout de la reprise du périmètre Altima → MAIF et intégration des outils et processus existants.','Coordination des parties prenantes client et techniques, transfert de connaissances et formation des équipes MAIF.','Gestion du plan de production IT : suivi quotidien, priorisation des activités et respect des engagements de service.','Analyse et résolution des incidents de production N2 : diagnostic, qualification des anomalies et escalade.','Mise à jour des procédures d’exploitation, supports de suivi et outils de reporting.','Administration et exploitation de GLPI, Assist, VTOM, GoAnywhere, NetBackup, MobaXterm et mRemote.'],tools:['VTOM','GLPI','Assist','GoAnywhere','NetBackup','MobaXterm','mRemote','Production IT','Transition management']},
   {company:'Norsys',role:'Administrateur Systèmes & Réseaux',period:'Janvier 2024 – septembre 2025',place:'Rhône-Alpes, France',summary:'Gestion d’un parc informatique d’environ 120 utilisateurs et administration d’environnements systèmes, avec des contributions en DevOps, automatisation et migration applicative.',bullets:['Installation, configuration, maintenance et support des postes, serveurs et périphériques pour environ 120 utilisateurs.','Administration Linux (Ubuntu, CentOS) et Windows Server, gestion des comptes et surveillance des services critiques.','Supervision et sécurisation des systèmes d’information, gestion du stockage et prolongation de la durée de vie du matériel.','Déploiement et gestion de conteneurs Docker orchestrés avec Rancher.','Support technique N2/N3, résolution d’incidents complexes et documentation des procédures.','Pilotage de la migration d’applications internes vers l’infrastructure DevOps Factory v3, en coordination avec les équipes systèmes, réseaux et développement.','Rédaction de user stories, suivi des tâches dans Jira, participation aux sprints et réunions de suivi.'],tools:['Ubuntu','CentOS','Windows Server','Docker','Rancher','Ansible','GitLab CI/CD','SonarCloud','Nagios','Jira','Snipe-IT']},
   {company:'Bocom',role:'Stagiaire informatique',period:'Juillet – septembre 2023',place:'Douala, Cameroun',summary:'Stage en environnement informatique.',bullets:['Expérience de stage en entreprise — détails des missions à compléter si tu souhaites les faire figurer sur le site.'],tools:['Informatique']}
  ],
  expertiseTitle:'Compétences & environnements', expertiseSub:'Les compétences techniques et opérationnelles présentées dans mon parcours professionnel.',
  skills:[
   {title:'Systèmes & infrastructure',items:['Linux · Ubuntu · CentOS','Windows Server','Administration systèmes','Gestion de parc informatique']},
   {title:'Production & services IT',items:['Ordonnancement VTOM','Gestion des incidents N2/N3','Suivi du plan de production','GLPI · Assist · GoAnywhere · NetBackup']},
   {title:'DevOps & automatisation',items:['Docker · Rancher','Ansible','GitLab CI/CD','SonarCloud']},
   {title:'Sécurité, outils & scripting',items:['Pare-feu · IDS/IPS · chiffrement','Contrôle des accès','Python · Bash · PowerShell','Jira · Notion · Snipe-IT · Nagios']}
  ],
  projectsTitle:'Projets & laboratoire', projectsSub:'Des pistes de démonstration et études de cas à développer. Les éléments ci-dessous ne sont pas présentés comme des réalisations déjà terminées.',
  projects:[
   {num:'01',title:'Supervision d’une infrastructure',status:'Projet personnel à réaliser',desc:'Construire un laboratoire de supervision pour suivre la disponibilité, les ressources et les alertes d’un parc de serveurs.',stack:['Prometheus','Grafana','Linux'],outcome:'Livrables visés : architecture, tableaux de bord, règles d’alerte et documentation.'},
   {num:'02',title:'Automatisation des opérations',status:'Projet personnel à réaliser',desc:'Standardiser le déploiement et la configuration de serveurs Linux à l’aide de playbooks réutilisables.',stack:['Ansible','Linux','Git'],outcome:'Livrables visés : inventaire, rôles Ansible, contrôles et procédure de reprise.'},
   {num:'03',title:'Démonstrateur de gestion des services IT',status:'Projet personnel à réaliser',desc:'Créer un environnement de démonstration pour suivre incidents, demandes, priorités et indicateurs de service.',stack:['GLPI','ITSM','Reporting'],outcome:'Livrables visés : workflow de tickets, catalogue de services et tableau de bord.'},
   {num:'04',title:'Pilotage d’une transition IT',status:'Étude de cas à documenter',desc:'Formaliser une méthodologie de transition : périmètre, reprise des activités, parties prenantes, transfert de connaissances et continuité de service.',stack:['Transition management','RACI','KPI'],outcome:'Étude de cas inspirée des compétences mobilisées lors de la transition Altima → MAIF, sans publier d’informations confidentielles.'}
  ],
  educationTitle:'Formation & certifications', educationSub:'Formation en informatique, cybersécurité, Cloud et systèmes, complétée par des certifications professionnelles.',
  education:[
   {name:'Mastère — Cybersécurité, Cloud, Systèmes & Réseaux',org:'ESTIAM · Lyon, France',detail:'2023 – 2025 · Mémoire soutenu en juillet 2025'},
   {name:'Bachelor — Cybersécurité, Cloud, Systèmes & Réseaux',org:'ESTIAM · Lyon, France',detail:'2022 – 2023'},
   {name:'Cycle préparatoire intégré en informatique',org:'ESPRIT · Tunis, Tunisie',detail:'2019 – 2022'},
   {name:'Cisco CCNA',org:'Cisco',detail:'2022'},
   {name:'Cisco Endpoint Security',org:'Cisco',detail:'Sécurité des terminaux'},
   {name:'Professional Scrum Product Owner I (PSPO I)',org:'Scrum.org',detail:'Certification Product Owner'},
   {name:'Learning AI Through Visualization',org:'Columbia University',detail:'Formation en intelligence artificielle'}
  ],
  contactTitle:'Échangeons sur vos projets.', contactText:'Vous souhaitez échanger autour d’un projet d’infrastructure, de production IT, de gestion de transition ou de transformation des systèmes d’information ? Je serai heureux d’en discuter.', emailLabel:'E-mail', linkedinLabel:'LinkedIn', githubLabel:'GitHub', cvNote:'CV disponibles en français et en anglais.', footer:'Infrastructure · Production · Transition IT',
  projectCta:'Fiche projet à venir', contactButton:'Me contacter', top:'Retour en haut'
 },
 en: {
  nav: [{label:'Home',href:'#home'},{label:'About',href:'#about'},{label:'Experience',href:'#experience'},{label:'Expertise',href:'#expertise'},{label:'Projects',href:'#projects'},{label:'Education',href:'#education'},{label:'Contact',href:'#contact'}],
  eyebrow:'SYSTEMS ADMINISTRATION · IT PRODUCTION · TRANSITION MANAGEMENT',
  headline:'Bringing together
technology,
IT production
and service delivery.',
  intro:'Systems & Network Administrator with a cybersecurity and DevOps focus, experienced in IT production, technical coordination and transition management. I contribute to reliable, structured IT environments with a strong focus on service quality.',
  cta:'Explore my background', cv:'Download my CV', available:'Open to professional opportunities', location:'France · International mobility',
  aboutTitle:'Bridging technical expertise and operational leadership.',
  aboutText:'My background is built around systems administration, infrastructure and IT production. At Norsys, I managed an IT estate of approximately 120 users, worked with Linux and Windows environments, deployed Docker containers orchestrated with Rancher and contributed to application migration to a DevOps infrastructure.\n\nSince October 2025 at Capgemini, I have been working in IT production and VTOM workload scheduling. I also lead the transition of the Altima → MAIF scope, covering activity takeover, integration of tools and processes, stakeholder coordination, knowledge transfer and operational service continuity.\n\nI aim to keep developing this combination of technical and operational capabilities, with a particular interest in IT service delivery, project management and continuous improvement.',
  pillars:[{n:'01',title:'Infrastructure & systems',text:'Linux and Windows Server administration, IT asset management, systems security and containerised environments.'},{n:'02',title:'IT production & operations',text:'VTOM workload scheduling, production plan monitoring, incident qualification and service continuity.'},{n:'03',title:'Transition & coordination',text:'Scope takeover, knowledge transfer, stakeholder coordination and operational follow-up.'}],
  experienceTitle:'Professional experience', experienceSub:'From infrastructure administration to transition leadership and IT production.',
  experiences:[
   {company:'Capgemini',role:'Systems Administrator & VTOM Job Scheduler | Transition Lead',period:'October 2025 – Present',place:'Niort, France',summary:'Working in IT production and leading the Altima → MAIF scope transition, from activity takeover to team coordination and operational continuity.',bullets:['Led the end-to-end takeover of the Altima → MAIF scope and integration of existing tools and processes.','Coordinated client and technical stakeholders, delivered knowledge transfer and trained MAIF teams.','Managed the IT production plan through daily monitoring, activity prioritisation and service-level commitment tracking.','Analysed and resolved Level 2 production incidents through diagnosis, anomaly qualification and escalation.','Maintained operating procedures, tracking materials and reporting tools.','Administered and operated GLPI, Assist, VTOM, GoAnywhere, NetBackup, MobaXterm and mRemote.'],tools:['VTOM','GLPI','Assist','GoAnywhere','NetBackup','MobaXterm','mRemote','IT Production','Transition Management']},
   {company:'Norsys',role:'Systems & Network Administrator',period:'January 2024 – September 2025',place:'Rhône-Alpes, France',summary:'Managed an IT estate of approximately 120 users and administered systems environments, contributing to DevOps, automation and application migration initiatives.',bullets:['Installed, configured, maintained and supported workstations, servers and peripherals for approximately 120 users.','Administered Linux (Ubuntu, CentOS) and Windows Server systems, managed accounts and monitored critical services.','Monitored and secured information systems, managed storage and extended hardware lifecycle.','Deployed and managed Docker containers orchestrated with Rancher.','Provided Level 2/3 technical support, resolved complex incidents and documented procedures.','Led internal application migration to the Factory v3 DevOps infrastructure, coordinating systems, network and development teams.','Wrote user stories, tracked tasks in Jira, participated in Agile sprints and project follow-up meetings.'],tools:['Ubuntu','CentOS','Windows Server','Docker','Rancher','Ansible','GitLab CI/CD','SonarCloud','Nagios','Jira','Snipe-IT']},
   {company:'Bocom',role:'IT Intern',period:'July – September 2023',place:'Douala, Cameroon',summary:'Internship in a professional IT environment.',bullets:['Professional internship experience — specific responsibilities can be added if you would like them displayed.'],tools:['IT']}
  ],
  expertiseTitle:'Skills & environments', expertiseSub:'Technical and operational capabilities reflected in my professional experience.',
  skills:[
   {title:'Systems & infrastructure',items:['Linux · Ubuntu · CentOS','Windows Server','Systems administration','IT asset management']},
   {title:'IT production & services',items:['VTOM workload scheduling','Level 2/3 incident management','Production plan monitoring','GLPI · Assist · GoAnywhere · NetBackup']},
   {title:'DevOps & automation',items:['Docker · Rancher','Ansible','GitLab CI/CD','SonarCloud']},
   {title:'Security, tools & scripting',items:['Firewall · IDS/IPS · encryption','Access control','Python · Bash · PowerShell','Jira · Notion · Snipe-IT · Nagios']}
  ],
  projectsTitle:'Projects & lab', projectsSub:'Proposed demonstrations and case studies to be developed. These items are not presented as completed projects.',
  projects:[
   {num:'01',title:'Infrastructure monitoring',status:'Planned personal project',desc:'Build a monitoring lab to track server availability, resource usage and infrastructure alerts.',stack:['Prometheus','Grafana','Linux'],outcome:'Planned deliverables: architecture, dashboards, alert rules and documentation.'},
   {num:'02',title:'IT operations automation',status:'Planned personal project',desc:'Standardise Linux server deployment and configuration with reusable playbooks.',stack:['Ansible','Linux','Git'],outcome:'Planned deliverables: inventory, Ansible roles, validation checks and recovery procedure.'},
   {num:'03',title:'IT service management demonstrator',status:'Planned personal project',desc:'Create a demo environment to track incidents, service requests, priorities and service indicators.',stack:['GLPI','ITSM','Reporting'],outcome:'Planned deliverables: ticket workflow, service catalogue and dashboard.'},
   {num:'04',title:'IT transition management',status:'Case study to document',desc:'Document a transition methodology covering scope, activity takeover, stakeholders, knowledge transfer and service continuity.',stack:['Transition management','RACI','KPIs'],outcome:'A case study based on capabilities used during the Altima → MAIF transition, without disclosing confidential information.'}
  ],
  educationTitle:'Education & certifications', educationSub:'Education in IT, cybersecurity, Cloud and systems, complemented by professional certifications.',
  education:[
   {name:'Master’s — Cybersecurity, Cloud, Systems & Networks',org:'ESTIAM · Lyon, France',detail:'2023 – 2025 · Thesis defended in July 2025'},
   {name:'Bachelor’s — Cybersecurity, Cloud, Systems & Networks',org:'ESTIAM · Lyon, France',detail:'2022 – 2023'},
   {name:'Integrated Preparatory Cycle in Computer Science',org:'ESPRIT · Tunis, Tunisia',detail:'2019 – 2022'},
   {name:'Cisco CCNA',org:'Cisco',detail:'2022'},
   {name:'Cisco Endpoint Security',org:'Cisco',detail:'Endpoint security'},
   {name:'Professional Scrum Product Owner I (PSPO I)',org:'Scrum.org',detail:'Product Owner certification'},
   {name:'Learning AI Through Visualization',org:'Columbia University',detail:'Artificial intelligence course'}
  ],
  contactTitle:'Let’s discuss your projects.', contactText:'Interested in discussing an infrastructure, IT production, transition management or information systems transformation project? I would be glad to connect.', emailLabel:'Email', linkedinLabel:'LinkedIn', githubLabel:'GitHub', cvNote:'CVs available in French and English.', footer:'Infrastructure · Production · IT Transition',
  projectCta:'Project details coming soon', contactButton:'Get in touch', top:'Back to top'
 }
} as const;
