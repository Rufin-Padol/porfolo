import { Component, signal } from '@angular/core';

interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string[];
  deliverable?: string;
  tags: string[];
  side: 'left' | 'right';
}

@Component({
  selector: 'app-journey',
  imports: [],
  templateUrl: './journey.html',
  styleUrl: './journey.css',
})
export class Journey {

timeline = signal<TimelineItem[]>([
    {
      year: '2023',
      title: 'BAC C',
      subtitle: 'Fondations analytiques',
      description: [
        'Obtention du Baccalauréat série C (Sciences Exactes)',
        'Bases solides en mathématiques et sciences physiques'
      ],
      tags: ['Mathématiques', 'Physique', 'Analyse'],
      side: 'right'
    },
    {
      year: '2023-2025',
      title: 'Immersion Technique Intensive',
      subtitle: 'BTS Génie Logiciel + Double Formation',
      description: [
        'BTS Génie Logiciel à l\'Institut Universitaire de la Côte',
        'Formation GetMaster (soir): Dev Full-Stack Java/Angular, UML, Adobe Xd',
        'Formation AKBusiness: Marketing Digital & Web Design',
        'Stage professionnel chez MAISOFT',
      
      ],
      deliverable: 'SANI - Système hospitalier complet (7 modules)',
      tags: ['Java', 'Spring Boot', 'Angular', 'UML', 'Adobe Xd', 'MySQL', 'Docker', 'Git'],
      side: 'left'
    },
    {
      year: '2025-2026',
      title: 'Mbemnova - Développeur & Formateur',
      subtitle: 'Application réelle et transmission',
      description: [
        'Développement de 6+ applications pour clients (SoupleMoney, ShaksMax, Lycée Mbanga...)',
        'Formation interne d\'équipes: Java Spring Boot, Angular, Flutter',
        '20+ développeurs formés et accompagnés',
        'Application concrète des pratiques DevOps sur projets réels',
        'Projets en cours: Campus Connect, Tontine Manager'
      ],
      deliverable: '6 applications déployées + Transmission compétences',
      tags: ['Leadership', 'Formation', 'Production', 'DevOps', 'Fintech', 'E-commerce'],
      side: 'right'
    },
    {
      year: '2025-AUJOURD\'HUI',
      title: 'CyberZone - Cybersécurité & IA',
      subtitle: 'Approfondissement stratégique',
      description: [
        'Formation autodidacte DevOps: Devops(Docker, AWS, Ansible, Kubernetes)',
        'Formation professionnelle en cybersécurité assistée par IA',
        'Objectif: Intégrer la sécurité dès la conception (Security by Design)',
        'Explorer l\'IA appliquée au développement et à l\'architecture',
        'Vision: Architecte Full-Stack avec expertise Sécurité & IA'
      ],
      tags: ['Cybersécurité', 'IA', 'Security by Design', 'Innovation'],
      side: 'left'
    }
  ]);

  getItemClasses(side: string): string {
    return 'group';
  }

  getCardClasses(side: string): string {
    const base = 'md:w-[calc(50%-3rem)]';
    return side === 'left' 
      ? `${base} md:mr-auto md:pr-12`
      : `${base} md:ml-auto md:pl-12`;
  }
}