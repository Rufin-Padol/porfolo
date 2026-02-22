import {
  Component, signal, AfterViewInit,
  ViewChild, ElementRef, OnDestroy,
} from '@angular/core';

interface Metric  { value: string; label: string; color?: string; }
interface Impact  { value: string; text: string; color?: string; }
interface Project {
  id: number;
  name: string;
  tagline: string;
  category: string;
  catIcon: string;
  catBadge: string;
  year: string;
  duration: string;
  status: string;
  statusBadge: string;
  statusDot: string;
  images: string[];
  siteUrl?: string;
  challenge: string;
  solution: string;
  metrics: Metric[];
  stack: string[];
  features: string[];
  architecture: string[];
  impact: Impact[];
  liveUrl?: string;
  liveLabel?: string;
  demoUrl?: string;
  accentBar: string;
  cardBorder: string;
}

interface Particle {
  x:number;y:number;vx:number;vy:number;
  r:number;color:string;alpha:number;life:number;maxLife:number;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
})
export class Projects implements AfterViewInit, OnDestroy {

  @ViewChild('projCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  show = signal(false);
  selectedProject = signal<number | null>(null);

  toggleProject(id: number) {
    this.selectedProject.update(cur => cur === id ? null : id);
  }

  // ─── Slide state — Signal<Record<id, index>> ────────────────────
  slideState = signal<Record<number, number>>({});

  getSlideIndex(id: number): number {
    return this.slideState()[id] ?? 0;
  }

  nextSlide(id: number, total: number, e: Event): void {
    e.stopPropagation();
    const cur = this.slideState()[id] ?? 0;
    this.slideState.update(s => ({ ...s, [id]: (cur + 1) % total }));
  }

  prevSlide(id: number, total: number, e: Event): void {
    e.stopPropagation();
    const cur = this.slideState()[id] ?? 0;
    this.slideState.update(s => ({ ...s, [id]: (cur - 1 + total) % total }));
  }

  setSlide(id: number, index: number, e: Event): void {
    e.stopPropagation();
    this.slideState.update(s => ({ ...s, [id]: index }));
  }

  // ─────────────────────────────────────────────
  // PROJECTS DATA
  // ─────────────────────────────────────────────
  projects = signal<Project[]>([

    // ══════════════════════════════════════════
    // 1 — SANI
    // ══════════════════════════════════════════
    {
      id: 1,
      name: 'SANI — Système Hospitalier Intégré',
      tagline: 'La digitalisation complète d\'un hôpital, du premier clic au dernier rapport.',
      category: 'Application Web · Santé',
      catIcon: '⚕',
      catBadge: 'text-blue-300 bg-blue-500/10 border border-blue-500/20',
      year: '2025',
      duration: '5 mois',
      status: 'DÉPLOYÉ · Production locale',
      statusBadge: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      statusDot: 'bg-emerald-400',
      images: [
        'assets/projects/sani-1.png',
        'assets/projects/sani-2.png',
        'assets/projects/sani-3.png',
      ],
      challenge:
        'Les hôpitaux camerounais gèrent tout sur papier. Résultats : dossiers perdus, médicaments périmés non détectés, facturation erronée. Chaque erreur, c\'est une vie en danger. Et convaincre des médecins occupés de partager leurs processus... c\'est un combat à part entière.',
      solution:
        'SANI digitalise l\'intégralité du parcours patient : admission, consultation, pharmacie, laboratoire, facturation, statistiques. Déployé en local dans chaque centre de santé, sans dépendance internet.',
      metrics: [
        { value: '7',    label: 'Modules',        color: 'text-blue-400' },
        { value: '100%', label: 'Parcours patient', color: 'text-emerald-400' },
        { value: '0',    label: 'Papier restant',  color: 'text-cyan-400' },
        { value: '∞',    label: 'Vies concernées', color: 'text-violet-400' },
      ],
      stack: ['Spring Boot', 'Angular 18', 'MySQL', 'Docker', 'Nginx', 'Spring Security', 'JWT', 'UML', 'Adobe XD', 'JUnit', 'Mockito'],
      features: [
        'Gestion complète du parcours patient : admission → sortie',
        'Dossier médical électronique avec historique complet',
        'Système de facturation automatisé avec gestion assurances',
        'Gestion des stocks pharmaceutiques avec alertes de rupture',
        'Module laboratoire — résultats en temps réel',
        'Système de rendez-vous et planning médecins',
        'Dashboard analytique avec KPIs en temps réel',
        'Déploiement local — fonctionne sans internet',
      ],
      architecture: [
        'Architecture REST API sécurisée — Spring Security + JWT',
        'Modélisation UML complète : Use Case, Séquence, Classes, Déploiement',
        'Frontend Angular 18 avec state management custom (Signals)',
        'Containerisation Docker — orchestration multi-services',
        'Base de données MySQL optimisée avec indexation avancée',
        'Reverse proxy Nginx pour performance et sécurité',
        'Tests unitaires et d\'intégration : JUnit + Mockito',
        'Maquettage Adobe XD — validé avec utilisateurs réels',
      ],
      impact: [
        { value: '7 modules', text: 'Couvrant l\'intégralité des opérations hospitalières', color: 'text-blue-400' },
        { value: 'Mention Excellent', text: 'Soutenance BTS — meilleure note du groupe', color: 'text-amber-400' },
        { value: 'Déployé localement', text: 'Utilisé dans de vrais centres de santé au Cameroun', color: 'text-emerald-400' },
      ],
      demoUrl: 'https://www.getsmarter-group.com/',
      liveLabel: 'Voir le projet',
      accentBar: 'bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-300',
      cardBorder: 'border-blue-500/15 hover:border-blue-500/35',
    },

    // ══════════════════════════════════════════
    // 2 — SOUPLE MONEY
    // ══════════════════════════════════════════
    {
      id: 2,
      name: 'SoupleMoney — Transfert Afrique ↔ Russie',
      tagline: 'Convertir des visiteurs en clients. Rendre la confiance visible avant même le premier transfert.',
      category: 'Site Web · Fintech',
      catIcon: '⇄',
      catBadge: 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/20',
      year: '2025',
      duration: '2 semaines',
      status: 'EN LIGNE',
      statusBadge: 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20',
      statusDot: 'bg-cyan-400',
      images: ['assets/projects/souplemoney.png'],
      siteUrl: 'https://souplemoney.com',
      challenge:
        'Envoyer de l\'argent de l\'Afrique vers la Russie inspire peu confiance. Le process existant ? Contacter via WhatsApp, attendre, payer — sans garantie visible. L\'entreprise perdait des clients à cause d\'un manque de transparence, pas d\'un manque de service.',
      solution:
        'Un site vitrine qui rassure : taux en temps réel, convertisseur intégré, services expliqués clairement. La mission = transformer le doute en confiance avant le premier contact. Prochain chantier : application mobile + transfert directement intégré au site.',
      metrics: [
        { value: '2 sem', label: 'Livraison',      color: 'text-emerald-400' },
        { value: '100%', label: 'En ligne · AWS',  color: 'text-cyan-400' },
        { value: '+∞',   label: 'Prospects → clients', color: 'text-violet-400' },
      ],
      stack: ['Angular', 'AWS EC2', 'TypeScript', 'Tailwind CSS', 'Adobe XD'],
      features: [
        'Convertisseur de devises en temps réel (XAF / RUB / EUR)',
        'Présentation claire des services et frais',
        'Appel à l\'action direct — redirection WhatsApp optimisée',
        'Témoignages clients pour rassurer les nouveaux visiteurs',
        'Design mobile-first — majorité des utilisateurs sur téléphone',
        'Optimisation SEO pour visibilité sur les recherches ciblées',
      ],
      architecture: [
        'Angular SPA — Single Page Application ultra-rapide',
        'Déployé sur AWS EC2 — disponibilité 24h/24',
        'Pipeline CI/CD simple pour déploiements rapides',
        'Design system cohérent — confiance visuelle dès le premier pixel',
      ],
      impact: [
        { value: 'En ligne 24/7', text: 'Accessible depuis l\'Afrique et la Russie', color: 'text-cyan-400' },
        { value: 'Crédibilité', text: 'Professionnalise l\'image de l\'entreprise', color: 'text-emerald-400' },
        { value: 'App mobile à venir', text: 'Transferts directs intégrés en cours de dev', color: 'text-violet-400' },
      ],
      liveUrl: 'https://souple-money.com/',
      liveLabel: '↗ Voir le site live',
      accentBar: 'bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300',
      cardBorder: 'border-emerald-500/15 hover:border-emerald-500/35',
    },

    // ══════════════════════════════════════════
    // 3 — LYCÉE MBANGA — EMPLOIS DU TEMPS
    // ══════════════════════════════════════════
    {
      id: 3,
      name: 'EduScheduler — Emplois du Temps Lycée Mbanga',
      tagline: 'Fini les tableaux Excel. Place à l\'automatisation intelligente.',
      category: 'Application Web · Éducation',
      catIcon: '📆',
      catBadge: 'text-amber-300 bg-amber-500/10 border border-amber-500/20',
      year: '2025',
      duration: '3 mois',
      status: 'EN PRODUCTION',
      statusBadge: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      statusDot: 'bg-emerald-400',
      images: [
        'assets/projects/mbanga-1.png',
        'assets/projects/mbanga-2.png',
      ],
      challenge:
        'Créer un emploi du temps scolaire sans conflits (professeur en double, salle occupée, matière déjà placée) prenait plusieurs jours de travail manuel dans Excel. Les erreurs étaient fréquentes, coûteuses, et parfois découvertes le jour de la rentrée.',
      solution:
        'Un algorithme de résolution de contraintes qui génère automatiquement des emplois du temps valides en quelques clics. Export PDF direct, interface drag & drop pour ajustements, envoi automatique à chaque professeur.',
      metrics: [
        { value: '30+', label: 'Classes',      color: 'text-amber-400' },
        { value: '50+', label: 'Enseignants',  color: 'text-cyan-400' },
        { value: '20+', label: 'Matières',     color: 'text-violet-400' },
        { value: '90%', label: 'Gain de temps', color: 'text-emerald-400' },
        { value: '0%',  label: 'Erreurs',      color: 'text-emerald-400' },
        { value: '25+', label: 'Salles',       color: 'text-blue-400' },
      ],
      stack: ['Spring Boot', 'Angular', 'MySQL', 'Apache POI', 'PDF Generator', 'Docker', 'UML'],
      features: [
        'Génération automatique avec contraintes multiples simultanées',
        'Interface drag & drop pour ajustements manuels post-génération',
        'Détection intelligente des conflits en temps réel',
        'Export PDF — format conforme aux normes scolaires camerounaises',
        'Vue par classe, par professeur ou par salle',
        'Envoi automatique de l\'emploi du temps à chaque professeur',
        'Historique des modifications avec rollback',
        'Notifications push pour changements de planning',
      ],
      architecture: [
        'Algorithme de résolution de contraintes personnalisé (backtracking optimisé)',
        'Backend Spring Boot avec logique métier complexe',
        'Génération de documents avec Apache POI (Excel) + PDF',
        'Optimisation des requêtes SQL pour gestion de grandes données',
        'Architecture modulaire — extensible pour d\'autres lycées',
      ],
      impact: [
        { value: '90% de temps économisé', text: 'Ce qui prenait des jours se fait en minutes', color: 'text-amber-400' },
        { value: '0 erreur depuis déploiement', text: 'Zéro conflit de planning détecté en production', color: 'text-emerald-400' },
        { value: '80+ utilisateurs actifs', text: 'Enseignants et administration du lycée', color: 'text-cyan-400' },
      ],
      demoUrl: 'https://www.mbemnova.com/',
      liveLabel: 'Voir démo',
      accentBar: 'bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300',
      cardBorder: 'border-amber-500/15 hover:border-amber-500/35',
    },

    // ══════════════════════════════════════════
    // 4 — SHAKSMAX
    // ══════════════════════════════════════════
    {
      id: 4,
      name: "ShaksMax — Institut Supérieur d'Excellence",
      tagline: 'L\'université N°1 en restauration et hôtellerie à Ebolowa. Une présence digitale à la hauteur.',
      category: 'Site Web · Éducation',
      catIcon: '🎓',
      catBadge: 'text-violet-300 bg-violet-500/10 border border-violet-500/20',
      year: '2025',
      duration: '3 semaines',
      status: 'EN LIGNE',
      statusBadge: 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20',
      statusDot: 'bg-cyan-400',
      images: ['assets/projects/shaksmax.png'],
      siteUrl: 'https://shaksmax.com',
      challenge:
        'Un établissement d\'excellence sans présence digitale digne de ce nom. Les futurs étudiants cherchent sur Google, ne trouvent rien, et se tournent vers des concurrents. L\'image de ShaksMax ne reflétait pas son niveau réel.',
      solution:
        'Un site vitrine moderne, professionnel et convaincant qui met en valeur les formations, les installations et la réputation de l\'établissement. Chaque section conçue pour convertir un visiteur curieux en candidat potentiel.',
      metrics: [
        { value: '100%', label: 'Mobile-first',   color: 'text-violet-400' },
        { value: 'A+',   label: 'Score perf.',    color: 'text-emerald-400' },
        { value: '3 sem',label: 'Livré en',       color: 'text-cyan-400' },
      ],
      stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Adobe XD', 'SEO Optimisation'],
      features: [
        'Présentation des filières avec programme détaillé',
        'Galerie photos des installations et événements',
        'Formulaire d\'inscription en ligne',
        'Section témoignages d\'anciens étudiants',
        'Optimisation SEO locale — visible sur Google Ebolowa',
        'Design système conforme à l\'identité visuelle de l\'école',
      ],
      architecture: [
        'Angular SPA optimisée pour SEO avec Server-Side Rendering',
        'Design system custom — cohérence visuelle totale',
        'Images optimisées — chargement < 1.5s sur mobile 3G',
        'Déploiement sur hébergement Cameroun — latence minimale',
      ],
      impact: [
        { value: 'Visibilité Google', text: 'Référencement local pour "université Ebolowa"', color: 'text-violet-400' },
        { value: 'Image professionnelle', text: 'Digne du statut N°1 en hôtellerie', color: 'text-amber-400' },
        { value: 'Inscriptions digitales', text: 'Fini les déplacements juste pour s\'informer', color: 'text-emerald-400' },
      ],
      liveUrl: 'https://shaksmax.com',
      liveLabel: '↗ Voir le site',
      accentBar: 'bg-gradient-to-r from-violet-600 via-violet-400 to-purple-300',
      cardBorder: 'border-violet-500/15 hover:border-violet-500/35',
    },

    // ══════════════════════════════════════════
    // 5 — BOJONGO PHOTO — CARTES SCOLAIRES
    // ══════════════════════════════════════════
    {
      id: 5,
      name: 'BojongoCarte — Cartes Scolaires Auto · Flutter',
      tagline: 'Chaque élève mérite une carte d\'examen digne. Sans photographe. Sans designer. Sans attente.',
      category: 'App Mobile · Éducation',
      catIcon: '📱',
      catBadge: 'text-pink-300 bg-pink-500/10 border border-pink-500/20',
      year: '2025',
      duration: '2 semaines',
      status: 'DÉPLOYÉ · En usage',
      statusBadge: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      statusDot: 'bg-emerald-400',
      images: [
        'assets/projects/bojongo-1.png',
        'assets/projects/bojongo-2.png',
      ],
      challenge:
        'Pour chaque session d\'examens, le lycée de Bojongo payait un photographe pour les photos, un designer pour les retouches et la mise en forme des cartes 4×4. Processus long, coûteux, et source d\'erreurs pour des centaines d\'élèves. Et si le téléphone de l\'enseignant suffisait ?',
      solution:
        'Une application Flutter qui importe les données depuis Excel (10 000+ élèves), permet à n\'importe quel enseignant de sélectionner une classe, prendre la photo directement avec le téléphone, et génère automatiquement un document PDF de toutes les cartes 4×4 — prêt à imprimer et ajouter au dossier d\'examen.',
      metrics: [
        { value: '10K+', label: 'Élèves gérés',   color: 'text-pink-400' },
        { value: '2 sem',label: 'Développé en',   color: 'text-cyan-400' },
        { value: '0€',   label: 'Photographe',    color: 'text-emerald-400' },
        { value: '4×4',  label: 'Format examen',  color: 'text-amber-400' },
      ],
      stack: ['Flutter', 'Dart', 'PDF Generation', 'Excel Import', 'Camera API', 'SQLite'],
      features: [
        'Import données élèves depuis fichier Excel (jusqu\'à 10 000+)',
        'Sélection de classe et d\'élève avec recherche rapide',
        'Capture photo directement depuis l\'appareil photo du téléphone',
        'Génération automatique des cartes scolaires au format 4×4',
        'Export PDF regroupant toutes les cartes d\'une classe',
        'Conformité exacte aux normes officielles des dossiers d\'examen',
        'Fonctionne hors ligne — pas besoin d\'internet',
        'Interface simple — utilisable par tout enseignant sans formation',
      ],
      architecture: [
        'Flutter multiplateforme — Android principal, iOS ready',
        'Import Excel via bibliothèque Dart native',
        'Génération PDF avec mise en page automatique 4×4',
        'Camera API native pour capture haute qualité',
        'SQLite local — données sécurisées sans cloud obligatoire',
      ],
      impact: [
        { value: 'Coût réduit à 0', text: 'Plus besoin de photographe ni de designer externe', color: 'text-emerald-400' },
        { value: 'Déployé et utilisé', text: 'En usage réel au Lycée de Bojongo, Bonabéri', color: 'text-pink-400' },
        { value: '2 semaines', text: 'De l\'idée à la production — urgence maîtrisée', color: 'text-amber-400' },
      ],
      accentBar: 'bg-gradient-to-r from-pink-600 via-pink-400 to-rose-300',
      cardBorder: 'border-pink-500/15 hover:border-pink-500/35',
    },

    // ══════════════════════════════════════════
    // 6 — CAMPUS CONNECT
    // ══════════════════════════════════════════
    {
      id: 6,
      name: 'Campus Connect — Réseau Étudiant National',
      tagline: 'Les étudiants du même examen, enfin connectés. Collaboration sans frontières de campus.',
      category: 'Full-Stack · Social · IA',
      catIcon: '🌐',
      catBadge: 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/20',
      year: '2026',
      duration: 'En cours',
      status: 'EN DÉVELOPPEMENT',
      statusBadge: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      statusDot: 'bg-amber-400',
      images: [
        'assets/projects/campus-1.png',
        'assets/projects/campus-2.png',
      ],
      challenge:
        'Les étudiants camerounais qui passent les mêmes examens sont isolés dans des campus différents. Résultat : groupes WhatsApp surchargés, partage d\'anciens sujets difficile, impossible de trouver un camarade d\'étude hors de son campus. La connaissance collective est gaspillée.',
      solution:
        'Un réseau social étudiant centré sur la collaboration académique : partage d\'anciens sujets, groupes d\'étude par filière, chat en temps réel, notifications de partiels, recommandations de ressources. L\'intelligence collective de tous les campus, dans une seule plateforme.',
      metrics: [
        { value: '∞',    label: 'Étudiants ciblés', color: 'text-cyan-400' },
        { value: 'WS',   label: 'Temps réel',       color: 'text-violet-400' },
        { value: 'µSvc', label: 'Architecture',     color: 'text-emerald-400' },
      ],
      stack: ['Spring Boot', 'Angular', 'PostgreSQL', 'WebSocket', 'Docker', 'AWS S3', 'Microservices', 'UML', 'Scrum', 'Adobe XD', 'ClickUp', 'Git/GitHub'],
      features: [
        'Fil d\'actualité académique personnalisé par filière',
        'Bibliothèque collaborative d\'anciens sujets d\'examen',
        'Chat en temps réel entre étudiants (WebSocket)',
        'Groupes d\'étude virtuels avec tableau blanc partagé',
        'Notifications de partiels et deadlines importantes',
        'Profil académique — compétences, UE validées, projets',
        'Système de recommandation de ressources par IA',
        'Forum Q&A modéré par filière',
      ],
      architecture: [
        'Architecture microservices — User, Content, Notification, Chat, Recommandation',
        'WebSocket pour messagerie temps réel à grande échelle',
        'AWS S3 pour stockage des ressources et documents',
        'PostgreSQL avec schéma multi-tenant par université',
        'Scrum — sprints 2 semaines avec ClickUp',
        'Conception UML complète avant chaque sprint',
        'Adobe XD — design system validé avec étudiants beta',
      ],
      impact: [
        { value: 'En cours', text: 'Développement actif — livraison 2026', color: 'text-amber-400' },
        { value: 'Cameroun first', text: 'Conçu pour les réalités locales puis expansion', color: 'text-cyan-400' },
        { value: 'Impact social', text: 'Démocratiser l\'accès aux ressources académiques', color: 'text-emerald-400' },
      ],
      accentBar: 'bg-gradient-to-r from-cyan-600 via-cyan-400 to-blue-300',
      cardBorder: 'border-cyan-500/15 hover:border-cyan-500/35',
    },

    // ══════════════════════════════════════════
    // 7 — MBEMNOVA WEBSITE
    // ══════════════════════════════════════════
    {
      id: 7,
      name: 'Mbemnova.com — Site Officiel',
      tagline: 'Maquetter, coder et livrer le site de sa propre entreprise. La vitrine de ce qu\'on est capable de faire.',
      category: 'Site Web · Corporate',
      catIcon: '▣',
      catBadge: 'text-slate-300 bg-slate-500/10 border border-slate-500/20',
      year: '2025',
      duration: '1 mois',
      status: 'EN LIGNE',
      statusBadge: 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20',
      statusDot: 'bg-cyan-400',
      images: ['assets/projects/mbemnova.png'],
      siteUrl: 'https://www.mbemnova.com/',
      challenge:
        'Une société tech sans site professionnel, c\'est une contradiction. Mbemnova avait les compétences mais pas la vitrine. Mission : concevoir de A à Z — maquette, design system, développement, déploiement — un site qui reflète l\'expertise réelle de l\'équipe.',
      solution:
        'De la maquette Adobe XD au site en production, entièrement conçu et développé en interne. Chaque section pensée pour démontrer notre savoir-faire : projets, services, équipe, process. Le site lui-même est la preuve de notre qualité.',
      metrics: [
        { value: '100%', label: 'In-house',         color: 'text-slate-300' },
        { value: 'A',    label: 'Score SEO',        color: 'text-emerald-400' },
        { value: '<2s',  label: 'Temps chargement', color: 'text-cyan-400' },
      ],
      stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Adobe XD', 'SEO', 'GitHub Actions'],
      features: [
        'Présentation des services et offres de Mbemnova',
        'Portfolio des projets réalisés pour clients',
        'Page équipe — présentation des développeurs',
        'Blog technique — articles sur les technologies utilisées',
        'Formulaire de contact avec qualification du besoin',
        'Optimisation SEO — visible sur les recherches locales',
        'Design system cohérent — identité visuelle forte',
      ],
      architecture: [
        'Angular SPA avec lazy loading par section',
        'GitHub Actions pour déploiement automatique',
        'Design system Tailwind CSS personnalisé',
        'Maquettes Adobe XD validées avant développement',
        'Performance optimisée — images WebP, préchargement critique',
      ],
      impact: [
        { value: 'Référence clients', text: 'Premier point de contact pour les prospects', color: 'text-slate-300' },
        { value: 'Crédibilité',       text: 'Démontre la qualité avant même le premier RDV', color: 'text-emerald-400' },
        { value: 'Fierté d\'équipe',  text: 'Réalisé par l\'équipe, pour l\'équipe', color: 'text-cyan-400' },
      ],
      liveUrl: 'https://www.mbemnova.com/',
      liveLabel: '↗ Voir mbemnova.com',
      accentBar: 'bg-gradient-to-r from-slate-600 via-slate-400 to-slate-300',
      cardBorder: 'border-slate-500/15 hover:border-slate-500/35',
    },

  ]);

  // ─────────────────────────────────────────────
  // CANVAS
  // ─────────────────────────────────────────────
  private ctx!: CanvasRenderingContext2D;
  private animId!: number;
  private particles: Particle[] = [];
  private W = 0; private H = 0;
  private readonly COLORS = ['#00d4ff','#a855f7','#00ff88','#f59e0b'];

  ngAfterViewInit(): void {
    const c = this.canvasRef.nativeElement;
    this.ctx = c.getContext('2d')!;
    this.resize(c); this.buildP(); this.loop();
    window.addEventListener('resize', this.onResize);
    setTimeout(() => this.show.set(true), 80);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.onResize);
  }

