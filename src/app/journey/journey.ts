import {
  Component,
  signal,
  AfterViewInit,
  ViewChild,
  ElementRef,
  OnDestroy,
} from '@angular/core';

interface TimelineEntry {
  id: number;
  period: string;
  icon: string;
  type: string;
  typeIcon: string;
  typeBadge: string;
  title: string;
  org: string;
  orgUrl?: string;
  status: string;
  statusClass: string;
  statusDot: string;
  mention?: string;
  description: string;
  achievements?: string[];
  highlight?: { icon: string; title: string; desc: string };
  tags: string[];
  nodeClass: string;
  pingClass: string;
  accentBar: string;
  cardBorder: string;
  hoverGlow: string;
}

interface CurrentLearning {
  label: string;
  status: string;
  dot: string;
  color: string;
}

interface SummaryStat {
  label: string;
  value: string;
  color: string;
}

interface Particle {
  x: number; y: number; vx: number; vy: number;
  r: number; color: string; alpha: number; life: number; maxLife: number;
}

@Component({
  selector: 'app-Journey',
  imports: [],
  templateUrl: './Journey.html',
})
export class Journey implements AfterViewInit, OnDestroy {
@ViewChild('radarCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  show = signal(false);

  // ─────────────────────────────────────────────
  // TIMELINE DATA
  // ─────────────────────────────────────────────
  timeline = signal<TimelineEntry[]>([

    // ══ 1 · BAC ══
    {
      id: 1,
      period: '2022 · 2023',
      icon: '🎓',
      type: 'Diplôme',
      typeIcon: '🏅',
      typeBadge: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      title: 'BAC C — Mention Bien',
      org: 'Lycée · Douala, Cameroun',
      status: 'VALIDÉ',
      statusClass: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      statusDot: 'bg-emerald-400',
      mention: 'Mention Bien',
      description:
        'Baccalauréat série C — base scientifique solide. Mathématiques avancées, Sciences Physiques et premières notions d\'Informatique. Cette rigueur analytique forge ma façon de concevoir des architectures logicielles aujourd\'hui.',
      achievements: [
        'Mathématiques : raisonnement algorithmique et logique formelle',
        'Sciences Physiques : approche systémique et modélisation',
        'Informatique : premiers algorithmes, logique binaire',
        'Mention Bien — discipline, rigueur, méthode',
      ],
      tags: ['Mathématiques', 'Physique', 'Informatique', 'Algorithmie', 'Logique'],
      nodeClass: 'bg-amber-500/15 border-amber-500 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)]',
      pingClass: 'bg-amber-500/30',
      accentBar: 'bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300',
      cardBorder: 'border-amber-500/20',
      hoverGlow: 'bg-amber-500/3',
    },

    // ══ 2 · IUC + GETSMARTER + AKBUSINESS ══
    {
      id: 2,
      period: '2023 · 2024',
      icon: '🚀',
      type: 'Formation Intensive',
      typeIcon: '⚡',
      typeBadge: 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20',
      title: '1ère Année Génie Logiciel + 3 Formations Pro',
      org: 'IUC · GetSmarter · AKBusiness',
      orgUrl: 'https://myiuc.com/',
      status: 'VALIDÉ',
      statusClass: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      statusDot: 'bg-emerald-400',
      description:
        'Année de découverte intense et de construction des fondations. À l\'IUC (Institut Universitaire de la Côte, Douala), je découvre le génie logiciel : HTML/CSS, C, PHP, VB, méthodes agiles Scrum. En parallèle, je refuse de me limiter et je cumule deux formations professionnelles du soir.',
      achievements: [
        'IUC Génie Logiciel : HTML/CSS, C, PHP, VB, UML, Scrum',
        'GetSmarter : Formation Full-Stack Java/Angular (cours du soir)',
        'AKBusiness : Marketing Digital, Community Manager, Web Design',
        'Stage académique chez Maisoft Group — premier contact professionnel',
        '3 formations simultanées — discipline et gestion du temps extrêmes',
      ],
      highlight: {
        icon: '🌙',
        title: 'Night Coding · GetSmarter — 24h Non-Stop',
        desc: '24 heures de code intensif sans interruption. Répartition en équipes compétitives, réalisation de projets complets sous contrainte de temps. Premier défi professionnel réel — mental de compétiteur forgé ici.',
      },
      tags: ['HTML/CSS', 'C', 'PHP', 'VB', 'Java', 'Angular', 'UML', 'Scrum', 'Adobe XD', 'MySQL', 'Web Design', 'Marketing Digital'],
      nodeClass: 'bg-cyan-500/15 border-cyan-400 text-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.5)]',
      pingClass: 'bg-cyan-400/30',
      accentBar: 'bg-gradient-to-r from-cyan-600 via-cyan-400 to-blue-300',
      cardBorder: 'border-cyan-500/20',
      hoverGlow: 'bg-cyan-500/3',
    },

    // ══ 3 · BTS + SANI + SALON ══
    {
      id: 3,
      period: '2024 · 2025',
      icon: '🏆',
      type: 'Diplôme + Projet Majeur',
      typeIcon: '💎',
      typeBadge: 'text-violet-400 bg-violet-500/10 border border-violet-500/20',
      title: 'BTS Génie Logiciel — Mention + Soutenance SANI',
      org: 'IUC · GetSmarter · Salon Projets',
      orgUrl: 'https://myiuc.com/',
      status: 'VALIDÉ',
      statusClass: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      statusDot: 'bg-emerald-400',
      mention: 'Mention Excellent',
      description:
        'Année clé : obtention du BTS avec mention, formation GetSmarter terminée, et surtout — présentation publique de SANI, mon système de gestion hospitalière complet, au salon de projets GetSmarter devant un jury professionnel. Mention Excellent à la soutenance.',
      achievements: [
        'BTS Génie Logiciel obtenu avec mention',
        'Formation Full-Stack GetSmarter (Java/Spring Boot/Angular) terminée',
        'SANI : 7 modules — gestion patients, consultations, pharmacie, facturation, RH...',
        'Mention Excellent à la soutenance — meilleure note du groupe',
        'Présentation publique au Salon Projets GetSmarter — audience professionnelle',
        'Stack : Spring Boot · Angular · MySQL · Docker · Git · Adobe XD',
      ],
      highlight: {
        icon: '🏥',
        title: 'SANI — Système de Gestion Hospitalière · 7 Modules',
        desc: 'Application complète de gestion hospitalière optimisée : gestion des patients, consultations, pharmacie, facturation, ressources humaines, planning et statistiques. Architecture microservices, Spring Boot backend, Angular frontend. Mention Excellent à la soutenance.',
      },
      tags: ['Spring Boot', 'Angular', 'MySQL', 'Docker', 'Git', 'UML', 'Adobe XD', 'Java Swing', 'JEE', 'JavaScript', 'Microservices'],
      nodeClass: 'bg-violet-500/15 border-violet-400 text-violet-400 shadow-[0_0_20px_rgba(168,85,247,0.5)]',
      pingClass: 'bg-violet-400/30',
      accentBar: 'bg-gradient-to-r from-violet-600 via-violet-400 to-purple-300',
      cardBorder: 'border-violet-500/20',
      hoverGlow: 'bg-violet-500/3',
    },

    // ══ 4 · MBEMNOVA ══
    {
      id: 4,
      period: '2025 · Aujourd\'hui',
      icon: '⚡',
      type: 'Dev + Formateur',
      typeIcon: '🔥',
      typeBadge: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      title: 'Développeur & Formateur — Mbemnova',
      org: 'Mbemnova · Douala',
      orgUrl: 'https://mbemnova.com/',
      status: 'EN COURS',
      statusClass: 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20',
      statusDot: 'bg-cyan-400',
      description:
        'Poste actuel : développeur senior et formateur technique chez Mbemnova. Je conçois des applications pour clients réels, je déploie en production et je forme une équipe de développeurs juniors. Architecture, code, DevOps et transmission — tout en simultané.',
      achievements: [
        '6+ applications livrées en production (SoupleMoney, ShaksMax, Lycée Mbanga...)',
        '20+ développeurs formés : Java Spring Boot, Angular, Flutter',
        'Formation interne d\'équipes avec suivi personnalisé',
        'Application concrète des pratiques DevOps sur projets réels',
        'Projets en cours : Campus Connect, Tontine Manager',
        'Rôle dual : Architecte + Formateur — vision et transmission',
      ],
      highlight: {
        icon: '🎯',
        title: 'Campus Connect & Tontine Manager — En cours de développement',
        desc: 'Campus Connect : plateforme digitale de gestion universitaire complète. Tontine Manager : application de gestion de tontines africaines avec paiement mobile intégré. Deux projets phares en cours de livraison.',
      },
      tags: ['Spring Boot', 'Angular', 'Flutter', 'AWS', 'Docker', 'PostgreSQL', 'Redis', 'CI/CD', 'Microservices', 'Formation', 'Architecture'],
      nodeClass: 'bg-emerald-500/15 border-emerald-400 text-emerald-400 shadow-[0_0_20px_rgba(0,255,136,0.5)]',
      pingClass: 'bg-emerald-400/30',
      accentBar: 'bg-gradient-to-r from-emerald-600 via-emerald-400 to-cyan-300',
      cardBorder: 'border-emerald-500/20',
      hoverGlow: 'bg-emerald-500/3',
    },

  ]);

  // ─── Currently learning ──────────────────────────────────────────
  currentlyLearning = signal<CurrentLearning[]>([
    { label: 'Cybersécurité assistée par IA · CyberZone',       status: 'EN COURS', dot: 'bg-red-400',    color: 'text-red-300' },
    { label: 'DevOps autodidacte : Docker · K8s · Ansible · AWS', status: 'ACTIF',   dot: 'bg-amber-400',  color: 'text-amber-300' },
    { label: 'Security by Design — intégration dès la conception', status: 'ACTIF',  dot: 'bg-violet-400', color: 'text-violet-300' },
    { label: 'Architecture IA : LLM intégration dans les apps',   status: 'OBJECTIF',dot: 'bg-cyan-400',   color: 'text-cyan-300' },
  ]);

  // ─── Summary stats ───────────────────────────────────────────────
  summaryStats = signal<SummaryStat[]>([
    { label: '⏱ Années de dev',      value: '3+',  color: 'text-cyan-400' },
    { label: '🚀 Apps en production', value: '8+',  color: 'text-emerald-400' },
    { label: '👥 Devs formés',        value: '20+', color: 'text-violet-400' },
    { label: '🏆 Diplômes obtenus',   value: '2',   color: 'text-amber-400' },
    { label: '🎓 Formations suivies', value: '5+',  color: 'text-pink-400' },
  ]);

  // ─────────────────────────────────────────────
  // CANVAS — Radar style
  // ─────────────────────────────────────────────
  private ctx!: CanvasRenderingContext2D;
  private animId!: number;
  private particles: Particle[] = [];
  private W = 0; private H = 0;
  private radarAngle = 0;
  private readonly COLORS = ['#00d4ff', '#a855f7', '#00ff88', '#f59e0b'];

  ngAfterViewInit(): void {
    const c = this.canvasRef.nativeElement;
    this.ctx = c.getContext('2d')!;
    this.resize(c);
    this.buildParticles();
    this.loop();
    window.addEventListener('resize', this.onResize);
    setTimeout(() => this.show.set(true), 100);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.onResize);
  }

