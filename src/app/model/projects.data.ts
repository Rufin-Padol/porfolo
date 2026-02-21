// src/app/features/projects/data/projects.data.ts

import { Project } from "./project.interface";

 

export const PROJECTS_DATA: Project[] = [
  {
    id: 'sani',
    name: 'SANI - Système Hospitalier Intégré',
    tagline: 'La digitalisation complète d\'un hôpital, du premier clic au dernier rapport',
    status: 'deployed',
    type: 'fullstack',
    stack: ['Spring Boot 3', 'Angular 17', 'MySQL', 'Docker', 'Nginx', 'JasperReports'],
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop',
        caption: 'Interface principale du système SANI'
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&h=600&fit=crop',
        caption: 'Module de gestion des patients'
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&h=600&fit=crop',
        caption: 'Dashboard analytique médical'
      }
    ],
    description: {
      pitch: 'SANI transforme radicalement la gestion hospitalière en remplaçant des processus papier vieux de décennies par une solution numérique complète. Chaque module a été pensé pour réduire la charge administrative et permettre au personnel médical de se concentrer sur l\'essentiel : les patients.',
      challenge: 'Un hôpital fonctionnant entièrement au papier, des données dispersées, des délais interminables pour accéder aux dossiers médicaux, et une impossibilité totale de générer des statistiques fiables. Le défi : digitaliser sans perturber les opérations quotidiennes critiques.',
      solution: 'Architecture modulaire avec 7 modules interconnectés : Accueil, Consultation, Laboratoire, Pharmacie, Hospitalisation, Facturation, et Administration. Modélisation UML complète préalable. Migration progressive des données. Formation intensive du personnel. Interface intuitive inspirée des logiciels grand public pour réduire la courbe d\'apprentissage.',
      impact: '500+ utilisateurs formés et actifs. Réduction de 70% du temps de traitement des dossiers. 500+ dossiers patients traités mensuellement avec une traçabilité complète. Génération automatique de rapports statistiques qui prenaient auparavant des jours. Projet de synthèse BTS qui est devenu une solution en production réelle.'
    },
    metrics: {
      'Utilisateurs': '500+',
      'Modules': '7',
      'Dossiers/mois': '500+',
      'Temps économisé': '70%',
      'Adoption': '95%',
      'Uptime': '99.2%'
    },
    testimonial: {
      quote: 'SANI a révolutionné notre façon de travailler. Ce qui prenait des heures se fait maintenant en minutes. La qualité du suivi patient s\'est considérablement améliorée.',
      author: 'Dr. Marie KAMGA',
      role: 'Directrice Médicale'
    },
    features: [
      'Gestion complète du parcours patient de l\'admission à la sortie',
      'Dossier médical électronique avec historique complet',
      'Système de facturation automatisé avec assurances',
      'Gestion des stocks pharmaceutiques avec alertes',
      'Module laboratoire avec résultats en temps réel',
      'Génération automatique de rapports JasperReports',
      'Système de rendez-vous et planning médecins',
      'Dashboard analytique avec KPIs en temps réel'
    ],
    technicalHighlights: [
      'Architecture REST API sécurisée avec Spring Security + JWT',
      'Modélisation UML complète (Use Case, Séquence, Classes, Déploiement)',
      'Frontend Angular 17 avec state management custom',
      'Containerisation Docker avec orchestration multi-services',
      'Base de données MySQL optimisée avec indexation avancée',
      'Système de génération PDF avec JasperReports et templates personnalisés',
      'Tests unitaires et d\'intégration avec JUnit et Mockito',
      'Déploiement Linux avec Nginx reverse proxy'
    ],
    featured: true,
    year: '2023',
    duration: '6 mois'
  },
  {
    id: 'souplemoney',
    name: 'SOUPLEMONEY - Plateforme FinTech',
    tagline: 'Transferts d\'argent sécurisés et instantanés, nouvelle génération',
    status: 'production',
    type: 'fullstack',
    stack: ['Spring Boot', 'Angular', 'PostgreSQL', 'AWS EC2', 'Stripe', 'Redis'],
    coverImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop',
        caption: 'Interface de transfert SoupleMoney'
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=1200&h=600&fit=crop',
        caption: 'Dashboard utilisateur avec statistiques'
      }
    ],
    description: {
      pitch: 'SoupleMoney révolutionne les transferts d\'argent en Afrique avec une plateforme ultra-sécurisée, rapide et accessible. L\'objectif : rendre les transactions financières aussi simples qu\'envoyer un message.',
      challenge: 'Les transferts d\'argent traditionnels sont lents, coûteux et peu transparents. Les utilisateurs veulent la simplicité du mobile money avec la fiabilité bancaire. Le défi : construire une infrastructure capable de gérer des milliers de transactions simultanées avec une sécurité bancaire.',
      solution: 'Architecture microservices robuste avec séparation stricte des responsabilités. Intégration Stripe pour les paiements internationaux. Système de wallet multi-devises. Authentification multi-facteurs. Encryption de bout en bout. Cache Redis pour les performances. Infrastructure AWS pour la scalabilité.',
      impact: '1000+ utilisateurs actifs. 5000+ transactions mensuelles traitées avec succès. Uptime de 99.8% maintenu sur 12 mois. Temps moyen de transaction : moins de 3 secondes. Expansion prévue vers 5 pays africains supplémentaires en 2026.'
    },
    metrics: {
      'Utilisateurs': '1000+',
      'Transactions': '5K+/mois',
      'Uptime': '99.8%',
      'Temps': '<3s',
      'Pays': '3',
      'Volume': '$50K+'
    },
    testimonial: {
      quote: 'SoupleMoney a simplifié ma vie. Je peux maintenant envoyer de l\'argent à ma famille en quelques secondes, peu importe où je suis.',
      author: 'Patrick NOMO',
      role: 'Utilisateur Premium'
    },
    features: [
      'Transferts instantanés nationaux et internationaux',
      'Wallet multi-devises avec conversion automatique',
      'Historique complet avec export CSV/PDF',
      'Notifications push en temps réel',
      'Authentification biométrique et 2FA',
      'Intégration mobile money (MTN, Orange)',
      'Programme de fidélité et cashback',
      'API REST pour intégrations tierces'
    ],
    technicalHighlights: [
      'Architecture microservices avec Spring Cloud',
      'Sécurité bancaire : SSL, encryption AES-256, tokenisation',
      'Cache distribué Redis pour performances optimales',
      'PostgreSQL avec réplication master-slave',
      'CI/CD avec GitHub Actions et déploiement AWS',
      'Monitoring temps réel avec Prometheus et Grafana',
      'Rate limiting et protection anti-fraude',
      'Tests de charge validés : 10K requêtes/minute'
    ],
    link: 'https://souplemoney.com',
    featured: true,
    year: '2024',
    duration: '8 mois'
  },
  {
    id: 'lycee-mbanga',
    name: 'LYCÉE MBANGA - Gestion des Emplois du Temps',
    tagline: 'Fini les tableaux Excel. Place à l\'automatisation intelligente.',
    status: 'production',
    type: 'web',
    stack: ['Spring Boot', 'Angular', 'MySQL', 'Apache POI', 'PDF Generator'],
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=600&fit=crop',
    description: {
      pitch: 'Le Lycée de Mbanga gérait ses emplois du temps dans des fichiers Excel complexes, source d\'erreurs et de frustrations. Cette application web transforme ce processus en un système automatisé qui génère les emplois du temps en quelques clics.',
      challenge: 'Créer un emploi du temps scolaire sans conflits (professeur au même moment, salle occupée, matière déjà programmée) était un casse-tête quotidien nécessitant plusieurs jours de travail manuel. Les erreurs étaient fréquentes et coûteuses.',
      solution: 'Algorithme de génération automatique d\'emplois du temps avec contraintes multiples. Interface de glisser-déposer intuitive. Détection automatique des conflits. Génération PDF et Excel pour impression. Historique et versioning des emplois du temps.',
      impact: '30+ classes organisées automatiquement. 50+ enseignants gérés sans conflits. 20+ matières distribuées équitablement. Réduction de 90% du temps de préparation des emplois du temps. Zéro erreur de planification depuis le déploiement.'
    },
    metrics: {
      'Classes': '30+',
      'Enseignants': '50+',
      'Matières': '20+',
      'Gain temps': '90%',
      'Erreurs': '0%',
      'Salles': '25+'
    },
    features: [
      'Génération automatique avec contraintes multiples',
      'Interface drag & drop pour ajustements',
      'Détection intelligente des conflits',
      'Export PDF et Excel personnalisables',
      'Vue par classe, professeur ou salle',
      'Historique des modifications',
      'Notifications pour changements',
      'Planning annuel avec vacances'
    ],
    technicalHighlights: [
      'Algorithme de résolution de contraintes personnalisé',
      'Backend Spring Boot avec logique métier complexe',
      'Frontend Angular avec calendrier custom',
      'Génération documents avec Apache POI et iText',
      'Optimisation requêtes SQL pour grandes données',
      'Cache in-memory pour calculs intensifs',
      'Tests unitaires exhaustifs sur algorithme',
      'Documentation complète pour maintenance'
    ],
    featured: false,
    year: '2023',
    duration: '4 mois'
  },
  {
    id: 'campus-connect',
    name: 'CAMPUS CONNECT - Réseau Social Estudiantin',
    tagline: 'Connecter les étudiants. Partager les connaissances. Construire l\'avenir.',
    status: 'development',
    type: 'fullstack',
    stack: ['Spring Boot', 'Angular', 'MongoDB', 'WebSocket', 'Firebase', 'Elasticsearch'],
    coverImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=600&fit=crop',
    description: {
      pitch: 'Campus Connect est le réseau social nouvelle génération pour étudiants. Networking intelligent, partage de ressources académiques, organisation d\'événements, mentorat entre pairs. Tout ce dont un étudiant a besoin pour réussir, en une seule plateforme.',
      challenge: 'Les étudiants sont isolés dans leurs campus respectifs. Les ressources académiques sont dispersées. Les opportunités de networking sont rares. Les événements inter-campus sont mal coordonnés. Comment créer une plateforme qui unifie tout cela ?',
      solution: 'Réseau social avec profils étudiants enrichis. Système de matching basé sur les intérêts académiques. Hub de ressources avec système de notation. Marketplace d\'événements multi-campus. Chat en temps réel avec WebSocket. Recommandations intelligentes.',
      impact: 'En développement actif. 5+ campus partenaires confirmés. Prototype testé par 100+ étudiants. Feedback extrêmement positif. 80% des fonctionnalités core implémentées. Launch prévu pour septembre 2026.'
    },
    metrics: {
      'Campus': '5+',
      'Testeurs': '100+',
      'Progress': '80%',
      'Feedback': '4.7/5',
      'Modules': '12',
      'APIs': '8+'
    },
    features: [
      'Profil étudiant avec parcours académique',
      'Matching intelligent par intérêts',
      'Bibliothèque collaborative de ressources',
      'Calendrier d\'événements multi-campus',
      'Messagerie instantanée et groupes',
      'Système de mentorat étudiant-étudiant',
      'Marketplace pour services étudiants',
      'Notifications push personnalisées',
      'Gamification et badges'
    ],
    technicalHighlights: [
      'Architecture microservices avec Spring Boot',
      'MongoDB pour flexibilité du modèle de données',
      'WebSocket pour chat temps réel',
      'Elasticsearch pour recherche avancée',
      'Firebase pour notifications push mobile',
      'Angular avec state management NgRx',
      'JWT authentication avec refresh tokens',
      'Docker Compose pour dev environment',
      'Tests E2E avec Cypress'
    ],
    featured: false,
    year: '2025-2026',
    duration: '10 mois (en cours)'
  },
  {
    id: 'shaksmax',
    name: 'SHAKSMAX - E-commerce Premium',
    tagline: 'L\'excellence du shopping en ligne, made in Africa',
    status: 'production',
    type: 'web',
    stack: ['Spring Boot', 'Angular', 'MySQL', 'Stripe', 'Cloudinary', 'SendGrid'],
    coverImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=600&fit=crop',
    description: {
      pitch: 'ShaksMax redéfinit l\'e-commerce en Afrique avec une expérience d\'achat premium, des paiements sécurisés et une logistique fiable. Du catalogue produit à la livraison, chaque étape est optimisée pour la satisfaction client.',
      challenge: 'L\'e-commerce africain souffre d\'une mauvaise réputation : sites peu fiables, paiements risqués, livraisons incertaines. Comment créer une plateforme qui inspire confiance et rivalise avec les standards internationaux ?',
      solution: 'Interface moderne et responsive. Catalogue produits avec images haute qualité (Cloudinary). Paiement Stripe pour sécurité maximale. Système de commandes avec tracking. Email automatisé pour chaque étape. Dashboard admin pour gestion complète.',
      impact: '200+ produits référencés. 1000+ commandes traitées. 500+ clients satisfaits. Taux de retour <2%. Note moyenne 4.5/5. Expansion vers 3 nouvelles catégories prévue.'
    },
    metrics: {
      'Produits': '200+',
      'Commandes': '1000+',
      'Clients': '500+',
      'Retours': '<2%',
      'Note': '4.5/5',
      'Panier': '$45'
    },
    features: [
      'Catalogue avec filtres avancés',
      'Recherche intelligente multi-critères',
      'Panier d\'achat persistant',
      'Paiement sécurisé Stripe',
      'Système de wishlist',
      'Avis clients vérifiés',
      'Suivi commande temps réel',
      'Programme de fidélité',
      'Email marketing automatisé'
    ],
    technicalHighlights: [
      'API REST avec Spring Boot et pagination',
      'Upload images optimisé avec Cloudinary',
      'Intégration Stripe avec webhooks',
      'Angular avec lazy loading',
      'SEO optimisé pour chaque page produit',
      'Cache Redis pour produits populaires',
      'Email transactionnel SendGrid',
      'Analytics pour tracking conversions',
      'Sécurité : HTTPS, CSP, CSRF protection'
    ],
    link: 'https://shaksmax.com',
    featured: false,
    year: '2024',
    duration: '5 mois'
  },
  {
    id: 'bojongo-photo',
    name: 'BOJONGO PHOTO - Cartes Scolaires Auto',
    tagline: 'De la photo à la carte imprimée en moins de 2 minutes',
    status: 'deployed',
    type: 'mobile',
    stack: ['Flutter', 'Firebase', 'Camera API', 'Image Processing'],
    coverImage: 'https://images.unsplash.com/photo-1516542076529-1ea3854896f2?w=1200&h=600&fit=crop',
    description: {
      pitch: 'Bojongo Photo révolutionne la création de cartes scolaires. Plus besoin de studios photo ni d\'attente interminable. L\'application mobile capture la photo, applique un traitement professionnel, et génère la carte d\'identité scolaire prête à imprimer.',
      challenge: 'La création de cartes d\'identité scolaires était un processus long et coûteux : rendez-vous photo, retouches manuelles, mise en page, impression. Chaque carte prenait 15-20 minutes. Pour un établissement de 1000 élèves, c\'était un cauchemar logistique.',
      solution: 'Application mobile Flutter avec capture photo optimisée. Traitement d\'image automatique (recadrage, fond blanc, ajustements). Template de carte personnalisable. Génération PDF haute qualité. Preview avant impression. Stockage cloud Firebase.',
      impact: '1000+ cartes élèves générées. Temps de création réduit de 90%. Qualité professionnelle constante. Économie substantielle pour l\'établissement. Mon premier projet mobile Flutter complet.'
    },
    metrics: {
      'Cartes': '1000+',
      'Temps/carte': '<2min',
      'Économie': '90%',
      'Écoles': '3',
      'Downloads': '200+',
      'Quality': 'Pro'
    },
    features: [
      'Capture photo avec guide',
      'Traitement automatique image',
      'Détection visage et recadrage',
      'Fond blanc automatique',
      'Templates personnalisables',
      'Génération PDF haute résolution',
      'Preview avant impression',
      'Historique des cartes',
      'Mode batch pour plusieurs élèves'
    ],
    technicalHighlights: [
      'Flutter avec Camera plugin natif',
      'Traitement d\'image avec dart:ui',
      'Firebase Storage pour les photos',
      'Cloud Functions pour génération PDF',
      'State management avec Provider',
      'Permissions Android/iOS gérées',
      'Optimisation pour low-end devices',
      'Tests sur 15+ devices',
      'Premier projet mobile complet'
    ],
    featured: false,
    year: '2024',
    duration: '2 mois'
  }
];