  private resize(c: HTMLCanvasElement) { this.W = c.width = window.innerWidth; this.H = c.height = window.innerHeight; }
  private readonly onResize = () => { this.resize(this.canvasRef.nativeElement); this.buildP(); };

  private buildP() { this.particles = Array.from({length:90},()=>this.makeP()); }
  private makeP(): Particle {
    const ml = Math.random()*280+80;
    return { x:Math.random()*this.W, y:Math.random()*this.H,
      vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
      r:Math.random()*1.3+.3, color:this.COLORS[Math.floor(Math.random()*4)],
      alpha:Math.random()*.38+.06, life:0, maxLife:ml };
  }

  private loop = () => {
    const {ctx,W,H,particles} = this;
    ctx.clearRect(0,0,W,H);
    for(const p of particles){
      p.x+=p.vx; p.y+=p.vy; p.life++;
      const prog=p.life/p.maxLife;
      const fade=prog<.15?prog/.15:prog>.85?(1-prog)/.15:1;
      if(p.x<-5||p.x>W+5||p.y<-5||p.y>H+5||p.life>=p.maxLife){Object.assign(p,this.makeP());continue;}
      ctx.globalAlpha=p.alpha*fade; ctx.fillStyle=p.color;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    }
    ctx.lineWidth=.4;
    for(let i=0;i<particles.length;i++) for(let j=i+1;j<particles.length;j++){
      const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<85){ctx.globalAlpha=(1-d/85)*.055;ctx.strokeStyle='#00d4ff';
        ctx.beginPath();ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y);ctx.stroke();}
    }
    ctx.globalAlpha=1;
    this.animId=requestAnimationFrame(this.loop);
  };
}