  private resize(c: HTMLCanvasElement) {
    this.W = c.width = window.innerWidth;
    this.H = c.height = window.innerHeight;
  }

  private readonly onResize = () => {
    this.resize(this.canvasRef.nativeElement);
    this.buildParticles();
  };

  private buildParticles() {
    this.particles = Array.from({ length: 80 }, () => this.makeP());
  }

  private makeP(): Particle {
    const ml = Math.random() * 300 + 100;
    return {
      x: Math.random() * this.W, y: Math.random() * this.H,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.2 + .3,
      color: this.COLORS[Math.floor(Math.random() * this.COLORS.length)],
      alpha: Math.random() * .4 + .05, life: 0, maxLife: ml,
    };
  }

  private loop = () => {
    const { ctx, W, H, particles } = this;
    ctx.clearRect(0, 0, W, H);

    // ── RADAR SWEEP ──
    const cx = W * .85, cy = H * .15, radius = Math.min(W, H) * .18;
    this.radarAngle = (this.radarAngle + .008) % (Math.PI * 2);

    // Radar circles
    ctx.strokeStyle = 'rgba(0,212,255,0.04)';
    ctx.lineWidth = 1;
    for (let r = radius * .25; r <= radius; r += radius * .25) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    }
    // Radar crosshair
    ctx.strokeStyle = 'rgba(0,212,255,0.06)';
    ctx.beginPath(); ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius); ctx.stroke();



    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.radarAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, -Math.PI / 6, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,212,255,0.06)';
    ctx.fill();
    // Sweep line
    ctx.strokeStyle = 'rgba(0,212,255,0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(radius, 0); ctx.stroke();
    ctx.restore();

    // ── PARTICLES ──
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.life++;
      const prog = p.life / p.maxLife;
      const fade = prog < .15 ? prog / .15 : prog > .85 ? (1 - prog) / .15 : 1;
      if (p.x < -5 || p.x > W + 5 || p.y < -5 || p.y > H + 5 || p.life >= p.maxLife) {
        Object.assign(p, this.makeP()); continue;
      }
      ctx.globalAlpha = p.alpha * fade;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }

    // Connection lines
    ctx.lineWidth = .4;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 80) {
          ctx.globalAlpha = (1 - d / 80) * .05;
          ctx.strokeStyle = '#00d4ff';
          ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    this.animId = requestAnimationFrame(this.loop);
  };
}




